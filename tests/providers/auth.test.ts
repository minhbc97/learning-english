import { afterEach, describe, expect, it } from 'vitest';
import { NextRequest } from 'next/server';
import { z } from 'zod';
import { APP_DEFAULTS, AUTH_CONFIG } from '@/config/constants';
import { VI_COPY } from '@/copy/vi';
import {
  AiUnavailableError,
  NotFoundError,
  UnauthorizedError,
  ValidationError,
} from '@/domain/errors';
import { createPasscodeAuthProvider } from '@/providers/auth';
import { ok, fail } from '@/http/response';
import { parseJsonBody, withApiHandler } from '@/http/handler';
import { POST as unlockPost } from '@/app/api/auth/unlock/route';
import { POST as logoutPost } from '@/app/api/auth/logout/route';
import { GET as healthGet } from '@/app/api/health/route';
import { middleware } from '@/middleware';

const TEST_SECRET = 'test-auth-secret-32-bytes-minimum';
const TEST_PASSCODE = '246810';

const originalPasscode = process.env.APP_PASSCODE;
const originalSecret = process.env.AUTH_SECRET;

afterEach(() => {
  if (originalPasscode === undefined) {
    delete process.env.APP_PASSCODE;
  } else {
    process.env.APP_PASSCODE = originalPasscode;
  }

  if (originalSecret === undefined) {
    delete process.env.AUTH_SECRET;
  } else {
    process.env.AUTH_SECRET = originalSecret;
  }
});

describe('PasscodeAuthProvider', () => {
  it('bypasses auth in local dev when passcode is empty and returns owner user', async () => {
    const auth = createPasscodeAuthProvider({ passcode: '', secret: TEST_SECRET });

    expect(auth.isEnabled()).toBe(false);
    const user = await auth.getCurrentUser();
    expect(user).toEqual({
      id: APP_DEFAULTS.OWNER_USER_ID,
      role: 'owner',
      displayName: APP_DEFAULTS.OWNER_DISPLAY_NAME,
    });
  });

  it('verifies passcodes and HMAC-signed session tokens when enabled', async () => {
    const auth = createPasscodeAuthProvider({
      passcode: TEST_PASSCODE,
      secret: TEST_SECRET,
    });

    expect(auth.isEnabled()).toBe(true);
    expect(auth.verifyPasscode(TEST_PASSCODE)).toBe(true);
    expect(auth.verifyPasscode('wrong-pin')).toBe(false);
    expect(auth.verifyPasscode('')).toBe(false);
    expect(auth.verifyPasscode(`${TEST_PASSCODE}9`)).toBe(false);

    const nowMs = Date.UTC(2026, 11, 1, 12, 0, 0);
    const token = auth.createSessionToken(APP_DEFAULTS.OWNER_USER_ID, nowMs);

    expect(auth.verifySessionToken(token, nowMs + 1_000)).toEqual({
      userId: APP_DEFAULTS.OWNER_USER_ID,
    });

    // Reject missing, tampered, and expired tokens
    expect(await auth.getCurrentUser(undefined)).toBeNull();
    expect(auth.verifySessionToken('malformed-token', nowMs + 1_000)).toBeNull();

    const [userId, expiresAt, sig] = token.split('.');
    expect(auth.verifySessionToken(`admin.${expiresAt}.${sig}`, nowMs + 1_000)).toBeNull();
    expect(auth.verifySessionToken(`${userId}.${Number(expiresAt) + 1}.${sig}`, nowMs + 1_000)).toBeNull();
    expect(auth.verifySessionToken(`${userId}.${expiresAt}.0000${sig.slice(4)}`, nowMs + 1_000)).toBeNull();

    const expiredAtMs = nowMs + AUTH_CONFIG.SESSION_TTL_SECONDS * 1000 + 1;
    expect(auth.verifySessionToken(token, expiredAtMs)).toBeNull();

    const validUser = await auth.getCurrentUser(auth.createSessionToken(APP_DEFAULTS.OWNER_USER_ID));
    expect(validUser?.id).toBe(APP_DEFAULTS.OWNER_USER_ID);
  });
});

