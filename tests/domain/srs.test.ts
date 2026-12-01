import { describe, it, expect } from 'vitest';
import {
  calculateNextReview,
  getLocalDateKey,
  getLocalStartOfDayMs,
  type SrsState,
} from '@/domain/srs';
import { APP_DEFAULTS, SRS_CONFIG } from '@/config/constants';

const INITIAL_STATE: SrsState = {
  intervalDays: 0,
  easeFactor: SRS_CONFIG.INITIAL_EASE_FACTOR,
  repetitions: 0,
};

// 2026-12-01 22:30:00 UTC+7 (Asia/Ho_Chi_Minh)
const EVENING_ICT_MS = Date.UTC(2026, 11, 1, 15, 30, 0);
// 2026-12-01 00:00:00 UTC+7 in UTC ms
const ICT_DAY_START_MS = Date.UTC(2026, 10, 30, 17, 0, 0);

describe('SRS engine (src/domain/srs)', () => {
  describe('calculateNextReview - easy', () => {
    it('progresses 1 -> 3 -> 7 -> round(interval * ease) and caps interval at MAX_INTERVAL_DAYS and ease at MAX_EASE_FACTOR', () => {
      const step1 = calculateNextReview(INITIAL_STATE, 'easy', EVENING_ICT_MS);
      expect(step1).toEqual({
        intervalDays: 1,
        easeFactor: 2.6,
        repetitions: 1,
        nextReviewAt: ICT_DAY_START_MS + 1 * SRS_CONFIG.DAY_MS,
      });

      const step2 = calculateNextReview(step1, 'easy', EVENING_ICT_MS);
      expect(step2).toEqual({
        intervalDays: 3,
        easeFactor: 2.7,
        repetitions: 2,
        nextReviewAt: ICT_DAY_START_MS + 3 * SRS_CONFIG.DAY_MS,
      });

      const step3 = calculateNextReview(step2, 'easy', EVENING_ICT_MS);
      expect(step3).toEqual({
        intervalDays: 7,
        easeFactor: SRS_CONFIG.MAX_EASE_FACTOR,
        repetitions: 3,
        nextReviewAt: ICT_DAY_START_MS + 7 * SRS_CONFIG.DAY_MS,
      });

      // round(7 * 2.8) = 20, ease stays capped at 2.8
      const step4 = calculateNextReview(step3, 'easy', EVENING_ICT_MS);
      expect(step4).toEqual({
        intervalDays: 20,
        easeFactor: SRS_CONFIG.MAX_EASE_FACTOR,
        repetitions: 4,
        nextReviewAt: ICT_DAY_START_MS + 20 * SRS_CONFIG.DAY_MS,
      });

      // round(20 * 2.8) = 56
      const step5 = calculateNextReview(step4, 'easy', EVENING_ICT_MS);
      expect(step5).toEqual({
        intervalDays: 56,
        easeFactor: SRS_CONFIG.MAX_EASE_FACTOR,
        repetitions: 5,
        nextReviewAt: ICT_DAY_START_MS + 56 * SRS_CONFIG.DAY_MS,
      });

      // round(56 * 2.8) = 157 -> capped at 60
      const step6 = calculateNextReview(step5, 'easy', EVENING_ICT_MS);
      expect(step6).toEqual({
        intervalDays: SRS_CONFIG.MAX_INTERVAL_DAYS,
        easeFactor: SRS_CONFIG.MAX_EASE_FACTOR,
        repetitions: 6,
        nextReviewAt: ICT_DAY_START_MS + SRS_CONFIG.MAX_INTERVAL_DAYS * SRS_CONFIG.DAY_MS,
      });
    });

    it('does not mutate input state', () => {
      const state: SrsState = { intervalDays: 7, easeFactor: 2.5, repetitions: 3 };
      const snapshot = { ...state };
      calculateNextReview(state, 'easy', EVENING_ICT_MS);
      expect(state).toEqual(snapshot);
    });
  });

  describe('calculateNextReview - forgot', () => {
    it('resets repetitions to 0, sets intervalDays to 1, and reduces easeFactor floored at MIN_EASE_FACTOR', () => {
      const result = calculateNextReview(
        { intervalDays: 14, easeFactor: 2.5, repetitions: 4 },
        'forgot',
        EVENING_ICT_MS,
      );
      expect(result).toEqual({
        intervalDays: SRS_CONFIG.FORGOT_INTERVAL_DAYS,
        easeFactor: 2.3,
        repetitions: 0,
        nextReviewAt: ICT_DAY_START_MS + SRS_CONFIG.FORGOT_INTERVAL_DAYS * SRS_CONFIG.DAY_MS,
      });

      const floored = calculateNextReview(
        { intervalDays: 7, easeFactor: 1.4, repetitions: 2 },
        'forgot',
        EVENING_ICT_MS,
      );
      expect(floored.easeFactor).toBe(SRS_CONFIG.MIN_EASE_FACTOR);
      expect(floored.repetitions).toBe(0);
      expect(floored.intervalDays).toBe(SRS_CONFIG.FORGOT_INTERVAL_DAYS);
    });
  });

  describe('calculateNextReview - hard', () => {
    it('gives interval 1 on first rep, max(2, round(interval * 1.2)) afterwards, caps at MAX_INTERVAL_DAYS, and floors ease at MIN_EASE_FACTOR', () => {
      const first = calculateNextReview(INITIAL_STATE, 'hard', EVENING_ICT_MS);
      expect(first).toEqual({
        intervalDays: 1,
        easeFactor: 2.4,
        repetitions: 1,
        nextReviewAt: ICT_DAY_START_MS + 1 * SRS_CONFIG.DAY_MS,
      });

      // round(1 * 1.2) = 1 -> min 2
      const second = calculateNextReview(first, 'hard', EVENING_ICT_MS);
      expect(second).toEqual({
        intervalDays: SRS_CONFIG.HARD_MIN_INTERVAL_DAYS,
        easeFactor: 2.3,
        repetitions: 2,
        nextReviewAt: ICT_DAY_START_MS + SRS_CONFIG.HARD_MIN_INTERVAL_DAYS * SRS_CONFIG.DAY_MS,
      });

      // round(7 * 1.2) = 8
      const later = calculateNextReview(
        { intervalDays: 7, easeFactor: 2.2, repetitions: 3 },
        'hard',
        EVENING_ICT_MS,
      );
      expect(later).toEqual({
        intervalDays: 8,
        easeFactor: 2.1,
        repetitions: 4,
        nextReviewAt: ICT_DAY_START_MS + 8 * SRS_CONFIG.DAY_MS,
      });

      // round(55 * 1.2) = 66 -> capped at 60, ease floored at 1.3
      const cappedAndFloored = calculateNextReview(
        { intervalDays: 55, easeFactor: 1.3, repetitions: 6 },
        'hard',
        EVENING_ICT_MS,
      );
      expect(cappedAndFloored).toEqual({
        intervalDays: SRS_CONFIG.MAX_INTERVAL_DAYS,
        easeFactor: SRS_CONFIG.MIN_EASE_FACTOR,
        repetitions: 7,
        nextReviewAt: ICT_DAY_START_MS + SRS_CONFIG.MAX_INTERVAL_DAYS * SRS_CONFIG.DAY_MS,
      });
    });
  });

  describe('Review Focus #2 - UTC+7 evening study rollover & local date helpers', () => {
    it('returns 2026-12-01 at 2026-12-01 22:30 UTC+7 and falls back cleanly on invalid clientDateKey', () => {
      expect(getLocalDateKey(EVENING_ICT_MS)).toBe('2026-12-01');
      expect(getLocalDateKey(EVENING_ICT_MS, null)).toBe('2026-12-01');
      expect(getLocalDateKey(EVENING_ICT_MS, '')).toBe('2026-12-01');
      expect(getLocalDateKey(EVENING_ICT_MS, 'not-a-date')).toBe('2026-12-01');
      expect(getLocalDateKey(EVENING_ICT_MS, '2026/12/01')).toBe('2026-12-01');
      expect(getLocalDateKey(EVENING_ICT_MS, '2026-12-1')).toBe('2026-12-01');
      expect(getLocalDateKey(EVENING_ICT_MS, '2026-13-45')).toBe('2026-12-01');
      expect(getLocalDateKey(EVENING_ICT_MS, '2026-02-30')).toBe('2026-12-01');
    });

    it('accepts valid YYYY-MM-DD clientDateKey', () => {
      expect(getLocalDateKey(EVENING_ICT_MS, '2026-11-30')).toBe('2026-11-30');
      expect(getLocalDateKey(EVENING_ICT_MS, '2026-12-01')).toBe('2026-12-01');
    });

    it('rolls over to 2026-12-02 after midnight UTC+7 even while UTC is still 2026-12-01', () => {
      // 2026-12-02 00:30:00 UTC+7 = 2026-12-01 17:30:00 UTC
      const afterMidnightIctMs = Date.UTC(2026, 11, 1, 17, 30, 0);
      expect(getLocalDateKey(afterMidnightIctMs)).toBe('2026-12-02');
      expect(getLocalStartOfDayMs(afterMidnightIctMs)).toBe(Date.UTC(2026, 11, 1, 17, 0, 0));
    });

    it('aligns nextReviewAt to local day start + intervalDays * DAY_MS at 22:30 UTC+7', () => {
      expect(getLocalStartOfDayMs(EVENING_ICT_MS)).toBe(ICT_DAY_START_MS);
      expect(getLocalStartOfDayMs(EVENING_ICT_MS, APP_DEFAULTS.DEFAULT_TZ_OFFSET_MINUTES)).toBe(
        ICT_DAY_START_MS,
      );

      const easyResult = calculateNextReview(INITIAL_STATE, 'easy', EVENING_ICT_MS);
      // 2026-12-02 00:00:00 +07:00 === 2026-12-01 17:00:00 UTC
      expect(easyResult.nextReviewAt).toBe(Date.UTC(2026, 10, 30, 17, 0, 0) + easyResult.intervalDays * 86_400_000);
      expect(easyResult.nextReviewAt).toBe(Date.UTC(2026, 11, 1, 17, 0, 0));
    });

    it('supports explicit tzOffsetMinutes for other timezones', () => {
      // UTC (offset 0) at 2026-12-01 15:30:00 UTC -> 2026-12-01 00:00:00 UTC
      expect(getLocalStartOfDayMs(EVENING_ICT_MS, 0)).toBe(Date.UTC(2026, 11, 1, 0, 0, 0));

      // UTC-5 (getTimezoneOffset = +300) at 2026-12-01 02:00:00 UTC (2026-11-30 21:00 EST)
      const estEveningUtcMs = Date.UTC(2026, 11, 1, 2, 0, 0);
      const estStartOfDayUtcMs = Date.UTC(2026, 10, 30, 5, 0, 0);
      expect(getLocalStartOfDayMs(estEveningUtcMs, 300)).toBe(estStartOfDayUtcMs);

      const res = calculateNextReview(INITIAL_STATE, 'easy', estEveningUtcMs, 300);
      expect(res.nextReviewAt).toBe(estStartOfDayUtcMs + res.intervalDays * SRS_CONFIG.DAY_MS);
    });
  });
});
