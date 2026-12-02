import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AUTH_CONFIG, APP_DEFAULTS } from '@/config/constants';
import { getEnv } from '@/config/env';
import { createDb, ensureSchema, type AppDb } from '@/db';
import { parseConfiguredAccounts } from '@/providers/auth/accounts';
import { hashPassword, verifyPassword } from '@/providers/auth/password';
import { createAppServices, type AppServices } from '@/services';
import * as servicesModule from '@/services';
import { POST as loginPost } from '@/app/api/auth/login/route';

const emptyCtx = { params: Promise.resolve({}) };

describe('Multi-account login, scrypt hashing, seeding & 2-user data isolation', () => {
  let db: AppDb;
  let services: AppServices;

  beforeEach(async () => {
    db = createDb(':memory:');
    await ensureSchema(db);
    services = createAppServices(db);
    vi.spyOn(servicesModule, 'getAppServices').mockResolvedValue(services);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it('parses AUTH_ACCOUNTS=account_anh:matkhau_anh, account_em:matkhau_em including colons in passwords', () => {
    const accounts = parseConfiguredAccounts(
      'account_anh:matkhau_anh, account_em:pass:with:colon'
    );
    expect(accounts).toHaveLength(2);
    expect(accounts[0]).toEqual({
      id: 'account_anh',
      username: 'account_anh',
      password: 'matkhau_anh',
      displayName: 'account_anh',
      role: 'owner',
    });
    expect(accounts[1]).toEqual({
      id: 'account_em',
      username: 'account_em',
      password: 'pass:with:colon',
      displayName: 'account_em',
      role: 'learner',
    });
  });

  it('hashes and verifies passwords with unique salts via scrypt', () => {
    const hash1 = hashPassword('secret123');
    const hash2 = hashPassword('secret123');
    expect(hash1).toMatch(/^scrypt:[0-9a-f]+:[0-9a-f]+$/);
    expect(hash1).not.toBe(hash2);
    expect(verifyPassword('secret123', hash1)).toBe(true);
    expect(verifyPassword('wrongpass', hash1)).toBe(false);
    expect(verifyPassword('secret123', 'corrupted')).toBe(false);
  });

  it('seeds 2 configured accounts, logs each in with separate userId, and isolates all learning progress & flashcards', async () => {
    vi.stubEnv('AUTH_ACCOUNTS', 'account_anh:matkhau_anh, account_em:matkhau_em');
    vi.stubEnv('AUTH_SECRET', 'test-secret-with-at-least-32-characters-123456');

    const badRes = await loginPost(
      new Request('http://localhost/api/auth/login', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ username: 'account_anh', password: 'wrong' }),
      }),
      emptyCtx
    );
    expect(badRes.status).toBe(401);

    const anhRes = await loginPost(
      new Request('http://localhost/api/auth/login', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ username: 'account_anh', password: 'matkhau_anh' }),
      }),
      emptyCtx
    );
    expect(anhRes.status).toBe(200);
    const anhBody = await anhRes.json();
    expect(anhBody.data.user.id).toBe('account_anh');
    expect(anhRes.headers.get('set-cookie')).toContain(`${AUTH_CONFIG.SESSION_COOKIE_NAME}=`);

    const emRes = await loginPost(
      new Request('http://localhost/api/auth/login', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ username: 'account_em', password: 'matkhau_em' }),
      }),
      emptyCtx
    );
    expect(emRes.status).toBe(200);
    const emBody = await emRes.json();
    expect(emBody.data.user.id).toBe('account_em');

    // Account 1 completes s0-01 -> seeds flashcards ONLY for account_anh
    const nowMs = Date.UTC(2026, 11, 2, 14, 0, 0);
    const done = await services.lessonService.updateLessonProgress(
      'account_anh',
      's0-01',
      { status: 'completed', currentStep: 5, dateKey: '2026-12-02' },
      nowMs
    );
    expect(done.seededCardsCount).toBeGreaterThan(0);

    const anhSummary = await services.dashboardService.getDashboardSummary(
      'account_anh',
      APP_DEFAULTS.TRACK_ID,
      nowMs
    );
    const emSummary = await services.dashboardService.getDashboardSummary(
      'account_em',
      APP_DEFAULTS.TRACK_ID,
      nowMs
    );

    expect(anhSummary.completedLessonsCount).toBe(1);
    expect(anhSummary.recommendedLesson?.id).toBe('s0-02');
    expect(anhSummary.dueCardsCount).toBe(done.seededCardsCount);

    expect(emSummary.completedLessonsCount).toBe(0);
    expect(emSummary.recommendedLesson?.id).toBe('s0-01');
    expect(emSummary.dueCardsCount).toBe(0);
    expect(emSummary.totalCardsCount).toBe(0);
  });

  it('requires strong AUTH_SECRET in production when AUTH_ACCOUNTS is set', () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('AUTH_ACCOUNTS', 'account_anh:matkhau_anh, account_em:matkhau_em');
    vi.stubEnv('AUTH_SECRET', '');
    expect(() => getEnv()).toThrow();

    vi.stubEnv('AUTH_SECRET', 'prod-secret-with-more-than-thirty-two-chars-ok');
    expect(getEnv().AUTH_ACCOUNTS).toContain('account_anh');
  });
});