describe('HTTP envelope & withApiHandler', () => {
  it('wraps success data and maps domain/Zod/unknown errors cleanly', async () => {
    const created = ok({ ready: true }, 201);
    expect(created.status).toBe(201);
    expect(await created.json()).toEqual({ data: { ready: true } });

    const unauthorizedRes = fail(new UnauthorizedError(VI_COPY.errors.unauthorized));
    expect(unauthorizedRes.status).toBe(401);
    expect(await unauthorizedRes.json()).toEqual({
      error: { code: 'UNAUTHORIZED', message: VI_COPY.errors.unauthorized },
    });

    const validationRes = fail(new ValidationError(VI_COPY.errors.validation));
    expect(validationRes.status).toBe(400);
    expect(await validationRes.json()).toEqual({
      error: { code: 'VALIDATION_ERROR', message: VI_COPY.errors.validation },
    });

    const notFoundRes = fail(new NotFoundError(VI_COPY.errors.notFound));
    expect(notFoundRes.status).toBe(404);
    expect(await notFoundRes.json()).toEqual({
      error: { code: 'NOT_FOUND', message: VI_COPY.errors.notFound },
    });

    const aiRes = fail(new AiUnavailableError(VI_COPY.errors.aiUnavailable));
    expect(aiRes.status).toBe(503);
    expect(await aiRes.json()).toEqual({
      error: { code: 'AI_UNAVAILABLE', message: VI_COPY.errors.aiUnavailable },
    });

    const internalRes = fail(new Error('secret db credential leaked'));
    expect(internalRes.status).toBe(500);
    const internalBody = await internalRes.json();
    expect(internalBody).toEqual({
      error: { code: 'INTERNAL_ERROR', message: VI_COPY.errors.internal },
    });
    expect(JSON.stringify(internalBody)).not.toContain('secret db credential');
  });

  it('enforces auth by default, resolves params, and parses JSON bodies', async () => {
    const authProvider = createPasscodeAuthProvider({
      passcode: TEST_PASSCODE,
      secret: TEST_SECRET,
    });
    const BodySchema = z.object({ note: z.string().min(2) });

    const routeHandler = withApiHandler<{ id: string }>(
      async ({ request, params, user }) => {
        const body = await parseJsonBody(request, BodySchema);
        return ok({ id: params.id, userId: user.id, note: body.note });
      },
      { authProvider },
    );

    // Missing cookie -> 401
    const unauthReq = new Request('http://localhost/api/items/s1-01', {
      method: 'POST',
      body: JSON.stringify({ note: 'hello' }),
    });
    const unauthRes = await routeHandler(unauthReq, { params: Promise.resolve({ id: 's1-01' }) });
    expect(unauthRes.status).toBe(401);
    expect(await unauthRes.json()).toEqual({
      error: { code: 'UNAUTHORIZED', message: VI_COPY.errors.unauthorized },
    });

    // Valid cookie + invalid JSON -> 400
    const token = authProvider.createSessionToken(APP_DEFAULTS.OWNER_USER_ID);
    const badJsonReq = new Request('http://localhost/api/items/s1-01', {
      method: 'POST',
      headers: { cookie: `${AUTH_CONFIG.SESSION_COOKIE_NAME}=${token}` },
      body: '{invalid-json',
    });
    const badJsonRes = await routeHandler(badJsonReq, { params: Promise.resolve({ id: 's1-01' }) });
    expect(badJsonRes.status).toBe(400);
    expect((await badJsonRes.json()).error.code).toBe('VALIDATION_ERROR');

    // Valid cookie + valid body -> 200
    const goodReq = new Request('http://localhost/api/items/s1-01', {
      method: 'POST',
      headers: { cookie: `${AUTH_CONFIG.SESSION_COOKIE_NAME}=${token}` },
      body: JSON.stringify({ note: 'ok' }),
    });
    const goodRes = await routeHandler(goodReq, { params: Promise.resolve({ id: 's1-01' }) });
    expect(goodRes.status).toBe(200);
    expect(await goodRes.json()).toEqual({
      data: { id: 's1-01', userId: APP_DEFAULTS.OWNER_USER_ID, note: 'ok' },
    });
  });
});

