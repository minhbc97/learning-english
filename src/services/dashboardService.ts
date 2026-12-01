import { APP_DEFAULTS } from '@/config/constants';
import type { AnyLesson, StageOutline } from '@/content/schema';
import type { ContentRepository } from '@/repositories/contentRepository';
import type { FlashcardRepository } from '@/repositories/flashcardRepository';
import type {
  LessonProgressRepository,
  LessonProgressStatus,
} from '@/repositories/lessonProgressRepository';
import type { StudyLogRepository } from '@/repositories/studyLogRepository';

export interface DashboardServiceDeps {
  contentRepo: ContentRepository;
  progressRepo: LessonProgressRepository;
  flashcardRepo: FlashcardRepository;
  studyLogRepo: StudyLogRepository;
}

export interface DashboardSummary {
  trackId: string;
  activeStage: StageOutline | null;
  recommendedLesson: AnyLesson | null;
  recommendedStatus: LessonProgressStatus;
  completedLessonsCount: number;
  totalStageLessons: number;
  dueCardsCount: number;
  totalCardsCount: number;
  studyDaysCount: number;
}

export interface DashboardService {
  getDashboardSummary(
    userId: string,
    trackId?: string,
    nowMs?: number
  ): Promise<DashboardSummary>;
}

export function createDashboardService(deps: DashboardServiceDeps): DashboardService {
  return {
    async getDashboardSummary(
      userId: string,
      trackId = APP_DEFAULTS.TRACK_ID,
      nowMs = Date.now()
    ): Promise<DashboardSummary> {
      const stages = deps.contentRepo.listStages(trackId);
      const [progressRows, dueCardsCount, totalCardsCount, studyDaysCount] = await Promise.all([
        deps.progressRepo.findByUserAndTrack(userId, trackId),
        deps.flashcardRepo.countDue(userId, nowMs),
        deps.flashcardRepo.countAll(userId),
        deps.studyLogRepo.countStudyDays(userId),
      ]);

      const statusByLessonId = new Map<string, LessonProgressStatus>(
        progressRows.map((row) => [row.lessonId, row.status])
      );

      const readyStages = stages.filter((stage) => stage.status === 'ready');
      let activeStage: StageOutline | null = null;
      let stageLessons: AnyLesson[] = [];

      if (readyStages.length > 0) {
        for (const stage of readyStages) {
          const lessons = deps.contentRepo.listLessons(trackId, stage.id);
          const hasUnfinished = lessons.some(
            (lesson) => statusByLessonId.get(lesson.id) !== 'completed'
          );
          if (hasUnfinished) {
            activeStage = stage;
            stageLessons = lessons;
            break;
          }
        }

        if (!activeStage) {
          activeStage = readyStages[readyStages.length - 1];
          stageLessons = deps.contentRepo.listLessons(trackId, activeStage.id);
        }
      } else if (stages[0]) {
        activeStage = stages[0];
        stageLessons = deps.contentRepo.listLessons(trackId, activeStage.id);
      }

      const totalStageLessons = stageLessons.length;
      const completedLessonsCount = stageLessons.filter(
        (lesson) => statusByLessonId.get(lesson.id) === 'completed'
      ).length;

      const inProgressLesson = stageLessons.find(
        (lesson) => statusByLessonId.get(lesson.id) === 'in_progress'
      );
      const nextNotStartedLesson = stageLessons.find((lesson) => {
        const status = statusByLessonId.get(lesson.id);
        return !status || status === 'not_started';
      });

      let recommendedLesson: AnyLesson | null = null;
      let recommendedStatus: LessonProgressStatus = 'not_started';

      if (inProgressLesson) {
        recommendedLesson = inProgressLesson;
        recommendedStatus = 'in_progress';
      } else if (nextNotStartedLesson) {
        recommendedLesson = nextNotStartedLesson;
        recommendedStatus = 'not_started';
      } else if (stageLessons.length > 0) {
        recommendedLesson = stageLessons[stageLessons.length - 1];
        recommendedStatus = 'completed';
      }

      return {
        trackId,
        activeStage,
        recommendedLesson,
        recommendedStatus,
        completedLessonsCount,
        totalStageLessons,
        dueCardsCount,
        totalCardsCount,
        studyDaysCount,
      };
    },
  };
}
