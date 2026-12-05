import { NextResponse } from 'next/server';
import { verifyRazorpaySignature } from '@/lib/razorpay';

export async function POST(request: Request) {
  try {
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

    const isValid = verifyRazorpaySignature({
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      signature: razorpay_signature,
    });

    if (!isValid) {
      return NextResponse.json(
        {
          success: false,
          verified: false,
          error: 'Signature mismatch. Payment could not be verified.',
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

