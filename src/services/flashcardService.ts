import { APP_DEFAULTS } from '@/config/constants';
import { VI_COPY } from '@/copy/vi';
import { NotFoundError } from '@/domain/errors';
import { calculateNextReview, getLocalDateKey, type SrsRating } from '@/domain/srs';
import type {
  Flashcard,
  FlashcardFilter,
  FlashcardRepository,
  UpdateFlashcardRepoInput,
} from '@/repositories/flashcardRepository';
import type { StudyLogRepository } from '@/repositories/studyLogRepository';
import type { UserRepository } from '@/repositories/userRepository';

export interface FlashcardServiceDeps {
  userRepo: UserRepository;
  flashcardRepo: FlashcardRepository;
  studyLogRepo: StudyLogRepository;
}

export interface CreateFlashcardInput {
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
}

export interface CreateFlashcardResult {
  card: Flashcard;
  created: boolean;
}

export type UpdateFlashcardInput = UpdateFlashcardRepoInput;

export interface FlashcardService {
  listFlashcards(userId: string, filter?: FlashcardFilter, nowMs?: number): Promise<Flashcard[]>;
  createFlashcard(
    userId: string,
    input: CreateFlashcardInput,
    nowMs?: number
  ): Promise<CreateFlashcardResult>;
  updateFlashcard(userId: string, cardId: string, patch: UpdateFlashcardInput): Promise<Flashcard>;
  deleteFlashcard(userId: string, cardId: string): Promise<{ deleted: true; id: string }>;
  reviewFlashcard(
    userId: string,
    cardId: string,
    rating: SrsRating,
    nowMs?: number,
    clientDateKey?: string | null,
    tzOffsetMinutes?: number
  ): Promise<Flashcard>;
}

async function ensureUserIfOwner(userRepo: UserRepository, userId: string): Promise<void> {
  if (userId !== APP_DEFAULTS.OWNER_USER_ID) {
    return;
  }
  const existing = await userRepo.findById(userId);
  if (!existing) {
    await userRepo.ensureOwnerUser();
  }
}

export function createFlashcardService(deps: FlashcardServiceDeps): FlashcardService {
  return {
    async listFlashcards(
      userId: string,
      filter: FlashcardFilter = 'all',
      nowMs = Date.now()
    ): Promise<Flashcard[]> {
      return deps.flashcardRepo.listByFilter(userId, filter, nowMs);
    },

    async createFlashcard(
      userId: string,
      input: CreateFlashcardInput,
      nowMs = Date.now()
    ): Promise<CreateFlashcardResult> {
      await ensureUserIfOwner(deps.userRepo, userId);

      const existing = await deps.flashcardRepo.findByNormalizedFront(userId, input.frontEn);
      if (existing) {
        return { card: existing, created: false };
      }

      const card = await deps.flashcardRepo.create({
        userId,
        trackId: input.trackId,
        frontEn: input.frontEn,
        backVi: input.backVi,
        phonetic: input.phonetic,
        stressGuide: input.stressGuide,
        exampleEn: input.exampleEn,
        exampleVi: input.exampleVi,
        mnemonicVi: input.mnemonicVi,
        audioUrl: input.audioUrl,
        cefrLevel: input.cefrLevel,
        topic: input.topic,
        tags: input.tags,
        sourceLessonId: input.sourceLessonId,
        starred: input.starred,
        nextReviewAt: nowMs,
        createdAt: nowMs,
      });

      return { card, created: true };
    },

    async updateFlashcard(
      userId: string,
      cardId: string,
      patch: UpdateFlashcardInput
    ): Promise<Flashcard> {
      const updated = await deps.flashcardRepo.update(userId, cardId, patch);
      if (!updated) {
        throw new NotFoundError(VI_COPY.errors.notFound);
      }
      return updated;
    },

    async deleteFlashcard(userId: string, cardId: string): Promise<{ deleted: true; id: string }> {
      const deleted = await deps.flashcardRepo.delete(userId, cardId);
      if (!deleted) {
        throw new NotFoundError(VI_COPY.errors.notFound);
      }
      return { deleted: true, id: cardId };
    },

    async reviewFlashcard(
      userId: string,
      cardId: string,
      rating: SrsRating,
      nowMs = Date.now(),
      clientDateKey?: string | null,
      tzOffsetMinutes?: number
    ): Promise<Flashcard> {
      const card = await deps.flashcardRepo.findById(userId, cardId);
      if (!card) {
        throw new NotFoundError(VI_COPY.errors.notFound);
      }

      const next = calculateNextReview(
        {
          intervalDays: card.intervalDays,
          easeFactor: card.easeFactor,
          repetitions: card.repetitions,
        },
        rating,
        nowMs,
        tzOffsetMinutes
      );

      const updated = await deps.flashcardRepo.updateSrsState(userId, cardId, {
        intervalDays: next.intervalDays,
        easeFactor: next.easeFactor,
        repetitions: next.repetitions,
        nextReviewAt: next.nextReviewAt,
        lastReviewedAt: nowMs,
      });

      if (!updated) {
        throw new NotFoundError(VI_COPY.errors.notFound);
      }

      const dateKey = getLocalDateKey(nowMs, clientDateKey);
      await deps.studyLogRepo.incrementMetric(userId, dateKey, 'cardsReviewed', 1);

      return updated;
    },
  };
}
