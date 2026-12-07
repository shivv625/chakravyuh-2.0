import crypto from 'crypto';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'ckv2_admin_session';

export function timingSafeEqualStrings(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a, 'utf8').digest();
  const hashB = crypto.createHash('sha256').update(b, 'utf8').digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function getSessionSecret(): string | null {
  const secret = (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.RAZORPAY_KEY_SECRET ||
    ''
  ).trim();
  return secret || null;
}

export function getExpectedAdminPassword(): string {
  return (process.env.ADMIN_PASSWORD || '').trim();
}

export function signAdminToken(timestamp: string): string | null {
  const secret = getSessionSecret();
  if (!secret) return null;

  const sig = crypto
    .createHmac('sha256', secret)
    .update(`admin:${timestamp}`)
    .digest('hex');
  return `${timestamp}.${sig}`;
}

export function verifyAdminToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [timestamp, providedSig] = parts;
  if (!timestamp || !providedSig || !/^\d+$/.test(timestamp)) return false;

  // Reject tokens older than 24 hours (or from future clock skew > 5m)
  const tsNum = Number(timestamp);
  const now = Date.now();
  if (!Number.isFinite(tsNum) || now - tsNum > 24 * 60 * 60 * 1000 || tsNum - now > 5 * 60 * 1000) {
    return false;
  }

  const expectedToken = signAdminToken(timestamp);
  if (!expectedToken) return false;
  const expectedSig = expectedToken.split('.')[1];
  return timingSafeEqualStrings(expectedSig, providedSig);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminToken(token);
}
