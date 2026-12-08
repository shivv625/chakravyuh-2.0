import { NextResponse } from 'next/server';
import crypto from 'crypto';
import nodemailer from 'nodemailer';
import { z } from 'zod';
import { getRegistrationFeeBreakdown, registrationPayloadSchema } from '@/lib/registration';
import { hashLeaderEmail, verifyAndConfirmRazorpayPayment } from '@/lib/razorpay';
import { getRegistrationsCollection, isMongoConfigured, RegistrationDocument } from '@/lib/mongodb';
import { SITE_CONFIG } from '@/content/site';
import { buildParticipantConfirmationEmail, ParticipantRecipient } from '@/lib/email';
import {
  checkRateLimit,
  getClientIp,
  isValidSameOrigin,
  rateLimitExceededResponse,
} from '@/lib/rateLimit';

const registerRequestSchema = z.object({
  registration: registrationPayloadSchema,
  paymentMode: z.literal('live'),
  razorpay_order_id: z.string().trim().min(1).max(64),
  razorpay_payment_id: z.string().trim().min(1).max(64),
  razorpay_signature: z.string().trim().min(1).max(256),
});

function generateCandidateTeamId(): string {
  const randomDigits = crypto.randomInt(0, 10000).toString().padStart(4, '0');
  return `CKVH27${randomDigits}`;
}

async function persistRegistrationWithUniqueTeamId(
  baseDoc: Omit<RegistrationDocument, 'teamId'>
): Promise<{
  teamId: string;
  dbSaved: boolean;
  dbMessage: string;
  existingRecord?: RegistrationDocument;
  ownershipMismatch?: boolean;
}> {
  if (!isMongoConfigured()) {
    return {
      teamId: generateCandidateTeamId(),
      dbSaved: false,
      dbMessage: 'MONGODB_URI not configured yet in .env.local.',
    };
  }

  const col = await getRegistrationsCollection();

  const matchesSubmittedSquad = (record: RegistrationDocument) =>
    record.leader.email.trim().toLowerCase() === baseDoc.leader.email.trim().toLowerCase() &&
    record.teamName.trim().toLowerCase() === baseDoc.teamName.trim().toLowerCase();

  // Idempotency & replay-hijack guard: check both paymentId and orderId
  const existing = await col.findOne({
    $or: [{ paymentId: baseDoc.paymentId }, { orderId: baseDoc.orderId }],
  });
  if (existing) {
    if (!matchesSubmittedSquad(existing)) {
      return {
        teamId: existing.teamId,
        dbSaved: true,
        dbMessage: 'Payment already claimed by another squad.',
        existingRecord: existing,
        ownershipMismatch: true,
      };
    }
    return {
      teamId: existing.teamId,
      dbSaved: true,
      dbMessage: 'Existing registration retrieved from MongoDB Atlas',
      existingRecord: existing,
    };
  }

  const maxAttempts = 25;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const candidateId = generateCandidateTeamId();
    const taken = await col.findOne({ teamId: candidateId }, { projection: { _id: 1 } });
    if (taken) continue;

    try {
      await col.insertOne({
        ...baseDoc,
        teamId: candidateId,
      });
      return {
        teamId: candidateId,
        dbSaved: true,
        dbMessage: 'Saved to MongoDB Atlas',
      };
    } catch (err: unknown) {
      const mongoErr = err as { code?: number; keyPattern?: Record<string, number> };
      if (mongoErr?.code === 11000) {
        if (mongoErr?.keyPattern?.paymentId || mongoErr?.keyPattern?.orderId) {
          const dup = await col.findOne({
            $or: [{ paymentId: baseDoc.paymentId }, { orderId: baseDoc.orderId }],
          });
          if (dup) {
            if (!matchesSubmittedSquad(dup)) {
              return {
                teamId: dup.teamId,
                dbSaved: true,
                dbMessage: 'Payment already claimed by another squad.',
                existingRecord: dup,
                ownershipMismatch: true,
              };
            }
            return {
              teamId: dup.teamId,
              dbSaved: true,
              dbMessage: 'Existing registration retrieved from MongoDB Atlas',
              existingRecord: dup,
            };
          }
        }
        // Collision on unique teamId index; retry with a new 4-digit suffix
        continue;
      }
      throw err;
    }
  }

  throw new Error('Unable to allocate a unique CKVH27 team code after multiple attempts.');
}

