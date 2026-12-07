import { NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  getExpectedAdminPassword,
  isAdminAuthenticated,
  signAdminToken,
  timingSafeEqualStrings,
} from '@/lib/adminAuth';
import { isMongoConfigured } from '@/lib/mongodb';
import {
  checkRateLimit,
  getClientIp,
  isValidSameOrigin,
  rateLimitExceededResponse,
} from '@/lib/rateLimit';

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json(
    {
      authenticated,
      mongoConfigured: isMongoConfigured(),
    },
    {
      headers: { 'Cache-Control': 'no-store' },
    }
  );
}

export async function POST(request: Request) {
  try {
    if (!isValidSameOrigin(request)) {
      return NextResponse.json(
        { success: false, error: 'Cross-origin request rejected.' },
        { status: 403 }
      );
    }

    const ip = getClientIp(request);
    const rl = checkRateLimit({
      key: `admin-login:${ip}`,
      limit: 5,
      windowMs: 15 * 60 * 1000,
    });
    if (!rl.allowed) {
      return rateLimitExceededResponse(rl.retryAfterSec);
    }

    const body = await request.json().catch(() => ({}));
    const password = typeof body.password === 'string' ? body.password : '';
    const expected = getExpectedAdminPassword();

    if (!expected) {
      return NextResponse.json(
        { success: false, error: 'Admin access is not configured on the server.' },
        { status: 500 }
      );
    }

    if (!password || !timingSafeEqualStrings(expected, password)) {
      return NextResponse.json(
        { success: false, error: 'Invalid commander passcode.' },
        { status: 401 }
      );
    }

    const token = signAdminToken(String(Date.now()));
    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Session secret is not configured on the server.' },
        { status: 500 }
      );
    }

    const response = NextResponse.json(
      {
        success: true,
        authenticated: true,
        mongoConfigured: isMongoConfigured(),
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );

    response.cookies.set({
      name: ADMIN_COOKIE_NAME,
      value: token,
      httpOnly: true,
      sameSite: 'strict',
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

export async function DELETE(request: Request) {
  if (!isValidSameOrigin(request)) {
    return NextResponse.json(
      { success: false, error: 'Cross-origin request rejected.' },
      { status: 403 }
    );
  }

  const response = NextResponse.json({ success: true, authenticated: false });
  response.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: '',
    httpOnly: true,
    sameSite: 'strict',
    path: '/',
    maxAge: 0,
    secure: process.env.NODE_ENV === 'production',
  });
  return response;
}
