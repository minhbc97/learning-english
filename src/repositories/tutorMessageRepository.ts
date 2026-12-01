import { randomUUID } from 'node:crypto';
import { and, desc, eq } from 'drizzle-orm';
import type { AppDb } from '@/db';
import { tutorMessages, type TutorMessageRow } from '@/db/schema';

export type TutorMessageRole = TutorMessageRow['role'];

export interface CreateTutorMessageInput {
  userId: string;
  lessonId: string;
  role: TutorMessageRole;
  content: string;
  createdAt?: number;
}

export interface TutorMessageRepository {
  listRecent(userId: string, lessonId: string, limit: number): Promise<TutorMessageRow[]>;
  appendMessages(inputs: CreateTutorMessageInput[]): Promise<TutorMessageRow[]>;
}

export function createTutorMessageRepository(db: AppDb): TutorMessageRepository {
  return {
    async listRecent(userId: string, lessonId: string, limit: number): Promise<TutorMessageRow[]> {
      if (limit <= 0) {
        return [];
      }

      const rows = await db
        .select()
        .from(tutorMessages)
        .where(and(eq(tutorMessages.userId, userId), eq(tutorMessages.lessonId, lessonId)))
        .orderBy(desc(tutorMessages.createdAt), desc(tutorMessages.id))
        .limit(limit);

      return rows.reverse();
    },

    async appendMessages(inputs: CreateTutorMessageInput[]): Promise<TutorMessageRow[]> {
      if (inputs.length === 0) {
        return [];
      }

      const baseTime = Date.now();
      const rows: TutorMessageRow[] = inputs.map((input, index) => ({
        id: randomUUID(),
        userId: input.userId,
        lessonId: input.lessonId,
        role: input.role,
        content: input.content,
        createdAt: input.createdAt ?? baseTime + index,
      }));

      await db.insert(tutorMessages).values(rows);
      return rows;
    },
  };
}
