import { eq } from 'drizzle-orm';
import type { AppDb } from '@/db';
import { users, type UserRow } from '@/db/schema';
import { APP_DEFAULTS } from '@/config/constants';

export interface UserRepository {
  ensureOwnerUser(): Promise<UserRow>;
  findById(userId: string): Promise<UserRow | null>;
}

export function createUserRepository(db: AppDb): UserRepository {
  return {
    async ensureOwnerUser() {
      const existing = await db
        .select()
        .from(users)
        .where(eq(users.id, APP_DEFAULTS.OWNER_USER_ID))
        .limit(1);

      if (existing[0]) {
        return existing[0];
      }

      const owner: typeof users.$inferInsert = {
        id: APP_DEFAULTS.OWNER_USER_ID,
        displayName: APP_DEFAULTS.OWNER_DISPLAY_NAME,
        role: 'owner',
        currentTrackId: APP_DEFAULTS.TRACK_ID,
        dailyGoalMinutes: APP_DEFAULTS.DAILY_GOAL_MINUTES,
        createdAt: Date.now(),
      };

      await db.insert(users).values(owner).onConflictDoNothing();

      const rows = await db
        .select()
        .from(users)
        .where(eq(users.id, APP_DEFAULTS.OWNER_USER_ID))
        .limit(1);

      return rows[0];
    },

    async findById(userId: string) {
      const rows = await db.select().from(users).where(eq(users.id, userId)).limit(1);
      return rows[0] ?? null;
    },
  };
}
