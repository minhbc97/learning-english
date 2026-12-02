import { sqliteTable, text, integer, real, uniqueIndex, index } from 'drizzle-orm/sqlite-core';
import { APP_DEFAULTS, SRS_CONFIG } from '@/config/constants';

export const users = sqliteTable(
  'users',
  {
    id: text('id').primaryKey(),
    username: text('username'),
    passwordHash: text('password_hash'),
    displayName: text('display_name').notNull().default(APP_DEFAULTS.OWNER_DISPLAY_NAME),
    email: text('email'),
    role: text('role', { enum: ['owner', 'learner', 'admin'] }).notNull().default('owner'),
    currentTrackId: text('current_track_id').notNull().default(APP_DEFAULTS.TRACK_ID),
    dailyGoalMinutes: integer('daily_goal_minutes').notNull().default(APP_DEFAULTS.DAILY_GOAL_MINUTES),
    createdAt: integer('created_at').notNull(),
  },
  (table) => [uniqueIndex('users_username_idx').on(table.username)]
);

export const lessonProgress = sqliteTable(
  'lesson_progress',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    trackId: text('track_id').notNull().default(APP_DEFAULTS.TRACK_ID),
    lessonId: text('lesson_id').notNull(),
    status: text('status', { enum: ['not_started', 'in_progress', 'completed'] })
      .notNull()
      .default('not_started'),
    currentStep: integer('current_step').notNull().default(1),
    miniCheckScore: integer('mini_check_score'),
    updatedAt: integer('updated_at').notNull(),
    completedAt: integer('completed_at'),
  },
  (table) => [
    uniqueIndex('lesson_progress_user_track_lesson_idx').on(
      table.userId,
      table.trackId,
      table.lessonId
    ),
  ]
);

export const flashcards = sqliteTable(
  'flashcards',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    trackId: text('track_id').default(APP_DEFAULTS.TRACK_ID),
    frontEn: text('front_en').notNull(),
    backVi: text('back_vi').notNull(),
    phonetic: text('phonetic').notNull().default(''),
    stressGuide: text('stress_guide'),
    exampleEn: text('example_en').notNull().default(''),
    exampleVi: text('example_vi').notNull().default(''),
    mnemonicVi: text('mnemonic_vi'),
    audioUrl: text('audio_url'),
    cefrLevel: text('cefr_level').notNull().default(APP_DEFAULTS.DEFAULT_CEFR_LEVEL),
    topic: text('topic'),
    tags: text('tags').notNull().default('[]'),
    sourceLessonId: text('source_lesson_id'),
    starred: integer('starred').notNull().default(0),
    intervalDays: integer('interval_days').notNull().default(0),
    easeFactor: real('ease_factor').notNull().default(SRS_CONFIG.INITIAL_EASE_FACTOR),
    repetitions: integer('repetitions').notNull().default(0),
    nextReviewAt: integer('next_review_at').notNull(),
    lastReviewedAt: integer('last_reviewed_at'),
    createdAt: integer('created_at').notNull(),
  },
  (table) => [index('flashcards_user_next_review_idx').on(table.userId, table.nextReviewAt)]
);

export const studyLogs = sqliteTable(
  'study_logs',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    dateKey: text('date_key').notNull(),
    lessonsDone: integer('lessons_done').notNull().default(0),
    cardsReviewed: integer('cards_reviewed').notNull().default(0),
    speakingAttempts: integer('speaking_attempts').notNull().default(0),
    writingAttempts: integer('writing_attempts').notNull().default(0),
  },
  (table) => [uniqueIndex('study_logs_user_date_idx').on(table.userId, table.dateKey)]
);

export const tutorMessages = sqliteTable(
  'tutor_messages',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    lessonId: text('lesson_id').notNull(),
    role: text('role', { enum: ['user', 'assistant'] }).notNull(),
    content: text('content').notNull(),
    createdAt: integer('created_at').notNull(),
  },
  (table) => [
    index('tutor_messages_user_lesson_created_idx').on(
      table.userId,
      table.lessonId,
      table.createdAt
    ),
  ]
);

export const aiUsageLogs = sqliteTable(
  'ai_usage_logs',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    feature: text('feature', {
      enum: ['tutor', 'writing', 'speaking', 'generate_card', 'mnemonic'],
    }).notNull(),
    model: text('model').notNull(),
    promptTokens: integer('prompt_tokens'),
    outputTokens: integer('output_tokens'),
    status: text('status', { enum: ['ok', 'error'] }).notNull(),
    createdAt: integer('created_at').notNull(),
  },
  (table) => [index('ai_usage_logs_user_created_idx').on(table.userId, table.createdAt)]
);

export type UserRow = typeof users.$inferSelect;
export type LessonProgressRow = typeof lessonProgress.$inferSelect;
export type FlashcardRow = typeof flashcards.$inferSelect;
export type StudyLogRow = typeof studyLogs.$inferSelect;
export type TutorMessageRow = typeof tutorMessages.$inferSelect;
export type AiUsageLogRow = typeof aiUsageLogs.$inferSelect;
