import { NextRequest, NextResponse } from 'next/server';
import { AUTH_CONFIG } from '@/config/constants';
import { getEnv } from '@/config/env';
import { VI_COPY } from '@/copy/vi';
import { parseConfiguredAccounts } from '@/providers/auth/accounts';

function isPublicPath(pathname: string): boolean {
  return AUTH_CONFIG.PUBLIC_PATHS.some(
    (publicPath) => pathname === publicPath || pathname.startsWith(`${publicPath}/`),
  );
}

async function verifySessionTokenEdge(
  token: string | undefined,
  secret: string,
  nowMs = Date.now(),
): Promise<{ userId: string } | null> {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;

  const [userId, expiresAtRaw, sig] = parts;
  if (!userId || !/^\d+$/.test(expiresAtRaw) || !/^[0-9a-f]{64}$/i.test(sig)) {
    return null;
  }

  const expiresAt = Number(expiresAtRaw);
  if (!Number.isSafeInteger(expiresAt) || expiresAt <= nowMs) return null;

  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['verify'],
  );

  const sigBytes = new Uint8Array(sig.length / 2);
  for (let i = 0; i < sigBytes.length; i++) {
    sigBytes[i] = parseInt(sig.slice(i * 2, i * 2 + 2), 16);
  }

  const valid = await crypto.subtle.verify(
    'HMAC',
    key,
    sigBytes,
    encoder.encode(`${userId}.${expiresAtRaw}`),
  );

  return valid ? { userId } : null;
}

export async function middleware(request: NextRequest): Promise<NextResponse> {
  const env = getEnv();
  const hasAccounts = parseConfiguredAccounts(env.AUTH_ACCOUNTS).length > 0;
  const hasPasscode = env.APP_PASSCODE.trim().length > 0;

  if (!hasAccounts && !hasPasscode) {
    return NextResponse.next();
  }

  const { pathname, search } = request.nextUrl;
  if (isPublicPath(pathname)) {
    return NextResponse.next();
  }

  const token = request.cookies.get(AUTH_CONFIG.SESSION_COOKIE_NAME)?.value;
  const verified = await verifySessionTokenEdge(token, env.AUTH_SECRET);
  if (verified) {
    return NextResponse.next();
  }

  if (pathname === '/api' || pathname.startsWith('/api/')) {
    return NextResponse.json(
      {
        error: {
          code: 'UNAUTHORIZED',
          message: VI_COPY.errors.unauthorized,
        },
      },
      { status: 401 },
    );
  }

  const authUrl = request.nextUrl.clone();
  authUrl.pathname = hasAccounts ? '/login' : '/unlock';
  authUrl.search = '';
  if (pathname !== '/') {
    authUrl.searchParams.set('next', `${pathname}${search}`);
  }
  return NextResponse.redirect(authUrl);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)'],
};
