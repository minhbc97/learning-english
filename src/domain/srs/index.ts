import { APP_DEFAULTS, SRS_CONFIG } from '@/config/constants';

export type SrsRating = 'forgot' | 'hard' | 'easy';

export interface SrsState {
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
}

export interface SrsResult extends SrsState {
  nextReviewAt: number;
}

const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const MS_PER_MINUTE = 60_000;
const EASE_PRECISION_SCALE = 100;

const fallbackDateFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: APP_DEFAULTS.TIMEZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

function isValidDateKey(value: string): boolean {
  if (!DATE_KEY_PATTERN.test(value)) {
    return false;
  }

  const [year, month, day] = value.split('-').map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

function clampEaseFactor(value: number): number {
  const rounded = Math.round(value * EASE_PRECISION_SCALE) / EASE_PRECISION_SCALE;
  return Math.min(SRS_CONFIG.MAX_EASE_FACTOR, Math.max(SRS_CONFIG.MIN_EASE_FACTOR, rounded));
}

export function getLocalDateKey(nowMs: number, clientDateKey?: string | null): string {
  if (typeof clientDateKey === 'string' && isValidDateKey(clientDateKey)) {
    return clientDateKey;
  }

  return fallbackDateFormatter.format(new Date(nowMs));
}

export function getLocalStartOfDayMs(
  nowMs: number,
  tzOffsetMinutes: number = APP_DEFAULTS.DEFAULT_TZ_OFFSET_MINUTES,
): number {
  const offsetMs = tzOffsetMinutes * MS_PER_MINUTE;
  const localWallMs = nowMs - offsetMs;
  const localMidnightWallMs = Math.floor(localWallMs / SRS_CONFIG.DAY_MS) * SRS_CONFIG.DAY_MS;
  return localMidnightWallMs + offsetMs;
}

export function calculateNextReview(
  state: SrsState,
  rating: SrsRating,
  nowMs: number,
  tzOffsetMinutes: number = APP_DEFAULTS.DEFAULT_TZ_OFFSET_MINUTES,
): SrsResult {
  const normalizedReps = Math.max(0, state.repetitions);
  let intervalDays: number;
  let easeFactor: number;
  let repetitions: number;

  if (rating === 'forgot') {
    repetitions = 0;
    intervalDays = SRS_CONFIG.FORGOT_INTERVAL_DAYS;
    easeFactor = clampEaseFactor(state.easeFactor + SRS_CONFIG.FORGOT_EASE_DELTA);
  } else if (rating === 'hard') {
    repetitions = normalizedReps + 1;
    intervalDays =
      normalizedReps === 0
        ? SRS_CONFIG.EASY_STEPS[0]
        : Math.min(
            SRS_CONFIG.MAX_INTERVAL_DAYS,
            Math.max(
              SRS_CONFIG.HARD_MIN_INTERVAL_DAYS,
              Math.round(state.intervalDays * SRS_CONFIG.HARD_MULTIPLIER),
            ),
          );
    easeFactor = clampEaseFactor(state.easeFactor + SRS_CONFIG.HARD_EASE_DELTA);
  } else {
    repetitions = normalizedReps + 1;
    intervalDays =
      normalizedReps < SRS_CONFIG.EASY_STEPS.length
        ? SRS_CONFIG.EASY_STEPS[normalizedReps]
        : Math.min(
            SRS_CONFIG.MAX_INTERVAL_DAYS,
            Math.max(
              SRS_CONFIG.EASY_STEPS[0],
              Math.round(state.intervalDays * state.easeFactor),
            ),
          );
    easeFactor = clampEaseFactor(state.easeFactor + SRS_CONFIG.EASY_EASE_DELTA);
  }

  const nextReviewAt =
    getLocalStartOfDayMs(nowMs, tzOffsetMinutes) + intervalDays * SRS_CONFIG.DAY_MS;

  return {
    intervalDays,
    easeFactor,
    repetitions,
    nextReviewAt,
  };
}