describe('Auth routes & Edge middleware', () => {
  const emptyCtx = { params: Promise.resolve({}) };

  it('handles unlock, logout, health, and Edge middleware verification', async () => {
    process.env.APP_PASSCODE = TEST_PASSCODE;
    process.env.AUTH_SECRET = TEST_SECRET;

    // Health endpoint is public
    const healthRes = await healthGet(new Request('http://localhost/api/health'), emptyCtx);
    expect(healthRes.status).toBe(200);
    expect(await healthRes.json()).toEqual({
      data: { status: 'ok', authEnabled: true },
    });

    // Wrong passcode -> 401
    const badUnlockRes = await unlockPost(
      new Request('http://localhost/api/auth/unlock', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ passcode: '000000' }),
      }),
      emptyCtx,
    );
    expect(badUnlockRes.status).toBe(401);
    expect(await badUnlockRes.json()).toEqual({
      error: { code: 'UNAUTHORIZED', message: VI_COPY.errors.invalidPasscode },
    });

    // Correct passcode -> 200 + session cookie
    const goodUnlockRes = await unlockPost(
      new Request('http://localhost/api/auth/unlock', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ passcode: TEST_PASSCODE }),
      }),
      emptyCtx,
    );
    expect(goodUnlockRes.status).toBe(200);
    expect(await goodUnlockRes.json()).toEqual({ data: { unlocked: true } });
    const setCookie = goodUnlockRes.headers.get('set-cookie') ?? '';
    expect(setCookie).toContain(`${AUTH_CONFIG.SESSION_COOKIE_NAME}=`);
    expect(setCookie.toLowerCase()).toContain('httponly');

    const tokenMatch = setCookie.match(new RegExp(`${AUTH_CONFIG.SESSION_COOKIE_NAME}=([^;]+)`));
    expect(tokenMatch).not.toBeNull();
    const sessionToken = decodeURIComponent(tokenMatch![1]);

    // Edge middleware blocks unauthenticated API with 401
    const blockedApi = await middleware(new NextRequest('http://localhost/api/lessons'));
    expect(blockedApi.status).toBe(401);
    expect(await blockedApi.json()).toEqual({
      error: { code: 'UNAUTHORIZED', message: VI_COPY.errors.unauthorized },
    });

    // Edge middleware redirects unauthenticated page to /unlock
    const blockedPage = await middleware(new NextRequest('http://localhost/roadmap'));
    expect(blockedPage.status).toBe(307);
    expect(blockedPage.headers.get('location')).toBe('http://localhost/unlock?next=%2Froadmap');

    // Edge middleware accepts token created by Node provider (HMAC cross-compat)
    const allowedReq = new NextRequest('http://localhost/api/lessons', {
      headers: { cookie: `${AUTH_CONFIG.SESSION_COOKIE_NAME}=${sessionToken}` },
    });
    const allowedRes = await middleware(allowedReq);
    expect(allowedRes.status).toBe(200);
    expect(allowedRes.headers.get('x-middleware-next')).toBe('1');

    // Edge middleware rejects tampered token
    const tamperedReq = new NextRequest('http://localhost/api/lessons', {
      headers: { cookie: `${AUTH_CONFIG.SESSION_COOKIE_NAME}=${sessionToken}x` },
    });
    const tamperedRes = await middleware(tamperedReq);
    expect(tamperedRes.status).toBe(401);

    // Logout clears cookie
    const logoutRes = await logoutPost(new Request('http://localhost/api/auth/logout', { method: 'POST' }), emptyCtx);
    expect(logoutRes.status).toBe(200);
    expect(await logoutRes.json()).toEqual({ data: { loggedOut: true } });
    const clearCookie = logoutRes.headers.get('set-cookie') ?? '';
    expect(clearCookie).toContain(`${AUTH_CONFIG.SESSION_COOKIE_NAME}=`);
    expect(clearCookie).toContain('Max-Age=0');
  });

  it('rejects default or short AUTH_SECRET in production when APP_PASSCODE is set', async () => {
    const { getEnv } = await import('@/config/env');
    const prevNodeEnv = process.env.NODE_ENV;
    Object.assign(process.env, { NODE_ENV: 'production' });
    process.env.APP_PASSCODE = TEST_PASSCODE;
    delete process.env.AUTH_SECRET;

    try {
      expect(() => getEnv()).toThrow();

      process.env.AUTH_SECRET = 'short-secret';
      expect(() => getEnv()).toThrow();

      process.env.AUTH_SECRET = 'local-dev-auth-secret-change-in-prod';
      expect(() => getEnv()).toThrow();

      process.env.AUTH_SECRET = 'prod-secret-with-at-least-32-secure-characters-9999';
      expect(getEnv().AUTH_SECRET).toBe('prod-secret-with-at-least-32-secure-characters-9999');
    } finally {
      Object.assign(process.env, { NODE_ENV: prevNodeEnv });
    }
  });
});
