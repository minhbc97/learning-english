import { APP_DEFAULTS } from '@/config/constants';
import { IPA_SOUNDS } from '@/content/ipa-chart';
import { TOEIC_TRACK, VOCAB_TOPICS_600 } from '@/content/roadmap';
import type {
  AnyLesson,
  IpaSound,
  StageOutline,
  TrackDefinition,
  VocabTopicOutline,
} from '@/content/schema';
import { STAGE_0_LESSONS } from '@/content/stage-0';
import { STAGE_1_LESSONS } from '@/content/stage-1';

export interface ContentRepository {
  getTrack(trackId?: string): TrackDefinition | undefined;
  listStages(trackId?: string): StageOutline[];
  listLessons(trackId?: string, stageId?: string): AnyLesson[];
  getLessonById(lessonId: string, trackId?: string): AnyLesson | undefined;
  listVocabTopics(stageId?: string): VocabTopicOutline[];
  listIpaSounds(): IpaSound[];
  getIpaSoundsBySymbols(symbols: string[]): IpaSound[];
}

const TRACKS: Record<string, TrackDefinition> = {
  [TOEIC_TRACK.id]: TOEIC_TRACK,
};

const ALL_LESSONS: AnyLesson[] = [...STAGE_0_LESSONS, ...STAGE_1_LESSONS];

const STAGE_ORDER_MAP = new Map<string, number>(
  TOEIC_TRACK.stages.map((stage) => [stage.id, stage.order])
);

const IPA_BY_SYMBOL = new Map<string, IpaSound>(
  IPA_SOUNDS.map((sound) => [sound.symbol, sound])
);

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
    ).sort((a, b) => {
      const stageDiff =
        (STAGE_ORDER_MAP.get(a.stageId) ?? Number.MAX_SAFE_INTEGER) -
        (STAGE_ORDER_MAP.get(b.stageId) ?? Number.MAX_SAFE_INTEGER);
      return stageDiff !== 0 ? stageDiff : a.order - b.order;
    });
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

  listIpaSounds() {
    return [...IPA_SOUNDS];
  },

  getIpaSoundsBySymbols(symbols: string[]) {
    const matched: IpaSound[] = [];
    for (const symbol of symbols) {
      const sound = IPA_BY_SYMBOL.get(symbol);
      if (sound) {
        matched.push(sound);
      }
    }
    return matched;
  },
};
