import { describe, it, expect } from 'vitest';
import { createDb, ensureSchema } from '@/db';
import { lessonProgress, aiUsageLogs } from '@/db/schema';
import { createUserRepository } from '@/repositories/userRepository';
import { APP_DEFAULTS } from '@/config/constants';
import { eq } from 'drizzle-orm';

describe('database schema, config constants & user repository', () => {
  it('creates all 6 tables, seeds owner idempotently, and enforces unique lesson progress', async () => {
    const db = createDb(':memory:');
    await ensureSchema(db);
    const userRepo = createUserRepository(db);

    const owner1 = await userRepo.ensureOwnerUser();
    const owner2 = await userRepo.ensureOwnerUser();
    expect(owner1.id).toBe(APP_DEFAULTS.OWNER_USER_ID);
    expect(owner1.currentTrackId).toBe(APP_DEFAULTS.TRACK_ID);
    expect(owner2.id).toBe(owner1.id);

    await db.insert(lessonProgress).values({
      id: 'lp-1',
      userId: owner1.id,
      trackId: APP_DEFAULTS.TRACK_ID,
      lessonId: 's1-01',
      status: 'in_progress',
      currentStep: 2,
      updatedAt: Date.now(),
    });

    await expect(
      db.insert(lessonProgress).values({
        id: 'lp-2',
        userId: owner1.id,
        trackId: APP_DEFAULTS.TRACK_ID,
        lessonId: 's1-01',
        status: 'completed',
        currentStep: 5,
        updatedAt: Date.now(),
      })
    ).rejects.toThrow();

    await db.insert(aiUsageLogs).values({
      id: 'ai-1',
      userId: owner1.id,
      feature: 'tutor',
      model: 'gemini-2.5-flash',
      promptTokens: 120,
      outputTokens: 80,
      status: 'ok',
      createdAt: Date.now(),
    });

    const rows = await db.select().from(aiUsageLogs).where(eq(aiUsageLogs.userId, owner1.id));
    expect(rows).toHaveLength(1);
  });
});
