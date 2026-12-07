import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { z } from 'zod';
import {
  checkRateLimit,
  getClientIp,
  isValidSameOrigin,
  rateLimitExceededResponse,
} from '@/lib/rateLimit';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100, 'Name is too long'),
  email: z.string().trim().email('Valid email is required').max(160, 'Email is too long'),
  subject: z.string().trim().min(3, 'Subject must be at least 3 characters').max(160, 'Subject is too long'),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(3000, 'Message is too long'),
});

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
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
    const rl = checkRateLimit({ key: `contact:${ip}`, limit: 5, windowMs: 15 * 60 * 1000 });
    if (!rl.allowed) {
      return rateLimitExceededResponse(rl.retryAfterSec);
    }

    const body = await request.json();
    const validatedData = contactSchema.parse(body);

    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();
    const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
    const smtpPort = Number(process.env.SMTP_PORT || 587);
    const smtpSecure = process.env.SMTP_SECURE === 'true';
    const targetInbox = 'hack@chakravyuh.space';
    const smtpFrom =
      process.env.SMTP_FROM?.trim() || `"Chakravyuh 2.0 Contact" <${smtpUser || targetInbox}>`;

    if (!smtpUser || !smtpPass) {
      return NextResponse.json(
        {
          success: false,
          error: 'Mail server is not configured. Please email us directly at hack@chakravyuh.space.',
        },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const safeName = escapeHtml(validatedData.name);
    const safeEmail = escapeHtml(validatedData.email);
    const safeSubject = escapeHtml(validatedData.subject);
    const safeMessage = escapeHtml(validatedData.message).replace(/\r?\n/g, '<br />');

    await transporter.sendMail({
      from: smtpFrom,
      to: targetInbox,
      replyTo: validatedData.email.replace(/[\r\n]+/g, ''),
      subject: `[Chakravyuh 2.0 Inquiry] ${validatedData.subject.replace(/[\r\n]+/g, ' ')}`,
      text: [
        `New Contact Form Message — Chakravyuh 2.0`,
        ``,
        `From    : ${validatedData.name} <${validatedData.email}>`,
        `Subject : ${validatedData.subject}`,
        ``,
        `Message:`,
        validatedData.message,
      ].join('\n'),
      html: `
      <div style="font-family:'Segoe UI',Arial,sans-serif;max-width:600px;margin:0 auto;background:#FFF6E3;border:3px solid #D9961F;border-radius:12px;overflow:hidden;color:#1B2A41;">
        <div style="background:#3A1D0E;padding:20px 24px;border-bottom:3px solid #F2B84B;">
          <p style="margin:0;color:#F2B84B;font-size:11px;letter-spacing:2px;text-transform:uppercase;font-weight:800;">
            CHAKRAVYUH 2.0 · WAR ROOM INQUIRY
          </p>
          <h2 style="margin:6px 0 0;color:#FFF6E3;font-size:20px;">
            ${safeSubject}
          </h2>
        </div>
        <div style="padding:22px 24px;">
          <p style="margin:0 0 8px;font-size:14px;"><strong>Sender Name:</strong> ${safeName}</p>
          <p style="margin:0 0 16px;font-size:14px;"><strong>Sender Email:</strong> <a href="mailto:${safeEmail}" style="color:#B8521A;">${safeEmail}</a></p>
          <div style="background:#FFFDF8;border:1px solid #D9961F;border-radius:8px;padding:14px;font-size:14px;line-height:1.6;">
            ${safeMessage}
          </div>
          <p style="margin:14px 0 0;font-size:12px;color:#6B3A1E;">
            Tip: Reply directly to this email to respond to ${safeName} (${safeEmail}).
          </p>
        </div>
      </div>`,
    });

    return NextResponse.json({
      success: true,
      message: 'Message dispatched successfully to hack@chakravyuh.space.',
      receivedAt: new Date().toISOString(),
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: error.errors[0]?.message || 'Validation error' },
        { status: 400 }
      );
    }

    console.error('Contact form SMTP error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to send email. Please contact hack@chakravyuh.space directly.' },
      { status: 500 }
    );
  }
}
