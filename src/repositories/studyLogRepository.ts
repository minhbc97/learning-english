import { randomUUID } from 'node:crypto';
import { and, count, desc, eq, sql } from 'drizzle-orm';
import type { AppDb } from '@/db';
import { studyLogs, type StudyLogRow } from '@/db/schema';

export type StudyLogMetric =
  | 'lessonsDone'
  | 'cardsReviewed'
  | 'speakingAttempts'
  | 'writingAttempts';

export interface StudyLogRepository {
  incrementMetric(
    userId: string,
    dateKey: string,
    metric: StudyLogMetric,
    amount?: number
  ): Promise<StudyLogRow>;
  findByUserAndDate(userId: string, dateKey: string): Promise<StudyLogRow | null>;
  countStudyDays(userId: string): Promise<number>;
  listByUser(userId: string): Promise<StudyLogRow[]>;
}

export function createStudyLogRepository(db: AppDb): StudyLogRepository {
  return {
    async incrementMetric(
      userId: string,
      dateKey: string,
      metric: StudyLogMetric,
      amount = 1
    ): Promise<StudyLogRow> {
      const initialValues: typeof studyLogs.$inferInsert = {
        id: randomUUID(),
        userId,
        dateKey,
        lessonsDone: metric === 'lessonsDone' ? amount : 0,
        cardsReviewed: metric === 'cardsReviewed' ? amount : 0,
        speakingAttempts: metric === 'speakingAttempts' ? amount : 0,
        writingAttempts: metric === 'writingAttempts' ? amount : 0,
      };

      const conflictSet =
        metric === 'lessonsDone'
          ? { lessonsDone: sql`${studyLogs.lessonsDone} + ${amount}` }
          : metric === 'cardsReviewed'
            ? { cardsReviewed: sql`${studyLogs.cardsReviewed} + ${amount}` }
            : metric === 'speakingAttempts'
              ? { speakingAttempts: sql`${studyLogs.speakingAttempts} + ${amount}` }
              : { writingAttempts: sql`${studyLogs.writingAttempts} + ${amount}` };

      await db
        .insert(studyLogs)
        .values(initialValues)
        .onConflictDoUpdate({
          target: [studyLogs.userId, studyLogs.dateKey],
          set: conflictSet,
        });

      const rows = await db
        .select()
        .from(studyLogs)
        .where(and(eq(studyLogs.userId, userId), eq(studyLogs.dateKey, dateKey)))
        .limit(1);

      return rows[0];
    },

    async findByUserAndDate(userId: string, dateKey: string): Promise<StudyLogRow | null> {
      const rows = await db
        .select()
        .from(studyLogs)
        .where(and(eq(studyLogs.userId, userId), eq(studyLogs.dateKey, dateKey)))
        .limit(1);

      return rows[0] ?? null;
    },

    async countStudyDays(userId: string): Promise<number> {
      const rows = await db
        .select({ total: count() })
        .from(studyLogs)
        .where(
          and(
            eq(studyLogs.userId, userId),
            sql`(${studyLogs.lessonsDone} + ${studyLogs.cardsReviewed} + ${studyLogs.speakingAttempts} + ${studyLogs.writingAttempts}) > 0`
          )
        );

      return rows[0]?.total ?? 0;
    },

    async listByUser(userId: string): Promise<StudyLogRow[]> {
      return db
        .select()
        .from(studyLogs)
        .where(eq(studyLogs.userId, userId))
        .orderBy(desc(studyLogs.dateKey));
    },
  };
}
