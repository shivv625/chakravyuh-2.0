import { NextResponse } from 'next/server';

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

declare global {
  // eslint-disable-next-line no-var
  var _ckv2RateLimitStore: Map<string, RateLimitEntry> | undefined;
}

const store: Map<string, RateLimitEntry> =
  global._ckv2RateLimitStore ?? new Map<string, RateLimitEntry>();
if (!global._ckv2RateLimitStore) {
  global._ckv2RateLimitStore = store;
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;
  return 'unknown';
}

export function checkRateLimit(params: {
  key: string;
  limit: number;
  windowMs: number;
}): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();

  // Prune expired buckets opportunistically when store grows
  if (store.size > 2000) {
    store.forEach((v, k) => {
      if (v.resetAt <= now) store.delete(k);
    });
  }

  const existing = store.get(params.key);
  if (!existing || existing.resetAt <= now) {
    store.set(params.key, { count: 1, resetAt: now + params.windowMs });
    return { allowed: true, retryAfterSec: Math.ceil(params.windowMs / 1000) };
  }

  if (existing.count >= params.limit) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return {
    allowed: true,
    retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
  };
}

export function rateLimitExceededResponse(retryAfterSec: number) {
  return NextResponse.json(
    {
      success: false,
      error: `Too many requests. Please wait ${retryAfterSec}s and try again.`,
    },
    {
      status: 429,
      headers: { 'Retry-After': String(retryAfterSec) },
    }
  );
}

/**
 * Verifies same-origin for browser-initiated mutating requests when an Origin header is present.
 */
export function isValidSameOrigin(request: Request): boolean {
  const secFetchSite = request.headers.get('sec-fetch-site')?.toLowerCase();
  if (secFetchSite === 'cross-site') return false;

  const origin = request.headers.get('origin');
  if (!origin) return true; // Non-browser / server-to-server requests without Origin
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  if (!host) return false;
  try {
    const originHost = new URL(origin).host;
    return originHost.toLowerCase() === host.toLowerCase();
  } catch {
    return false;
  }
}
