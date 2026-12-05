import crypto from 'crypto';
import { NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  getExpectedAdminPassword,
  isAdminAuthenticated,
  signAdminToken,
} from '@/lib/adminAuth';
import { isMongoConfigured } from '@/lib/mongodb';

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({
    authenticated,
    mongoConfigured: isMongoConfigured(),
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const password = typeof body.password === 'string' ? body.password : '';
    const expected = getExpectedAdminPassword();

    if (!expected) {
      return NextResponse.json(
        { success: false, error: 'ADMIN_PASSWORD is not configured in environment variables.' },
        { status: 500 }
      );
    }

    const expectedBuf = Buffer.from(expected, 'utf8');
    const providedBuf = Buffer.from(password, 'utf8');

    const matches =
      expectedBuf.length === providedBuf.length &&
      crypto.timingSafeEqual(expectedBuf, providedBuf);

    if (!matches) {
      return NextResponse.json(
        { success: false, error: 'Invalid commander passcode.' },
        { status: 401 }
      );
    }

    const token = signAdminToken(String(Date.now()));
    const response = NextResponse.json({
      success: true,
      authenticated: true,
      mongoConfigured: isMongoConfigured(),
    });

    response.cookies.set({
      name: ADMIN_COOKIE_NAME,
      value: token,
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24,
      secure: process.env.NODE_ENV === 'production',
    });

    return response;
  } catch (error) {
    console.error('Admin login error:', error);
    return NextResponse.json(
      { success: false, error: 'Authentication failed.' },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true, authenticated: false });
  response.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: '',
    httpOnly: true,
    path: '/',
    maxAge: 0,
  });
  return response;
}
