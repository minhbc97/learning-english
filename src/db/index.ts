import { createClient, type Client } from '@libsql/client';
import { drizzle, type LibSQLDatabase } from 'drizzle-orm/libsql';
import * as schema from './schema';
import { getEnv } from '@/config/env';

export type AppDb = LibSQLDatabase<typeof schema> & { $client: Client };

let singletonDb: AppDb | null = null;
let schemaReadyPromise: Promise<void> | null = null;

export function createDb(url?: string, authToken?: string): AppDb {
  const env = getEnv();
  const client = createClient({
    url: url ?? env.DATABASE_URL,
    authToken: authToken ?? env.DATABASE_AUTH_TOKEN,
  });
  return drizzle(client, { schema }) as AppDb;
}

export function getDb(): AppDb {
  if (!singletonDb) {
    singletonDb = createDb();
  }
  return singletonDb;
}

const SCHEMA_STATEMENTS = [
  'PRAGMA foreign_keys = ON',
  `CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY NOT NULL,
    username TEXT,
    password_hash TEXT,
    display_name TEXT NOT NULL DEFAULT 'Bạn',
    email TEXT,
    role TEXT NOT NULL DEFAULT 'owner',
    current_track_id TEXT NOT NULL DEFAULT 'toeic-4skills',
    daily_goal_minutes INTEGER NOT NULL DEFAULT 10,
    created_at INTEGER NOT NULL
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS users_username_idx ON users (username)`,
  `CREATE TABLE IF NOT EXISTS lesson_progress (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    track_id TEXT NOT NULL DEFAULT 'toeic-4skills',
    lesson_id TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'not_started',
    current_step INTEGER NOT NULL DEFAULT 1,
    mini_check_score INTEGER,
    updated_at INTEGER NOT NULL,
    completed_at INTEGER
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS lesson_progress_user_track_lesson_idx
   ON lesson_progress (user_id, track_id, lesson_id)`,
  `CREATE TABLE IF NOT EXISTS flashcards (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    track_id TEXT DEFAULT 'toeic-4skills',
    front_en TEXT NOT NULL,
    back_vi TEXT NOT NULL,
    phonetic TEXT NOT NULL DEFAULT '',
    stress_guide TEXT,
    example_en TEXT NOT NULL DEFAULT '',
    example_vi TEXT NOT NULL DEFAULT '',
    mnemonic_vi TEXT,
    audio_url TEXT,
    cefr_level TEXT NOT NULL DEFAULT 'A1',
    topic TEXT,
    tags TEXT NOT NULL DEFAULT '[]',
    source_lesson_id TEXT,
    starred INTEGER NOT NULL DEFAULT 0,
    interval_days INTEGER NOT NULL DEFAULT 0,
    ease_factor REAL NOT NULL DEFAULT 2.5,
    repetitions INTEGER NOT NULL DEFAULT 0,
    next_review_at INTEGER NOT NULL,
    last_reviewed_at INTEGER,
    created_at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS flashcards_user_next_review_idx
   ON flashcards (user_id, next_review_at)`,
  `CREATE TABLE IF NOT EXISTS study_logs (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    date_key TEXT NOT NULL,
    lessons_done INTEGER NOT NULL DEFAULT 0,
    cards_reviewed INTEGER NOT NULL DEFAULT 0,
    speaking_attempts INTEGER NOT NULL DEFAULT 0,
    writing_attempts INTEGER NOT NULL DEFAULT 0
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS study_logs_user_date_idx
   ON study_logs (user_id, date_key)`,
  `CREATE TABLE IF NOT EXISTS tutor_messages (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    lesson_id TEXT NOT NULL,
    role TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS tutor_messages_user_lesson_created_idx
   ON tutor_messages (user_id, lesson_id, created_at)`,
  `CREATE TABLE IF NOT EXISTS ai_usage_logs (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    feature TEXT NOT NULL,
    model TEXT NOT NULL,
    prompt_tokens INTEGER,
    output_tokens INTEGER,
    status TEXT NOT NULL,
    created_at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS ai_usage_logs_user_created_idx
   ON ai_usage_logs (user_id, created_at)`,
];

const UPGRADE_STATEMENTS = [
  'ALTER TABLE users ADD COLUMN username TEXT',
  'ALTER TABLE users ADD COLUMN password_hash TEXT',
  'CREATE UNIQUE INDEX IF NOT EXISTS users_username_idx ON users (username)',
];

export async function ensureSchema(db: AppDb): Promise<void> {
  // Single batch round-trip dramatically reduces Vercel -> Turso cold-start latency
  try {
    await db.$client.batch(SCHEMA_STATEMENTS, 'write');
  } catch {
    // Fallback if an existing DB already has users table without username column
    for (const sql of UPGRADE_STATEMENTS) {
      try {
        await db.$client.execute(sql);
      } catch {
        // Ignore "duplicate column name" when already upgraded
      }
    }
    await db.$client.batch(SCHEMA_STATEMENTS, 'write');
  }
}

export async function getReadyDb(): Promise<AppDb> {
  const db = getDb();
  if (!schemaReadyPromise) {
    schemaReadyPromise = ensureSchema(db).catch((err) => {
      schemaReadyPromise = null;
      throw err;
    });
  }
  await schemaReadyPromise;
  return db;
}
