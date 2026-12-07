import { NextResponse } from 'next/server';
import { verifyAndConfirmRazorpayPayment } from '@/lib/razorpay';
import { getRegistrationFeeBreakdown } from '@/lib/registration';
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
        { success: false, verified: false, error: 'Cross-origin request rejected.' },
        { status: 403 }
      );
    }

    const ip = getClientIp(request);
    const rl = checkRateLimit({ key: `verify-payment:${ip}`, limit: 20, windowMs: 10 * 60 * 1000 });
    if (!rl.allowed) {
      return rateLimitExceededResponse(rl.retryAfterSec);
    }

    const body = await request.json().catch(() => null);
    if (!body) {
      return NextResponse.json(
        { success: false, verified: false, error: 'Invalid JSON payload.' },
        { status: 400 }
      );
    }

    const razorpay_order_id =
      typeof body.razorpay_order_id === 'string' ? body.razorpay_order_id.trim() : '';
    const razorpay_payment_id =
      typeof body.razorpay_payment_id === 'string' ? body.razorpay_payment_id.trim() : '';
    const razorpay_signature =
      typeof body.razorpay_signature === 'string' ? body.razorpay_signature.trim() : '';

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        {
          success: false,
          verified: false,
          error: 'Missing required fields: razorpay_order_id, razorpay_payment_id, or razorpay_signature.',
        },
        { status: 400 }
      );
    }

    if (!process.env.RAZORPAY_KEY_SECRET) {
      return NextResponse.json(
        { success: false, verified: false, error: 'Razorpay secret key is not configured.' },
        { status: 500 }
      );
    }

    const fee = getRegistrationFeeBreakdown();
    const result = await verifyAndConfirmRazorpayPayment({
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      signature: razorpay_signature,
      expectedAmountPaise: fee.totalPaise,
    });

    if (!result.ok) {
      return NextResponse.json(
        {
          success: false,
          verified: false,
          error: result.error || 'Signature mismatch. Payment could not be verified.',
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      verified: true,
      razorpay_order_id,
      razorpay_payment_id,
      message: 'Payment signature verified successfully.',
    });
  } catch (error) {
    console.error('Razorpay verify-payment error:', error);
    return NextResponse.json(
      { success: false, verified: false, error: 'Payment verification failed.' },
      { status: 500 }
    );
  }
}
