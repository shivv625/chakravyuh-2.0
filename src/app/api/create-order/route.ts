import { NextResponse } from 'next/server';
import { getRazorpayClient } from '@/lib/razorpay';

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));

    const defaultInr = Number(process.env.NEXT_PUBLIC_REGISTRATION_FEE_INR || 400);
    const rawAmount =
      body.amount !== undefined && body.amount !== null
        ? Number(body.amount)
        : Math.round(defaultInr * 100);

    if (!Number.isFinite(rawAmount) || Math.round(rawAmount) < 100) {
      return NextResponse.json(
        {
          success: false,
          error: 'Amount must be at least 100 paise (₹1.00).',
        },
        { status: 400 }
      );
    }

    const amountPaise = Math.round(rawAmount);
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
      },
    });

    return NextResponse.json({
      success: true,
      mode: 'live',
      order_id: order.id,
      orderId: order.id,
      amount: Number(order.amount),
      amountInr: Number(order.amount) / 100,
      currency: order.currency,
      keyId: config.keyId,
    });
  } catch (err: unknown) {
    const errorObj = err as { statusCode?: number; error?: { description?: string }; message?: string };
    const statusCode = errorObj?.statusCode;

    if (statusCode === 401) {
      return NextResponse.json(
        {
          success: false,
          error: 'Razorpay authentication failed. Verify API credentials.',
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

