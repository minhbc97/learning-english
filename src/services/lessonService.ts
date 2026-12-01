import { AI_CONFIG, APP_DEFAULTS } from '@/config/constants';
import type { AnyLesson } from '@/content/schema';
import { VI_COPY } from '@/copy/vi';
import type { LessonProgressRow, TutorMessageRow } from '@/db/schema';
import { NotFoundError } from '@/domain/errors';
import { getLocalDateKey } from '@/domain/srs';
import type { ContentRepository } from '@/repositories/contentRepository';
import type { FlashcardRepository } from '@/repositories/flashcardRepository';
import type {
  LessonProgressRepository,
  LessonProgressStatus,
} from '@/repositories/lessonProgressRepository';
import type { StudyLogRepository } from '@/repositories/studyLogRepository';
import type { TutorMessageRepository } from '@/repositories/tutorMessageRepository';
import type { UserRepository } from '@/repositories/userRepository';

export interface LessonServiceDeps {
  contentRepo: ContentRepository;
  userRepo: UserRepository;
  progressRepo: LessonProgressRepository;
  flashcardRepo: FlashcardRepository;
  studyLogRepo: StudyLogRepository;
  tutorMessageRepo: TutorMessageRepository;
}

export interface LessonWithProgress {
  lesson: AnyLesson;
  progress: LessonProgressRow | null;
  status: LessonProgressStatus;
  currentStep: number;
}

export interface LessonDetail {
  lesson: AnyLesson;
  progress: LessonProgressRow | null;
  tutorMessages: TutorMessageRow[];
}

export interface UpdateLessonProgressInput {
  trackId?: string;
  status: LessonProgressStatus;
  currentStep: number;
  miniCheckScore?: number | null;
  dateKey?: string | null;
}

export interface UpdateLessonProgressResult {
  progress: LessonProgressRow;
  seededCardsCount: number;
}

export interface LessonService {
  listLessonsWithProgress(
    userId: string,
    trackId?: string,
    stageId?: string
  ): Promise<LessonWithProgress[]>;
  getLessonDetail(userId: string, lessonId: string, trackId?: string): Promise<LessonDetail>;
  updateLessonProgress(
    userId: string,
    lessonId: string,
    input: UpdateLessonProgressInput,
    nowMs?: number
  ): Promise<UpdateLessonProgressResult>;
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

export function createLessonService(deps: LessonServiceDeps): LessonService {
  return {
    async listLessonsWithProgress(
      userId: string,
      trackId = APP_DEFAULTS.TRACK_ID,
      stageId?: string
    ): Promise<LessonWithProgress[]> {
      const lessons = deps.contentRepo.listLessons(trackId, stageId);
      const progressRows = await deps.progressRepo.findByUserAndTrack(userId, trackId);
      const progressByLessonId = new Map(progressRows.map((row) => [row.lessonId, row]));

      return lessons.map((lesson) => {
        const progress = progressByLessonId.get(lesson.id) ?? null;
        return {
          lesson,
          progress,
          status: progress?.status ?? 'not_started',
          currentStep: progress?.currentStep ?? 1,
        };
      });
    },

    async getLessonDetail(
      userId: string,
      lessonId: string,
      trackId = APP_DEFAULTS.TRACK_ID
    ): Promise<LessonDetail> {
      const lesson = deps.contentRepo.getLessonById(lessonId, trackId);
      if (!lesson) {
        throw new NotFoundError(VI_COPY.errors.notFound);
      }

      const [progress, tutorMessages] = await Promise.all([
        deps.progressRepo.findByLesson(userId, trackId, lessonId),
        deps.tutorMessageRepo.listRecent(userId, lessonId, AI_CONFIG.MAX_TUTOR_HISTORY_TO_CLIENT),
      ]);

      return {
        lesson,
        progress,
        tutorMessages,
      };
    },

    async updateLessonProgress(
      userId: string,
      lessonId: string,
      input: UpdateLessonProgressInput,
      nowMs = Date.now()
    ): Promise<UpdateLessonProgressResult> {
      const trackId = input.trackId ?? APP_DEFAULTS.TRACK_ID;
      const lesson = deps.contentRepo.getLessonById(lessonId, trackId);
      if (!lesson) {
        throw new NotFoundError(VI_COPY.errors.notFound);
      }

      await ensureUserIfOwner(deps.userRepo, userId);

      const existing = await deps.progressRepo.findByLesson(userId, trackId, lessonId);
      const maxSteps =
        lesson.kind === 'mini_check'
          ? AI_CONFIG.MINI_CHECK_TOTAL_STEPS
          : AI_CONFIG.LESSON_TOTAL_STEPS;
      const clampedStep = Math.min(Math.max(1, Math.trunc(input.currentStep)), maxSteps);

      const nextStatus =
        existing?.status === 'completed' ? 'completed' : input.status;
      const completedAt =
        nextStatus === 'completed'
          ? (existing?.completedAt ?? nowMs)
          : (existing?.completedAt ?? null);
      const miniCheckScore =
        input.miniCheckScore !== undefined
          ? input.miniCheckScore
          : (existing?.miniCheckScore ?? null);

      const progress = await deps.progressRepo.upsert({
        userId,
        trackId,
        lessonId,
        status: nextStatus,
        currentStep: clampedStep,
        miniCheckScore,
        updatedAt: nowMs,
        completedAt,
      });

      let seededCardsCount = 0;

      if (input.status === 'completed') {
        if (lesson.kind === 'lesson') {
          for (const vocab of lesson.vocab) {
            const existingCard = await deps.flashcardRepo.findByNormalizedFront(
              userId,
              vocab.frontEn
            );
            if (!existingCard) {
              await deps.flashcardRepo.create({
                userId,
                trackId,
                frontEn: vocab.frontEn,
                backVi: vocab.backVi,
                phonetic: vocab.phonetic,
                stressGuide: vocab.stressGuide,
                exampleEn: vocab.exampleEn,
                exampleVi: vocab.exampleVi,
                audioUrl: vocab.audioUrl ?? null,
                cefrLevel: vocab.cefrLevel,
                topic: vocab.topic,
                tags: vocab.tags,
                sourceLessonId: lesson.id,
                nextReviewAt: nowMs,
                createdAt: nowMs,
              });
              seededCardsCount += 1;
            }
          }
        }

        const dateKey = getLocalDateKey(nowMs, input.dateKey);
        await deps.studyLogRepo.incrementMetric(userId, dateKey, 'lessonsDone', 1);
      }

      return {
        progress,
        seededCardsCount,
      };
    },
  };
}
