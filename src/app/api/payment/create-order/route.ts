import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const teamName = typeof body.teamName === 'string' ? body.teamName : 'Chakravyuh Squad';

    const amountInr = Math.max(
      1,
      Number(process.env.NEXT_PUBLIC_REGISTRATION_FEE_INR || 400)
    );
    const amountPaise = Math.round(amountInr * 100);

    const keyId = process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (keyId && keySecret) {
      const razorpay = new Razorpay({
        key_id: keyId,
        key_secret: keySecret,
      });

      const order = await razorpay.orders.create({
        amount: amountPaise,
        currency: 'INR',
        receipt: `rcpt_ckv2_${Date.now()}`,
        notes: {
          teamName,
          event: 'Chakravyuh 2.0',
        },
      });

      return NextResponse.json({
        success: true,
        mode: 'live',
        orderId: order.id,
        amount: amountPaise,
        amountInr,
        currency: order.currency,
        keyId,
      });
    }

    // Fallback sandbox order when Razorpay credentials are not yet configured
    return NextResponse.json({
      success: true,
      mode: 'sandbox',
      orderId: `order_sandbox_${Date.now()}`,
      amount: amountPaise,
      amountInr,
      currency: 'INR',
      keyId: null,
    });
  } catch (error) {
    console.error('Razorpay order creation error:', error);
    return NextResponse.json(
      { success: false, error: 'Unable to initiate Razorpay payment order.' },
      { status: 500 }
    );
  }
}
