import { NextResponse } from 'next/server';
import { getRazorpayClient } from '@/lib/razorpay';
import { getRegistrationFeeBreakdown } from '@/lib/registration';

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));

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

    const currency = typeof body.currency === 'string' && body.currency.trim()
      ? body.currency.trim().toUpperCase()
      : 'INR';
    const receipt = typeof body.receipt === 'string' && body.receipt.trim()
      ? body.receipt.trim().slice(0, 40)
      : `rcpt_ckv2_${Date.now()}`;
    const teamName = typeof body.teamName === 'string' ? body.teamName : 'Chakravyuh Squad';

    const { client, config } = getRazorpayClient();

    const order = await client.orders.create({
      amount: amountPaise,
      currency,
      receipt,
      notes: {
        teamName,
        event: 'Chakravyuh 2.0',
        baseFeeInr: String(fee.baseFeeInr),
        gstInr: String(fee.gstInr),
        totalInr: String(fee.totalInr),
      },
    });

    return NextResponse.json({
      success: true,
      mode: 'live',
      order_id: order.id,
      orderId: order.id,
      amount: Number(order.amount),
      amountInr: Number(order.amount) / 100,
      baseFeeInr: fee.baseFeeInr,
      gstInr: fee.gstInr,
      currency: order.currency,
      keyId: config.keyId,
    });
  } catch (err: unknown) {
    const errorObj = err as { statusCode?: number; code?: string; error?: { description?: string }; message?: string };
    const statusCode = errorObj?.statusCode;

    if (statusCode === 401) {
      const message =
        errorObj?.code === 'MISSING_CREDENTIALS'
          ? 'Razorpay API credentials are missing. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env.local and restart the server.'
          : 'Razorpay authentication failed. Verify that RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env.local are an active matching pair from your Razorpay Dashboard, then restart the server.';
      return NextResponse.json(
        {
          success: false,
          error: message,
        },
        { status: 401 }
      );
    }

    console.error('Razorpay order creation error:', err);
    return NextResponse.json(
      {
        success: false,
        error:
          errorObj?.error?.description ||
          errorObj?.message ||
          'Unable to create Razorpay order.',
      },
      { status: 500 }
    );
  }
}

