export const APP_DEFAULTS = {
  OWNER_USER_ID: 'owner',
  OWNER_DISPLAY_NAME: 'Bạn',
  TRACK_ID: 'toeic-4skills',
  DAILY_GOAL_MINUTES: 10,
  TIMEZONE: 'Asia/Ho_Chi_Minh',
  DEFAULT_TZ_OFFSET_MINUTES: -420, // UTC+7
  DEFAULT_CEFR_LEVEL: 'A1',
} as const;

export const SRS_CONFIG = {
  INITIAL_EASE_FACTOR: 2.5,
  MIN_EASE_FACTOR: 1.3,
  MAX_EASE_FACTOR: 2.8,
  MAX_INTERVAL_DAYS: 60,
  DAY_MS: 86_400_000,
  EASY_STEPS: [1, 3, 7] as const,
  HARD_MULTIPLIER: 1.2,
  HARD_MIN_INTERVAL_DAYS: 2,
  FORGOT_INTERVAL_DAYS: 1,
  FORGOT_EASE_DELTA: -0.2,
  HARD_EASE_DELTA: -0.1,
  EASY_EASE_DELTA: 0.1,
} as const;

export const AUDIO_LIMITS = {
  MIN_DURATION_MS: 500,
  MAX_DURATION_MS: 15_000,
  MAX_BYTES: 2 * 1024 * 1024,
  NORMAL_RATE: 1.0,
  SLOW_RATE: 0.75,
  VOICE_PRIORITY: ['en-US', 'en-GB'] as const,
  RECORDER_MIME_PRIORITY: [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
  ] as const,
  GEMINI_SUPPORTED_AUDIO_MIMES: [
    'audio/webm',
    'audio/m4a',
    'audio/aac',
    'audio/ogg',
    'audio/mp3',
    'audio/mpeg',
    'audio/wav',
    'audio/flac',
  ] as const,
} as const;

export const AI_CONFIG = {
  DEFAULT_MODEL: 'gemini-3.5-flash-lite',
  MAX_TUTOR_HISTORY_TO_MODEL: 8,
  MAX_TUTOR_HISTORY_TO_CLIENT: 12,
  MAX_SPEAKING_TIPS: 2,
  MAX_WRITING_TIPS: 2,
  LESSON_TOTAL_STEPS: 5,
  MINI_CHECK_TOTAL_STEPS: 4,
} as const;

export const AUTH_CONFIG = {
  SESSION_COOKIE_NAME: 'le_session',
  SESSION_TTL_SECONDS: 60 * 60 * 24 * 30, // 30 days
  DEV_FALLBACK_SECRET: 'local-dev-auth-secret-change-in-prod',
  MIN_PRODUCTION_SECRET_LENGTH: 32,
  PUBLIC_PATHS: [
    '/login',
    '/unlock',
    '/api/auth/login',
    '/api/auth/unlock',
    '/api/auth/logout',
    '/api/health',
    '/manifest.webmanifest',
  ] as const,
} as const;
