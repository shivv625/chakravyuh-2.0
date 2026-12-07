import crypto from 'crypto';
import Razorpay from 'razorpay';

export interface RazorpayConfig {
  keyId: string;
  keySecret: string;
}

export function getRazorpayConfig(): RazorpayConfig | null {
  const keyId = (process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || '').trim();
  const keySecret = (process.env.RAZORPAY_KEY_SECRET || '').trim();
  if (!keyId || !keySecret) return null;
  return { keyId, keySecret };
}

export function getRazorpayClient(): { client: Razorpay; config: RazorpayConfig } {
  const config = getRazorpayConfig();
  if (!config) {
    const authErr = new Error('Razorpay API credentials are missing in environment variables.') as Error & {
      statusCode?: number;
      code?: string;
    };
    authErr.statusCode = 401;
    authErr.code = 'MISSING_CREDENTIALS';
    throw authErr;
  }

  const client = new Razorpay({
    key_id: config.keyId,
    key_secret: config.keySecret,
  });

  return { client, config };
}

export function verifyRazorpaySignature(params: {
  orderId: string;
  paymentId: string;
  signature: string;
}): boolean {
  const secret = (process.env.RAZORPAY_KEY_SECRET || '').trim();
  if (!secret || !params.orderId || !params.paymentId || !params.signature) {
    return false;
  }

  const expectedHex = crypto
    .createHmac('sha256', secret)
    .update(`${params.orderId}|${params.paymentId}`)
    .digest('hex');

  const expectedDigest = crypto.createHash('sha256').update(expectedHex, 'utf8').digest();
  const providedDigest = crypto.createHash('sha256').update(params.signature.trim(), 'utf8').digest();
  return crypto.timingSafeEqual(expectedDigest, providedDigest);
}

/**
 * Verifies HMAC signature AND cross-checks the actual Razorpay Order & Payment records
 * against expected server amount/currency and captured status (auto-capturing if authorized).
 */
export async function verifyAndConfirmRazorpayPayment(params: {
  orderId: string;
  paymentId: string;
  signature: string;
  expectedAmountPaise: number;
}): Promise<{ ok: boolean; error?: string }> {
  if (!verifyRazorpaySignature(params)) {
    return { ok: false, error: 'Invalid Razorpay payment signature.' };
  }

  try {
    const { client } = getRazorpayClient();
    const [order, payment] = await Promise.all([
      client.orders.fetch(params.orderId),
      client.payments.fetch(params.paymentId),
    ]);

    if (!order || !payment) {
      return { ok: false, error: 'Unable to verify payment record with Razorpay.' };
    }

    if (payment.order_id !== params.orderId) {
      return { ok: false, error: 'Payment does not belong to the specified Razorpay order.' };
    }

    if (Number(order.amount) !== params.expectedAmountPaise || Number(payment.amount) !== params.expectedAmountPaise) {
      return { ok: false, error: 'Payment amount mismatch against registration fee.' };
    }

    if (String(order.currency).toUpperCase() !== 'INR' || String(payment.currency).toUpperCase() !== 'INR') {
      return { ok: false, error: 'Invalid payment currency.' };
    }

    if (payment.status === 'authorized') {
      await client.payments.capture(params.paymentId, params.expectedAmountPaise, 'INR');
    } else if (payment.status !== 'captured') {
      return {
        ok: false,
        error: `Payment is not captured (current status: ${String(payment.status)}).`,
      };
    }

    return { ok: true };
  } catch (err) {
    console.error('Razorpay server payment fetch error:', err);
    return { ok: false, error: 'Unable to confirm payment status with Razorpay.' };
  }
}
