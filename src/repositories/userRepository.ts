import { eq } from 'drizzle-orm';
import type { AppDb } from '@/db';
import { users, type UserRow } from '@/db/schema';
import { APP_DEFAULTS } from '@/config/constants';
import type { ConfiguredAccount } from '@/providers/auth/accounts';
import { hashPassword, verifyPassword } from '@/providers/auth/password';

export interface UserRepository {
  ensureOwnerUser(): Promise<UserRow>;
  findById(userId: string): Promise<UserRow | null>;
  findByUsername(username: string): Promise<UserRow | null>;
  syncConfiguredAccounts(accounts: ConfiguredAccount[]): Promise<UserRow[]>;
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

    async findByUsername(username: string) {
      const normalized = username.trim().toLowerCase();
      if (!normalized) return null;
      const rows = await db
        .select()
        .from(users)
        .where(eq(users.username, normalized))
        .limit(1);
      return rows[0] ?? null;
    },

    async syncConfiguredAccounts(accounts: ConfiguredAccount[]) {
      const synced: UserRow[] = [];
      for (const acc of accounts) {
        const existing = await db
          .select()
          .from(users)
          .where(eq(users.id, acc.id))
          .limit(1);

        if (existing[0]) {
          const passwordMatches = verifyPassword(acc.password, existing[0].passwordHash);
          if (
            !passwordMatches ||
            existing[0].username !== acc.username ||
            existing[0].displayName !== acc.displayName ||
            existing[0].role !== acc.role
          ) {
            const nextHash = passwordMatches
              ? existing[0].passwordHash
              : hashPassword(acc.password);
            await db
              .update(users)
              .set({
                username: acc.username,
                passwordHash: nextHash,
                displayName: acc.displayName,
                role: acc.role,
              })
              .where(eq(users.id, acc.id));
            const updated = await db
              .select()
              .from(users)
              .where(eq(users.id, acc.id))
              .limit(1);
            if (updated[0]) synced.push(updated[0]);
          } else {
            synced.push(existing[0]);
          }
          continue;
        }

        const inserted: typeof users.$inferInsert = {
          id: acc.id,
          username: acc.username,
          passwordHash: hashPassword(acc.password),
          displayName: acc.displayName,
          role: acc.role,
          currentTrackId: APP_DEFAULTS.TRACK_ID,
          dailyGoalMinutes: APP_DEFAULTS.DAILY_GOAL_MINUTES,
          createdAt: Date.now(),
        };

        await db.insert(users).values(inserted).onConflictDoNothing();
        const rows = await db.select().from(users).where(eq(users.id, acc.id)).limit(1);
        if (rows[0]) synced.push(rows[0]);
      }

      return synced;
    },
  };
}
