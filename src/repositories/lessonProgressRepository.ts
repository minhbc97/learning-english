import { randomUUID } from 'node:crypto';
import { and, eq } from 'drizzle-orm';
import type { AppDb } from '@/db';
import { lessonProgress, type LessonProgressRow } from '@/db/schema';

export type LessonProgressStatus = LessonProgressRow['status'];

export interface UpsertLessonProgressInput {
  userId: string;
  trackId: string;
  lessonId: string;
  status: LessonProgressStatus;
  currentStep: number;
  miniCheckScore?: number | null;
  updatedAt: number;
  completedAt?: number | null;
}

export interface LessonProgressRepository {
  findByUserAndTrack(userId: string, trackId: string): Promise<LessonProgressRow[]>;
  findByLesson(
    userId: string,
    trackId: string,
    lessonId: string
  ): Promise<LessonProgressRow | null>;
  upsert(input: UpsertLessonProgressInput): Promise<LessonProgressRow>;
}

export function createLessonProgressRepository(db: AppDb): LessonProgressRepository {
  return {
    async findByUserAndTrack(userId: string, trackId: string): Promise<LessonProgressRow[]> {
      return db
        .select()
        .from(lessonProgress)
        .where(and(eq(lessonProgress.userId, userId), eq(lessonProgress.trackId, trackId)));
    },

    async findByLesson(
      userId: string,
      trackId: string,
      lessonId: string
    ): Promise<LessonProgressRow | null> {
      const rows = await db
        .select()
        .from(lessonProgress)
        .where(
          and(
            eq(lessonProgress.userId, userId),
            eq(lessonProgress.trackId, trackId),
            eq(lessonProgress.lessonId, lessonId)
          )
        )
        .limit(1);

      return rows[0] ?? null;
    },

    async upsert(input: UpsertLessonProgressInput): Promise<LessonProgressRow> {
      const id = randomUUID();
      await db
        .insert(lessonProgress)
        .values({
          id,
          userId: input.userId,
          trackId: input.trackId,
          lessonId: input.lessonId,
          status: input.status,
          currentStep: input.currentStep,
          miniCheckScore: input.miniCheckScore ?? null,
          updatedAt: input.updatedAt,
          completedAt: input.completedAt ?? null,
        })
        .onConflictDoUpdate({
          target: [lessonProgress.userId, lessonProgress.trackId, lessonProgress.lessonId],
          set: {
            status: input.status,
            currentStep: input.currentStep,
            miniCheckScore: input.miniCheckScore ?? null,
            updatedAt: input.updatedAt,
            completedAt: input.completedAt ?? null,
          },
        });

      const rows = await db
        .select()
        .from(lessonProgress)
        .where(
          and(
            eq(lessonProgress.userId, input.userId),
            eq(lessonProgress.trackId, input.trackId),
            eq(lessonProgress.lessonId, input.lessonId)
          )
        )
        .limit(1);

      return rows[0];
    },
  };
}
