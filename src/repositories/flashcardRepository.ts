import { randomUUID } from 'node:crypto';
import { and, asc, count, desc, eq, isNotNull, isNull, lte, sql } from 'drizzle-orm';
import { APP_DEFAULTS, SRS_CONFIG } from '@/config/constants';
import type { AppDb } from '@/db';
import { flashcards, type FlashcardRow } from '@/db/schema';

export type FlashcardFilter = 'due' | 'all' | 'starred' | 'lesson' | 'custom';

export interface Flashcard {
  id: string;
  userId: string;
  trackId: string | null;
  frontEn: string;
  backVi: string;
  phonetic: string;
  stressGuide: string | null;
  exampleEn: string;
  exampleVi: string;
  mnemonicVi: string | null;
  audioUrl: string | null;
  cefrLevel: string;
  topic: string | null;
  tags: string[];
  sourceLessonId: string | null;
  starred: boolean;
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
  nextReviewAt: number;
  lastReviewedAt: number | null;
  createdAt: number;
}

export interface CreateFlashcardRepoInput {
  userId: string;
  trackId?: string | null;
  frontEn: string;
  backVi: string;
  phonetic?: string;
  stressGuide?: string | null;
  exampleEn?: string;
  exampleVi?: string;
  mnemonicVi?: string | null;
  audioUrl?: string | null;
  cefrLevel?: string;
  topic?: string | null;
  tags?: string[];
  sourceLessonId?: string | null;
  starred?: boolean;
  nextReviewAt: number;
  createdAt: number;
}

export interface UpdateFlashcardRepoInput {
  frontEn?: string;
  backVi?: string;
  phonetic?: string;
  stressGuide?: string | null;
  exampleEn?: string;
  exampleVi?: string;
  mnemonicVi?: string | null;
  audioUrl?: string | null;
  cefrLevel?: string;
  topic?: string | null;
  tags?: string[];
  starred?: boolean;
}

export interface UpdateFlashcardSrsInput {
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
  nextReviewAt: number;
  lastReviewedAt: number;
}

export interface FlashcardRepository {
  findById(userId: string, cardId: string): Promise<Flashcard | null>;
  findByNormalizedFront(userId: string, frontEn: string): Promise<Flashcard | null>;
  listByFilter(userId: string, filter: FlashcardFilter, nowMs: number): Promise<Flashcard[]>;
  countDue(userId: string, nowMs: number): Promise<number>;
  countAll(userId: string): Promise<number>;
  create(input: CreateFlashcardRepoInput): Promise<Flashcard>;
  update(
    userId: string,
    cardId: string,
    patch: UpdateFlashcardRepoInput
  ): Promise<Flashcard | null>;
  updateSrsState(
    userId: string,
    cardId: string,
    srs: UpdateFlashcardSrsInput
  ): Promise<Flashcard | null>;
  delete(userId: string, cardId: string): Promise<boolean>;
}

function parseTags(raw: string): string[] {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === 'string');
    }
    return [];
  } catch {
    return [];
  }
}

function rowToFlashcard(row: FlashcardRow): Flashcard {
  return {
    id: row.id,
    userId: row.userId,
    trackId: row.trackId,
    frontEn: row.frontEn,
    backVi: row.backVi,
    phonetic: row.phonetic,
    stressGuide: row.stressGuide,
    exampleEn: row.exampleEn,
    exampleVi: row.exampleVi,
    mnemonicVi: row.mnemonicVi,
    audioUrl: row.audioUrl,
    cefrLevel: row.cefrLevel,
    topic: row.topic,
    tags: parseTags(row.tags),
    sourceLessonId: row.sourceLessonId,
    starred: row.starred === 1,
    intervalDays: row.intervalDays,
    easeFactor: row.easeFactor,
    repetitions: row.repetitions,
    nextReviewAt: row.nextReviewAt,
    lastReviewedAt: row.lastReviewedAt,
    createdAt: row.createdAt,
  };
}