async function sendParticipantConfirmationEmails(params: {
  teamId: string;
  paymentId: string;
  orderId: string;
  amountInr: number;
  baseFeeInr: number;
  gstInr: number;
  upfrontFeeInr: number;
  psTitle: string;
  psCode: string;
  registration: z.infer<typeof registrationPayloadSchema>;
}): Promise<{ sent: boolean; message: string }> {
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpSecure = process.env.SMTP_SECURE === 'true';
  const smtpFrom =
    process.env.SMTP_FROM?.trim() || `"Chakravyuh 2.0" <${smtpUser || 'hack@chakravyuh.space'}>`;

  if (!smtpUser || !smtpPass) {
    return {
      sent: false,
      message: 'SMTP credentials not yet configured in environment variables.',
    };
  }

  const {
    teamId,
    paymentId,
    orderId,
    amountInr,
    baseFeeInr,
    gstInr,
    upfrontFeeInr,
    psTitle,
    psCode,
    registration,
  } = params;

  const transporter = nodemailer.createTransport({
    pool: true,
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const recipients: ParticipantRecipient[] = [
    {
      name: registration.leader.name,
      email: registration.leader.email.trim(),
      role: 'Team Leader',
      rollNo: registration.leader.rollNo,
      phone: registration.leader.phone,
    },
    ...registration.members.map((m, idx) => ({
      name: m.name,
      email: m.email.trim(),
      role: `Member ${idx + 2}`,
      rollNo: m.rollNo,
      phone: m.phone,
    })),
  ].filter((r) => Boolean(r.email));

  const results = await Promise.allSettled(
    recipients.map((recipient) => {
      const { subject, text, html } = buildParticipantConfirmationEmail({
        recipient,
        teamId,
        paymentId,
        orderId,
        amountInr,
        baseFeeInr,
        gstInr,
        upfrontFeeInr,
        psTitle,
        psCode,
        registration,
      });

      return transporter.sendMail({
        from: smtpFrom,
        to: recipient.email,
        replyTo: smtpUser,
        subject: subject.replace(/[\r\n]+/g, ' '),
        text,
        html,
      });
    })
  );

  transporter.close();

  const successCount = results.filter((r) => r.status === 'fulfilled').length;
  const failedResults = results.filter(
    (r): r is PromiseRejectedResult => r.status === 'rejected'
  );

  if (failedResults.length > 0) {
    console.error(
      'Partial/failed participant email dispatch:',
      failedResults.map((f) => f.reason)
    );
  }

  if (successCount === 0) {
    return {
      sent: false,
      message: 'Registration confirmed, but SMTP email delivery failed. Please verify SMTP settings.',
    };
  }

  if (successCount < recipients.length) {
    return {
      sent: true,
      message: `Confirmation emails sent to ${successCount} of ${recipients.length} participants.`,
    };
  }

  return {
    sent: true,
    message: `Personalized confirmation emails sent to all ${successCount} participants (${recipients.map((r) => r.email).join(', ')}).`,
  };
}

export async function POST(request: Request) {
  try {
    if (!isValidSameOrigin(request)) {
      return NextResponse.json(
        { success: false, error: 'Cross-origin request rejected.' },
        { status: 403 }
      );
    }

    const ip = getClientIp(request);
    const rl = checkRateLimit({ key: `register:${ip}`, limit: 12, windowMs: 15 * 60 * 1000 });
    if (!rl.allowed) {
      return rateLimitExceededResponse(rl.retryAfterSec);
    }

    const body = await request.json();
    const parsed = registerRequestSchema.parse(body);

    const selectedPs = SITE_CONFIG.PROBLEM_STATEMENTS.find(
      (p) => p.id === parsed.registration.problemStatementId
    );
    if (!selectedPs) {
      return NextResponse.json(
        { success: false, error: 'Invalid problem statement selected.' },
        { status: 400 }
      );
    }

    const fee = getRegistrationFeeBreakdown();
    const { baseFeeInr, gstInr, upfrontFeeInr, totalInr: amountInr, totalPaise } = fee;

    // Strictly verify HMAC signature AND confirm actual Razorpay Order/Payment amount, currency, leader binding & captured status
    const verification = await verifyAndConfirmRazorpayPayment({
      orderId: parsed.razorpay_order_id,
      paymentId: parsed.razorpay_payment_id,
      signature: parsed.razorpay_signature,
      expectedAmountPaise: totalPaise,
      expectedLeaderEmailHash: hashLeaderEmail(parsed.registration.leader.email),
    });

    if (!verification.ok) {
      return NextResponse.json(
        { success: false, error: verification.error || 'Payment could not be verified.' },
        { status: 400, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    const registeredAt = new Date().toISOString();
    const psCode = selectedPs.code;
    const psTitle = selectedPs.spotlightHeading || selectedPs.heading;

    // 1. Reserve & persist a guaranteed-unique CKVH27---- Team ID in MongoDB Atlas
    let teamId: string;
    let dbSaved = false;
    let dbMessage = 'MONGODB_URI not configured yet in .env.local.';
    let existingRecord: RegistrationDocument | undefined;

    try {
      const persisted = await persistRegistrationWithUniqueTeamId({
        teamName: parsed.registration.teamName,
        collegeName: parsed.registration.collegeName,
        problemStatementId: parsed.registration.problemStatementId,
        problemStatementCode: psCode,
        problemStatementTitle: psTitle,
        teamSize: parsed.registration.teamSize,
        leader: parsed.registration.leader,
        members: parsed.registration.members,
        paymentId: parsed.razorpay_payment_id,
        orderId: parsed.razorpay_order_id,
        paymentStatus: 'CONFIRMED',
        paymentMode: parsed.paymentMode,
        amountInr,
        emailSent: false,
        emailStatusMessage: 'Confirmation email pending.',
        registeredAt,
        createdAt: new Date(),
      });
      if (persisted.ownershipMismatch) {
        return NextResponse.json(
          {
            success: false,
            error: 'This Razorpay payment or order has already been claimed by another squad.',
          },
          { status: 409, headers: { 'Cache-Control': 'no-store' } }
        );
      }
      teamId = persisted.teamId;
      dbSaved = persisted.dbSaved;
      dbMessage = persisted.dbMessage;
      existingRecord = persisted.existingRecord;
    } catch (dbErr) {
      console.error('MongoDB Atlas insert error:', dbErr);
      if (isMongoConfigured()) {
        return NextResponse.json(
          {
            success: false,
            error: 'Database persistence error while finalizing registration. Please contact support with your Payment ID.',
          },
          { status: 500, headers: { 'Cache-Control': 'no-store' } }
        );
      }
      teamId = generateCandidateTeamId();
      dbSaved = false;
      dbMessage = 'Failed to persist to MongoDB Atlas.';
    }

    if (existingRecord) {
      return NextResponse.json(
        {
          success: true,
          teamId: existingRecord.teamId,
          paymentId: existingRecord.paymentId,
          orderId: existingRecord.orderId,
          paymentStatus: 'CONFIRMED' as const,
          paymentMode: existingRecord.paymentMode,
          amountInr: existingRecord.amountInr,
          emailSent: existingRecord.emailSent,
          emailStatusMessage: existingRecord.emailStatusMessage,
          dbSaved: true,
          dbMessage,
          registeredAt: existingRecord.registeredAt,
          registration: {
            teamName: existingRecord.teamName,
            collegeName: existingRecord.collegeName,
            problemStatementId: existingRecord.problemStatementId,
            teamSize: existingRecord.teamSize,
            leader: existingRecord.leader,
            members: existingRecord.members,
            consent: true,
          },
        },
        { headers: { 'Cache-Control': 'no-store' } }
      );
    }

    // 2. Dispatch personalized emails to ALL participants (leader + all squad members)
    let emailResult = { sent: false, message: 'Confirmation email pending.' };
    try {
      emailResult = await sendParticipantConfirmationEmails({
        teamId,
        paymentId: parsed.razorpay_payment_id,
        orderId: parsed.razorpay_order_id,
        amountInr,
        baseFeeInr,
        gstInr,
        upfrontFeeInr,
        psTitle,
        psCode,
        registration: parsed.registration,
      });
    } catch (mailError) {
      console.error('SMTP email dispatch error:', mailError);
      emailResult = {
        sent: false,
        message: 'Registration confirmed, but SMTP email delivery failed. Please verify SMTP settings.',
      };
    }

    // 3. Update email status in MongoDB
    if (dbSaved && isMongoConfigured()) {
      try {
        const col = await getRegistrationsCollection();
        await col.updateOne(
          { teamId },
          {
            $set: {
              emailSent: emailResult.sent,
              emailStatusMessage: emailResult.message,
            },
          }
        );
      } catch (updateErr) {
        console.error('MongoDB email status update error:', updateErr);
      }
    }

    return NextResponse.json({
      success: true,
      teamId,
      paymentId: parsed.razorpay_payment_id,
      orderId: parsed.razorpay_order_id,
      paymentStatus: 'CONFIRMED' as const,
      paymentMode: parsed.paymentMode,
      amountInr,
      emailSent: emailResult.sent,
      emailStatusMessage: emailResult.message,
      dbSaved,
      dbMessage,
      registeredAt,
      registration: parsed.registration,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: error.errors[0]?.message || 'Enter valid input' },
        { status: 400 }
      );
    }

    console.error('Registration endpoint error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
