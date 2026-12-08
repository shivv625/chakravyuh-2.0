import { NextResponse } from 'next/server';
import { getRazorpayClient, hashLeaderEmail } from '@/lib/razorpay';
import { getRegistrationFeeBreakdown, isValidEmail } from '@/lib/registration';
import {
  checkRateLimit,
  getClientIp,
  isValidSameOrigin,
  rateLimitExceededResponse,
} from '@/lib/rateLimit';

export async function POST(request: Request) {
  try {
    if (!isValidSameOrigin(request)) {
      return NextResponse.json(
        { success: false, error: 'Cross-origin request rejected.' },
        { status: 403 }
      );
    }

    const ip = getClientIp(request);
    const rl = checkRateLimit({ key: `create-order:${ip}`, limit: 15, windowMs: 15 * 60 * 1000 });
    if (!rl.allowed) {
      return rateLimitExceededResponse(rl.retryAfterSec);
    }

    const body = await request.json().catch(() => ({}));

    // Always calculate fee & currency strictly on server (never trust client amount/currency)
    const fee = getRegistrationFeeBreakdown();
    const amountPaise = fee.totalPaise;

    if (!Number.isFinite(amountPaise) || amountPaise < 100) {
      return NextResponse.json(
        {
          success: false,
          error: 'Amount must be at least 100 paise (₹1.00).',
        },
        { status: 400 }
      );
    }

    const rawReceipt = typeof body.receipt === 'string' ? body.receipt.trim() : '';
    const sanitizedReceipt = rawReceipt.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40);
    const receipt = sanitizedReceipt || `rcpt_ckv2_${Date.now()}`;
    const rawTeamName = typeof body.teamName === 'string' ? body.teamName.trim() : '';
    const teamName = (rawTeamName || 'Chakravyuh Squad').slice(0, 80);
    const rawLeaderEmail = typeof body.leaderEmail === 'string' ? body.leaderEmail.trim() : '';
    const leaderEmailHash =
      rawLeaderEmail && isValidEmail(rawLeaderEmail) ? hashLeaderEmail(rawLeaderEmail) : '';

    const { client, config } = getRazorpayClient();

    const order = await client.orders.create({
      amount: amountPaise,
      currency: 'INR',
      receipt,
      notes: {
        teamName,
        event: 'Chakravyuh 2.0',
        baseFeeInr: String(fee.baseFeeInr),
        gstInr: String(fee.gstInr),
        upfrontFeeInr: String(fee.upfrontFeeInr),
        totalInr: String(fee.totalInr),
        ...(leaderEmailHash ? { leaderEmailHash } : {}),
      },
    });

    return NextResponse.json(
      {
        success: true,
        mode: 'live',
        order_id: order.id,
        orderId: order.id,
        amount: Number(order.amount),
        amountInr: Number((Number(order.amount) / 100).toFixed(2)),
        baseFeeInr: fee.baseFeeInr,
        gstInr: fee.gstInr,
        upfrontFeeInr: fee.upfrontFeeInr,
        currency: order.currency,
        keyId: config.keyId,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (err: unknown) {
    const errorObj = err as { statusCode?: number; code?: string };
    const statusCode = errorObj?.statusCode;

    if (statusCode === 401) {
      const message =
        errorObj?.code === 'MISSING_CREDENTIALS'
          ? 'Payment gateway is not configured on the server.'
          : 'Payment gateway authentication failed.';
      return NextResponse.json({ success: false, error: message }, { status: 401 });
    }

    console.error('Razorpay order creation error:', err);
    return NextResponse.json(
      { success: false, error: 'Unable to create Razorpay order.' },
      { status: 500 }
    );
  }
}