export function createFlashcardRepository(db: AppDb): FlashcardRepository {
  async function findById(userId: string, cardId: string): Promise<Flashcard | null> {
    const rows = await db
      .select()
      .from(flashcards)
      .where(and(eq(flashcards.userId, userId), eq(flashcards.id, cardId)))
      .limit(1);

    return rows[0] ? rowToFlashcard(rows[0]) : null;
  }

  return {
    findById,

    async findByNormalizedFront(userId: string, frontEn: string): Promise<Flashcard | null> {
      const normalized = frontEn.trim().toLowerCase();
      const rows = await db
        .select()
        .from(flashcards)
        .where(
          and(
            eq(flashcards.userId, userId),
            sql`lower(trim(${flashcards.frontEn})) = ${normalized}`
          )
        )
        .limit(1);

      return rows[0] ? rowToFlashcard(rows[0]) : null;
    },

    async listByFilter(
      userId: string,
      filter: FlashcardFilter,
      nowMs: number
    ): Promise<Flashcard[]> {
      if (filter === 'due') {
        const rows = await db
          .select()
          .from(flashcards)
          .where(and(eq(flashcards.userId, userId), lte(flashcards.nextReviewAt, nowMs)))
          .orderBy(asc(flashcards.nextReviewAt), asc(flashcards.createdAt));
        return rows.map(rowToFlashcard);
      }

      const condition =
        filter === 'starred'
          ? and(eq(flashcards.userId, userId), eq(flashcards.starred, 1))
          : filter === 'lesson'
            ? and(eq(flashcards.userId, userId), isNotNull(flashcards.sourceLessonId))
            : filter === 'custom'
              ? and(eq(flashcards.userId, userId), isNull(flashcards.sourceLessonId))
              : eq(flashcards.userId, userId);

      const rows = await db
        .select()
        .from(flashcards)
        .where(condition)
        .orderBy(desc(flashcards.createdAt), asc(flashcards.frontEn));

      return rows.map(rowToFlashcard);
    },

    async countDue(userId: string, nowMs: number): Promise<number> {
      const rows = await db
        .select({ total: count() })
        .from(flashcards)
        .where(and(eq(flashcards.userId, userId), lte(flashcards.nextReviewAt, nowMs)));

      return rows[0]?.total ?? 0;
    },

    async countAll(userId: string): Promise<number> {
      const rows = await db
        .select({ total: count() })
        .from(flashcards)
        .where(eq(flashcards.userId, userId));

      return rows[0]?.total ?? 0;
    },

    async create(input: CreateFlashcardRepoInput): Promise<Flashcard> {
      const row: FlashcardRow = {
        id: randomUUID(),
        userId: input.userId,
        trackId: input.trackId === undefined ? APP_DEFAULTS.TRACK_ID : input.trackId,
        frontEn: input.frontEn.trim(),
        backVi: input.backVi.trim(),
        phonetic: input.phonetic ?? '',
        stressGuide: input.stressGuide ?? null,
        exampleEn: input.exampleEn ?? '',
        exampleVi: input.exampleVi ?? '',
        mnemonicVi: input.mnemonicVi ?? null,
        audioUrl: input.audioUrl ?? null,
        cefrLevel: input.cefrLevel ?? APP_DEFAULTS.DEFAULT_CEFR_LEVEL,
        topic: input.topic ?? null,
        tags: JSON.stringify(input.tags ?? []),
        sourceLessonId: input.sourceLessonId ?? null,
        starred: input.starred ? 1 : 0,
        intervalDays: 0,
        easeFactor: SRS_CONFIG.INITIAL_EASE_FACTOR,
        repetitions: 0,
        nextReviewAt: input.nextReviewAt,
        lastReviewedAt: null,
        createdAt: input.createdAt,
      };

      await db.insert(flashcards).values(row);
      return rowToFlashcard(row);
    },

    async update(
      userId: string,
      cardId: string,
      patch: UpdateFlashcardRepoInput
    ): Promise<Flashcard | null> {
      const existing = await findById(userId, cardId);
      if (!existing) {
        return null;
      }

      const updateValues: Partial<typeof flashcards.$inferInsert> = {};
      if (patch.frontEn !== undefined) updateValues.frontEn = patch.frontEn.trim();
      if (patch.backVi !== undefined) updateValues.backVi = patch.backVi.trim();
      if (patch.phonetic !== undefined) updateValues.phonetic = patch.phonetic;
      if (patch.stressGuide !== undefined) updateValues.stressGuide = patch.stressGuide;
      if (patch.exampleEn !== undefined) updateValues.exampleEn = patch.exampleEn;
      if (patch.exampleVi !== undefined) updateValues.exampleVi = patch.exampleVi;
      if (patch.mnemonicVi !== undefined) updateValues.mnemonicVi = patch.mnemonicVi;
      if (patch.audioUrl !== undefined) updateValues.audioUrl = patch.audioUrl;
      if (patch.cefrLevel !== undefined) updateValues.cefrLevel = patch.cefrLevel;
      if (patch.topic !== undefined) updateValues.topic = patch.topic;
      if (patch.tags !== undefined) updateValues.tags = JSON.stringify(patch.tags);
      if (patch.starred !== undefined) updateValues.starred = patch.starred ? 1 : 0;

      if (Object.keys(updateValues).length > 0) {
        await db
          .update(flashcards)
          .set(updateValues)
          .where(and(eq(flashcards.userId, userId), eq(flashcards.id, cardId)));
      }

      return findById(userId, cardId);
    },

    async updateSrsState(
      userId: string,
      cardId: string,
      srs: UpdateFlashcardSrsInput
    ): Promise<Flashcard | null> {
      const existing = await findById(userId, cardId);
      if (!existing) {
        return null;
      }

      await db
        .update(flashcards)
        .set({
          intervalDays: srs.intervalDays,
          easeFactor: srs.easeFactor,
          repetitions: srs.repetitions,
          nextReviewAt: srs.nextReviewAt,
          lastReviewedAt: srs.lastReviewedAt,
        })
        .where(and(eq(flashcards.userId, userId), eq(flashcards.id, cardId)));

      return findById(userId, cardId);
    },

    async delete(userId: string, cardId: string): Promise<boolean> {
      const existing = await findById(userId, cardId);
      if (!existing) {
        return false;
      }

      await db
        .delete(flashcards)
        .where(and(eq(flashcards.userId, userId), eq(flashcards.id, cardId)));

      return true;
    },
  };
}
