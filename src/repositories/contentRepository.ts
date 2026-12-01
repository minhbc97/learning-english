import { APP_DEFAULTS } from '@/config/constants';
import { TOEIC_TRACK, VOCAB_TOPICS_600 } from '@/content/roadmap';
import type {
  AnyLesson,
  StageOutline,
  TrackDefinition,
  VocabTopicOutline,
} from '@/content/schema';
import { STAGE_1_LESSONS } from '@/content/stage-1';

export interface ContentRepository {
  getTrack(trackId?: string): TrackDefinition | undefined;
  listStages(trackId?: string): StageOutline[];
  listLessons(trackId?: string, stageId?: string): AnyLesson[];
  getLessonById(lessonId: string, trackId?: string): AnyLesson | undefined;
  listVocabTopics(stageId?: string): VocabTopicOutline[];
}

const TRACKS: Record<string, TrackDefinition> = {
  [TOEIC_TRACK.id]: TOEIC_TRACK,
};

const ALL_LESSONS: AnyLesson[] = [...STAGE_1_LESSONS];

export const contentRepository: ContentRepository = {
  getTrack(trackId = APP_DEFAULTS.TRACK_ID) {
    return TRACKS[trackId];
  },

  listStages(trackId = APP_DEFAULTS.TRACK_ID) {
    return TRACKS[trackId]?.stages ?? [];
  },

  listLessons(trackId = APP_DEFAULTS.TRACK_ID, stageId?: string) {
    return ALL_LESSONS.filter(
      (lesson) =>
        lesson.trackId === trackId && (stageId ? lesson.stageId === stageId : true)
    ).sort((a, b) => a.order - b.order);
  },

  getLessonById(lessonId: string, trackId = APP_DEFAULTS.TRACK_ID) {
    return ALL_LESSONS.find(
      (lesson) => lesson.trackId === trackId && lesson.id === lessonId
    );
  },

  listVocabTopics(stageId?: string) {
    if (!stageId) {
      return [...VOCAB_TOPICS_600];
    }
    return VOCAB_TOPICS_600.filter((topic) => topic.stageId === stageId);
  },
};
