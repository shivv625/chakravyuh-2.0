import crypto from 'crypto';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'ckv2_admin_session';

function getSessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.RAZORPAY_KEY_SECRET ||
    'ckv2-default-session-key'
  );
}

export function getExpectedAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || '';
}

export function signAdminToken(timestamp: string): string {
  const sig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(`admin:${timestamp}`)
    .digest('hex');
  return `${timestamp}.${sig}`;
}

export function verifyAdminToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [timestamp, providedSig] = parts;
  if (!timestamp || !providedSig) return false;

  // Reject tokens older than 24 hours
  const tsNum = Number(timestamp);
  if (!Number.isFinite(tsNum) || Date.now() - tsNum > 24 * 60 * 60 * 1000) {
    return false;
  }

  const expectedToken = signAdminToken(timestamp);
  const expectedSig = expectedToken.split('.')[1];
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  const providedBuf = Buffer.from(providedSig, 'utf8');

  if (expectedBuf.length !== providedBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, providedBuf);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminToken(token);
}
