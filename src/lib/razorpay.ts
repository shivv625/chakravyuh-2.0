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

  const expectedBuf = Buffer.from(expectedHex, 'utf8');
  const providedBuf = Buffer.from(params.signature.trim(), 'utf8');

  if (expectedBuf.length !== providedBuf.length) {
    return false;
  }

  return crypto.timingSafeEqual(expectedBuf, providedBuf);
}

