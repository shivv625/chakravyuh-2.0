import { NextResponse } from 'next/server';
import crypto from 'crypto';
import nodemailer from 'nodemailer';
import { z } from 'zod';
import { registrationPayloadSchema } from '@/lib/registration';
import { verifyRazorpaySignature } from '@/lib/razorpay';
import { getRegistrationsCollection, isMongoConfigured } from '@/lib/mongodb';
import { SITE_CONFIG } from '@/content/site';

const registerRequestSchema = z.object({
  registration: registrationPayloadSchema,
  paymentMode: z.enum(['live', 'sandbox']),
  razorpay_order_id: z.string().min(1),
  razorpay_payment_id: z.string().min(1),
  razorpay_signature: z.string().optional(),
});

function generateUniqueTeamId(): string {
  const randomDigits = crypto.randomInt(1000, 9999);
  const randomHex = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `CKV2-${randomDigits}-${randomHex}`;
}

async function sendConfirmationEmail(params: {
  teamId: string;
  paymentId: string;
  orderId: string;
  amountInr: number;
  psTitle: string;
  psCode: string;
  registration: z.infer<typeof registrationPayloadSchema>;
}): Promise<{ sent: boolean; message: string }> {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpSecure = process.env.SMTP_SECURE === 'true';
  const smtpFrom = process.env.SMTP_FROM || `"Chakravyuh 2.0" <${smtpUser || 'chakravyuh@gita.edu.in'}>`;

  if (!smtpUser || !smtpPass) {
    return {
      sent: false,
      message: 'SMTP credentials not yet configured in environment variables.',
    };
  }

  const { teamId, paymentId, orderId, amountInr, psTitle, psCode, registration } = params;

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const memberRowsHtml = registration.members
    .map(
      (m, idx) => `
      <tr>
        <td style="padding:8px 12px;border-bottom:1px solid #ead5ac;">Member ${idx + 2}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #ead5ac;"><strong>${m.name}</strong></td>
        <td style="padding:8px 12px;border-bottom:1px solid #ead5ac;">${m.rollNo}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #ead5ac;">${m.phone}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #ead5ac;">${m.email}</td>
      </tr>`
    )
    .join('');

  const html = `
  <div style="font-family:'Segoe UI',Arial,sans-serif;max-width:640px;margin:0 auto;background:#FFF6E3;border:3px solid #D9961F;border-radius:12px;overflow:hidden;color:#1B2A41;">
    <div style="background:#3A1D0E;padding:24px;text-align:center;border-bottom:3px solid #F2B84B;">
      <p style="margin:0;color:#F2B84B;font-size:12px;letter-spacing:2px;text-transform:uppercase;font-weight:700;">CHAKRAVYUH 2.0 · GITA AUTONOMOUS COLLEGE</p>
      <h1 style="margin:8px 0 0;color:#FFF6E3;font-size:24px;">Registration & Payment Confirmed</h1>
    </div>

    <div style="padding:24px;">
      <p style="margin:0 0 16px;font-size:15px;">Greetings <strong>${registration.leader.name}</strong>,</p>
      <p style="margin:0 0 20px;font-size:14px;line-height:1.6;">
        Your squad <strong>${registration.teamName}</strong> has officially secured entry to the 24-Hour National Hackathon at GITA Autonomous College, Bhubaneswar (16th–17th Feb 2027).
      </p>

      <div style="background:#3A1D0E;border:2px solid #F2B84B;border-radius:10px;padding:18px;text-align:center;margin-bottom:20px;">
        <div style="color:#FFF6E3;font-size:11px;letter-spacing:2px;text-transform:uppercase;">Official Unique Team ID</div>
        <div style="color:#F2B84B;font-size:28px;font-weight:900;letter-spacing:3px;margin-top:4px;">${teamId}</div>
        <div style="color:#EAD5AC;font-size:12px;margin-top:6px;">Payment ID: ${paymentId} · ₹${amountInr} Verified</div>
      </div>

      <h3 style="margin:0 0 10px;color:#6B3A1E;font-size:15px;text-transform:uppercase;">Squad Details</h3>
      <p style="margin:4px 0;font-size:13px;"><strong>Team Name:</strong> ${registration.teamName}</p>
      <p style="margin:4px 0;font-size:13px;"><strong>College:</strong> ${registration.collegeName}</p>
      <p style="margin:4px 0;font-size:13px;"><strong>Problem Statement:</strong> ${psCode} — ${psTitle}</p>
      <p style="margin:4px 0 16px;font-size:13px;"><strong>Team Size:</strong> ${registration.teamSize} Members · <strong>Order ID:</strong> ${orderId}</p>

      <h3 style="margin:0 0 8px;color:#6B3A1E;font-size:14px;text-transform:uppercase;">Roster</h3>
      <table style="width:100%;border-collapse:collapse;background:#FFFDF8;border:1px solid #D9961F;font-size:12px;">
        <thead>
          <tr style="background:#F6E5C3;text-align:left;color:#3A1D0E;">
            <th style="padding:8px 12px;">Role</th>
            <th style="padding:8px 12px;">Name</th>
            <th style="padding:8px 12px;">Roll No.</th>
            <th style="padding:8px 12px;">Phone</th>
            <th style="padding:8px 12px;">Email</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="padding:8px 12px;border-bottom:1px solid #ead5ac;">Leader</td>
            <td style="padding:8px 12px;border-bottom:1px solid #ead5ac;"><strong>${registration.leader.name}</strong></td>
            <td style="padding:8px 12px;border-bottom:1px solid #ead5ac;">${registration.leader.rollNo}</td>
            <td style="padding:8px 12px;border-bottom:1px solid #ead5ac;">${registration.leader.phone}</td>
            <td style="padding:8px 12px;border-bottom:1px solid #ead5ac;">${registration.leader.email}</td>
          </tr>
          ${memberRowsHtml}
        </tbody>
      </table>

      <p style="margin:18px 0 0;font-size:12px;color:#6B3A1E;">
        Please retain your Unique Team ID (<strong>${teamId}</strong>) for campus check-in and submission verification.
      </p>
    </div>
  </div>`;

  const memberEmails = registration.members.map((m) => m.email).filter(Boolean);

  await transporter.sendMail({
    from: smtpFrom,
    to: registration.leader.email,
    cc: memberEmails.length > 0 ? memberEmails : undefined,
    subject: `[Chakravyuh 2.0] Team Registered: ${registration.teamName} (${teamId})`,
    text: `Registration Confirmed!\nTeam ID: ${teamId}\nTeam: ${registration.teamName}\nCollege: ${registration.collegeName}\nPS: ${psCode} - ${psTitle}\nPayment ID: ${paymentId}\nLeader: ${registration.leader.name} (${registration.leader.email}, ${registration.leader.phone}, Roll: ${registration.leader.rollNo})`,
    html,
  });

  return {
    sent: true,
    message: `Confirmation email sent to ${registration.leader.email}`,
  };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = registerRequestSchema.parse(body);

    if (parsed.paymentMode === 'live') {
      if (!parsed.razorpay_signature) {
        return NextResponse.json(
          { success: false, error: 'Missing payment verification signature.' },
          { status: 400 }
        );
      }

      const verified = verifyRazorpaySignature({
        orderId: parsed.razorpay_order_id,
        paymentId: parsed.razorpay_payment_id,
        signature: parsed.razorpay_signature,
      });

      if (!verified) {
        return NextResponse.json(
          { success: false, error: 'Invalid Razorpay payment signature.' },
          { status: 400 }
        );
      }
    }

    const teamId = generateUniqueTeamId();
    const amountInr = Math.max(
      1,
      Number(process.env.NEXT_PUBLIC_REGISTRATION_FEE_INR || 400)
    );

    const selectedPs = SITE_CONFIG.PROBLEM_STATEMENTS.find(
      (p) => p.id === parsed.registration.problemStatementId
    );

    const registeredAt = new Date().toISOString();
    const psCode = selectedPs?.code || 'PS';
    const psTitle =
      selectedPs?.spotlightHeading ||
      selectedPs?.heading ||
      parsed.registration.problemStatementId;

    let emailResult = { sent: false, message: 'Confirmation email pending.' };
    try {
      emailResult = await sendConfirmationEmail({
        teamId,
        paymentId: parsed.razorpay_payment_id,
        orderId: parsed.razorpay_order_id,
        amountInr,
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

    let dbSaved = false;
    let dbMessage = 'MONGODB_URI not configured yet in .env.local.';
    if (isMongoConfigured()) {
      try {
        const col = await getRegistrationsCollection();
        await col.insertOne({
          teamId,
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
          emailSent: emailResult.sent,
          emailStatusMessage: emailResult.message,
          registeredAt,
          createdAt: new Date(),
        });
        dbSaved = true;
        dbMessage = 'Saved to MongoDB Atlas';
      } catch (dbErr) {
        console.error('MongoDB Atlas insert error:', dbErr);
        dbMessage = 'Failed to persist to MongoDB Atlas.';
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
