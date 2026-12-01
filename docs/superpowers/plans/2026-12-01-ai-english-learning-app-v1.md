# AI English Learning App (v1) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a personal, mobile-first PWA English learning app for Vietnamese beginners (rebuilding fundamentals across all 4 skills Listening/Speaking/Reading/Writing toward TOEIC), featuring Stage 1 (12 original lessons modeled on *Very Easy TOEIC* + Mini-Check), a full 4-stage TOEIC roadmap, SRS Flashcards, and 5 Gemini AI tutor/evaluation features — architected with clean scalability seams for future multi-user/multi-course expansion.

**Architecture:** Single Next.js App Router (TypeScript + Tailwind CSS) repository with strict module boundaries: `src/content/` (`ContentRepository` + Zod-validated original curriculum), `src/db/` (Drizzle ORM + `@libsql/client` supporting local SQLite and Turso cloud sync), `src/services/` (pure domain services isolated from HTTP), `src/lib/srs/` (pure SRS scheduler), `src/lib/auth/` (`AuthProvider` with v1 passcode cookie), `src/lib/ai/` (`AiTutorProvider` using `@google/genai` `gemini-2.5-flash` + Zod fallbacks + `ai_usage_logs`), and `src/lib/audio/` (hybrid `audioUrl`/Web Speech TTS player + Chrome/iOS Safari `MediaRecorder`).

**Tech Stack:** Next.js 15 (App Router, TypeScript), React 19, Tailwind CSS, Drizzle ORM, `@libsql/client`, `@google/genai` (`gemini-2.5-flash`), Zod, Vitest, Open Code Review (`ocr` — `https://open-codereview.ai/`).

**Spec:** [docs/superpowers/specs/2026-12-01-ai-english-learning-app-design.md](../specs/2026-12-01-ai-english-learning-app-design.md)

---

## Global Constraints

- **Platform & Sync:** Responsive Web App + PWA (`manifest.webmanifest`), local SQLite (`file:./local.db`) in dev and Turso (`DATABASE_URL` + `DATABASE_AUTH_TOKEN`) in production via Drizzle + `@libsql/client`.
- **Scalability Seams:** Every user-scoped table includes `user_id` referencing `users.id` (auto-seeded `'owner'` in v1) and accessed exclusively via `getCurrentUser()` in `src/lib/auth/`; `lesson_progress` and `flashcards` include `track_id` (default `'toeic-4skills'`); all AI calls go through `AiTutorProvider` and log to `ai_usage_logs`.
- **Copyright-Clean Original Content:** All Stage 1 sentences, dialogues, reading texts, and exercises must be newly written original content following the grammar/vocab/format progression of *Very Easy TOEIC* and *600 Essential Words for the TOEIC* — never copied verbatim from `materials/`.
- **AI Security & Resilience:** `GEMINI_API_KEY` is server-only; every structured AI response is validated by Zod with safe fallback; AI failures return HTTP `503` with gentle Vietnamese copy and never block core lessons, sample audio, or SRS flashcards.
- **UX Tone:** Vietnamese-first, warm, zero-shame copy (no streak punishment, no lost hearts, always allow typing or skipping the speaking step in noisy places).
- **Code Review Gate:** Run `open-codereview` (`ocr`) on the completed branch/diff in Task 9 before final sign-off.

---

## Review Focus

1. **Empty, oversized, or unsupported audio uploads on speaking evaluation:** `POST /api/ai/evaluate-speaking` receives 0-byte audio, >2MB file, or non-audio MIME type → must reject with HTTP `400` and friendly Vietnamese error before calling Gemini *(pinned in Task 7)*.
2. **UTC+7 evening study rollover (`study_logs` & SRS `next_review_at`):** User studies at 22:30 ICT (`UTC+7`); naive UTC dates shift logs to tomorrow and delay due cards → must validate client `dateKey` (`YYYY-MM-DD`) with `Asia/Ho_Chi_Minh` fallback and compute `next_review_at` from local day start *(pinned in Task 2)*.
3. **Duplicate flashcard creation on lesson re-completion or case variants:** Completing `s1-01` twice or manually adding `"Appointment"` when `"appointment"` exists → must deduplicate case-insensitively per `(user_id, front_en.trim().toLowerCase())` *(pinned in Task 6)*.
4. **Markdown-fenced / malformed Gemini JSON & quota/network errors:** Gemini wraps JSON in ```` ```json ```` fences, returns partial text, or throws `429/503` → parser must strip fences, fall back safely on schema error, return `503` on upstream error, and record `status: 'error'` in `ai_usage_logs` *(pinned in Task 5)*.
5. **Passcode auth enforcement & timing-safe comparison:** When `APP_PASSCODE` is set, missing or tampered cookies to protected `/api/*` routes must return `401`, page routes redirect to `/unlock`, and passcode verification must use `crypto.timingSafeEqual` *(pinned in Task 3)*.

---

## File Structure

```text
.env.example
next.config.ts
drizzle.config.ts
vitest.config.ts
public/manifest.webmanifest
src/
├── db/
│   ├── schema.ts                       # 6 Drizzle tables (users, lesson_progress, flashcards, study_logs, tutor_messages, ai_usage_logs)
│   └── index.ts                        # createDb(url, authToken?) factory + singleton + ensureOwnerUser()
├── lib/
│   ├── srs/
│   │   └── index.ts                    # Pure calculateNextReview() + getLocalDateKey() + getLocalStartOfDay()
│   ├── auth/
│   │   ├── provider.ts                 # AuthProvider interface, PasscodeAuthProvider, HMAC cookie sign/verify, timingSafeEqual
│   │   └── index.ts                    # getCurrentUser(), isPasscodeEnabled()
│   ├── ai/
│   │   ├── schemas.ts                  # Zod schemas for 5 AI responses + extractJsonObject()
│   │   ├── provider.ts                 # AiTutorProvider interface + GeminiAiProvider (gemini-2.5-flash)
│   │   └── index.ts                    # Singleton provider + logAiUsage() wrapper
│   └── audio/
│       ├── player.ts                   # Hybrid playSampleAudio (audioUrl -> Web Speech en-US/en-GB/en-* at 1.0x/0.75x)
│       └── recorder.ts                 # MediaRecorder MIME negotiation (webm/opus -> webm -> mp4) + 0.5s-15s/2MB guard
├── content/
│   ├── schema.ts                       # Zod schemas for Track, Stage, Lesson, MiniCheck, VocabItem, Exercises
│   ├── repository.ts                   # ContentRepository interface + StaticContentRepository
│   ├── roadmap.ts                      # 4-stage TOEIC track metadata (Very Easy + Big Step 1-3) & 50 topics of 600 Words
│   ├── stage-1/
│   │   ├── lessons-01-04.ts            # s1-01..s1-04 (Present, Past, Gerunds/Infinitives, S-V Agreement)
│   │   ├── lessons-05-08.ts            # s1-05..s1-08 (Auxiliaries, Relative Pronouns, Nouns/Pronouns, Adj/Adv)
│   │   ├── lessons-09-12.ts            # s1-09..s1-12 (Comparisons, Conjunctions, Modifiers, Negation)
│   │   ├── mini-check.ts               # s1-check (4-skill Stage 1 Mini-Check)
│   │   └── index.ts                    # Exports ordered Stage 1 lessons + Mini-Check
│   └── index.ts                        # Default contentRepository export
├── services/
│   ├── lessonService.ts                # listLessonsWithProgress, getLessonDetail, updateLessonProgress (+ auto-seed SRS)
│   ├── flashcardService.ts             # listFlashcards, createFlashcard (dedup), updateFlashcard, deleteFlashcard, reviewFlashcard
│   └── dashboardService.ts             # getDashboardSummary (next lesson, due cards, stage progress, study days)
├── middleware.ts                       # Passcode gate redirect/401 when APP_PASSCODE is configured
├── components/
│   ├── AppShell.tsx                    # Mobile-first layout + bottom/top nav (Trang chủ, Lộ trình, Thẻ nhớ)
│   ├── AudioPlayButton.tsx             # 1.0x and 0.75x sample audio buttons
│   ├── TutorDrawer.tsx                 # Context-aware AI Tutor drawer with 3 one-tap prompts + chat history
│   ├── LessonRunner.tsx                # 5-step lesson orchestrator + Mini-Check 4-step mode
│   ├── SpeakingPracticeStep.tsx        # Mic recorder + Gemini feedback + type-instead / skip fallback
│   ├── WritingPracticeStep.tsx         # 2-keyword sentence input + Gemini writing feedback
│   └── FlashcardWorkspace.tsx          # Flip-card SRS review tab + Notebook/Add-with-AI tab
└── app/
    ├── layout.tsx                      # Root layout, Vietnamese metadata, PWA manifest link
    ├── page.tsx                        # Home: single focal CTA + due flashcards pill + gentle progress
    ├── roadmap/page.tsx                # Full 4-stage TOEIC roadmap + 50-topic 600 Words overview
    ├── lessons/[id]/page.tsx           # Server loader -> LessonRunner
    ├── flashcards/page.tsx             # FlashcardWorkspace
    ├── unlock/page.tsx                 # Personal passcode unlock form
    └── api/
        ├── health/route.ts
        ├── auth/unlock/route.ts
        ├── auth/logout/route.ts
        ├── dashboard/route.ts
        ├── lessons/route.ts
        ├── lessons/[id]/route.ts
        ├── lessons/[id]/progress/route.ts
        ├── flashcards/route.ts
        ├── flashcards/[id]/route.ts
        ├── flashcards/[id]/review/route.ts
        └── ai/
            ├── tutor/route.ts
            ├── evaluate-writing/route.ts
            ├── evaluate-speaking/route.ts
            ├── generate-card/route.ts
            └── mnemonic/route.ts
tests/
├── db/schema.test.ts
├── lib/srs.test.ts
├── lib/auth.test.ts
├── lib/ai.test.ts
├── lib/audio.test.ts
├── content/stage1.test.ts
├── services/learning-flow.test.ts
└── api/routes.test.ts
```

---

### Task 1: Project Scaffold, Tooling, PWA & Database Schema

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `vitest.config.ts`, `drizzle.config.ts`, `.env.example`
- Create: `public/manifest.webmanifest`
- Create: `src/db/schema.ts`, `src/db/index.ts`
- Test: `tests/db/schema.test.ts`

**Interfaces:**
- Consumes: None
- Produces:
  - `src/db/schema.ts`: Drizzle tables `users`, `lessonProgress`, `flashcards`, `studyLogs`, `tutorMessages`, `aiUsageLogs` + inferred types
  - `src/db/index.ts`: `createDb(url?: string, authToken?: string): AppDb`, `getDb(): AppDb`, `ensureSchema(db: AppDb): Promise<void>`, `ensureOwnerUser(db: AppDb): Promise<UserRow>`

- [ ] **Step 1: Initialize Next.js + TypeScript + Tailwind + Vitest + Drizzle + Zod + `@google/genai` workspace**

Scaffold `package.json` with scripts (`dev`, `build`, `start`, `lint`, `test`, `db:push`), `tsconfig.json` (path alias `@/* -> ./src/*`), `next.config.ts`, `vitest.config.ts`, `drizzle.config.ts`, `.env.example` (`GEMINI_API_KEY`, `DATABASE_URL=file:./local.db`, `DATABASE_AUTH_TOKEN=`, `APP_PASSCODE=`, `AUTH_SECRET=`), and `public/manifest.webmanifest` (`name: "Lộ trình Tiếng Anh AI"`, `display: "standalone"`, `lang: "vi"`). Install dependencies.

- [ ] **Step 2: Write the failing DB schema test in `tests/db/schema.test.ts`**

```ts
import { describe, it, expect } from 'vitest';
import { createDb, ensureSchema, ensureOwnerUser } from '@/db';
import { lessonProgress, aiUsageLogs } from '@/db/schema';
import { eq } from 'drizzle-orm';

describe('database schema & owner seeding', () => {
  it('creates all 6 tables, seeds owner user idempotently, and enforces unique lesson progress', async () => {
    const db = createDb(':memory:');
    await ensureSchema(db);

    const owner1 = await ensureOwnerUser(db);
    const owner2 = await ensureOwnerUser(db);
    expect(owner1.id).toBe('owner');
    expect(owner1.currentTrackId).toBe('toeic-4skills');
    expect(owner2.id).toBe('owner');

    await db.insert(lessonProgress).values({
      id: 'lp-1',
      userId: 'owner',
      trackId: 'toeic-4skills',
      lessonId: 's1-01',
      status: 'in_progress',
      currentStep: 2,
      updatedAt: Date.now(),
    });

    await expect(
      db.insert(lessonProgress).values({
        id: 'lp-2',
        userId: 'owner',
        trackId: 'toeic-4skills',
        lessonId: 's1-01',
        status: 'completed',
        currentStep: 5,
        updatedAt: Date.now(),
      })
    ).rejects.toThrow();

    await db.insert(aiUsageLogs).values({
      id: 'ai-1',
      userId: 'owner',
      feature: 'tutor',
      model: 'gemini-2.5-flash',
      promptTokens: 120,
      outputTokens: 80,
      status: 'ok',
      createdAt: Date.now(),
    });

    const rows = await db.select().from(aiUsageLogs).where(eq(aiUsageLogs.userId, 'owner'));
    expect(rows).toHaveLength(1);
  });
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npx vitest run tests/db/schema.test.ts`
Expected: FAIL because `@/db` and `@/db/schema` do not exist yet.

- [ ] **Step 4: Implement `src/db/schema.ts` and `src/db/index.ts`**

Define all 6 tables in `src/db/schema.ts` matching Section 5.1 of the spec verbatim (`users`, `lesson_progress` with unique `(user_id, track_id, lesson_id)`, `flashcards` with `track_id`, `audio_url`, `topic`, `cefr_level`, `tags`, SRS fields and index `(user_id, next_review_at)`, `study_logs` with unique `(user_id, date_key)`, `tutor_messages`, `ai_usage_logs`). In `src/db/index.ts`, export `createDb`, `getDb`, `ensureSchema` (idempotent `CREATE TABLE IF NOT EXISTS` + indexes so local SQLite, Turso, and `:memory:` tests bootstrap cleanly with zero manual setup), and `ensureOwnerUser`.

- [ ] **Step 5: Run test to verify it passes**

Run: `npx vitest run tests/db/schema.test.ts`
Expected: PASS (1/1).

- [ ] **Step 6: Commit**

```bash
git add package.json package-lock.json tsconfig.json next.config.ts vitest.config.ts drizzle.config.ts .env.example public/manifest.webmanifest src/db tests/db/schema.test.ts
git commit -m "chore: scaffold Next.js PWA project and Drizzle libSQL database schema"
```

---

### Task 2: Pure SRS Engine & Local Date Helpers

**Files:**
- Create: `src/lib/srs/index.ts`
- Test: `tests/lib/srs.test.ts`

**Interfaces:**
- Consumes: None
- Produces:
  - `export type SrsRating = 'forgot' | 'hard' | 'easy'`
  - `export interface SrsState { intervalDays: number; easeFactor: number; repetitions: number }`
  - `export interface SrsResult extends SrsState { nextReviewAt: number }`
  - `export function calculateNextReview(state: SrsState, rating: SrsRating, nowMs: number, tzOffsetMinutes?: number): SrsResult`
  - `export function getLocalDateKey(nowMs: number, clientDateKey?: string | null): string` (defaults to `Asia/Ho_Chi_Minh` when `clientDateKey` absent/invalid)
  - `export function getLocalStartOfDayMs(nowMs: number, tzOffsetMinutes?: number): number` (default `-420` = UTC+7)

- [ ] **Step 1: Write the failing SRS & UTC+7 rollover tests in `tests/lib/srs.test.ts`**

```ts
import { describe, it, expect } from 'vitest';
import { calculateNextReview, getLocalDateKey, getLocalStartOfDayMs } from '@/lib/srs';

const DAY_MS = 86_400_000;

describe('SRS algorithm and UTC+7 local date handling', () => {
  const fixedNow = Date.UTC(2026, 11, 1, 15, 30, 0); // 2026-12-01 22:30 UTC+7

  it('progresses easy ratings through 1 -> 3 -> 7 -> easeFactor capped at 60 days', () => {
    let state = { intervalDays: 0, easeFactor: 2.5, repetitions: 0 };
    const r1 = calculateNextReview(state, 'easy', fixedNow);
    expect(r1.intervalDays).toBe(1);
    expect(r1.repetitions).toBe(1);
    expect(r1.easeFactor).toBeCloseTo(2.6);

    const r2 = calculateNextReview(r1, 'easy', fixedNow);
    expect(r2.intervalDays).toBe(3);
    expect(r2.repetitions).toBe(2);

    const r3 = calculateNextReview(r2, 'easy', fixedNow);
    expect(r3.intervalDays).toBe(7);
    expect(r3.repetitions).toBe(3);

    const r4 = calculateNextReview(r3, 'easy', fixedNow);
    expect(r4.intervalDays).toBe(Math.round(7 * r3.easeFactor));
    expect(r4.easeFactor).toBe(2.8); // capped at 2.8

    const capped = calculateNextReview({ intervalDays: 40, easeFactor: 2.8, repetitions: 5 }, 'easy', fixedNow);
    expect(capped.intervalDays).toBe(60);
  });

  it('resets repetitions on forgot and floors easeFactor at 1.3', () => {
    const res = calculateNextReview({ intervalDays: 14, easeFactor: 1.4, repetitions: 4 }, 'forgot', fixedNow);
    expect(res.repetitions).toBe(0);
    expect(res.intervalDays).toBe(1);
    expect(res.easeFactor).toBe(1.3);
  });

  it('schedules hard with gentle growth (1 on first rep, max(2, round(interval*1.2)) afterwards)', () => {
    const first = calculateNextReview({ intervalDays: 0, easeFactor: 2.5, repetitions: 0 }, 'hard', fixedNow);
    expect(first.intervalDays).toBe(1);
    expect(first.repetitions).toBe(1);

    const later = calculateNextReview({ intervalDays: 5, easeFactor: 2.4, repetitions: 2 }, 'hard', fixedNow);
    expect(later.intervalDays).toBe(6);
    expect(later.easeFactor).toBeCloseTo(2.3);
  });

  it('pins UTC+7 evening rollover: 2026-12-01 22:30 ICT logs as 2026-12-01 and nextReviewAt aligns to local midnight', () => {
    expect(getLocalDateKey(fixedNow)).toBe('2026-12-01');
    expect(getLocalDateKey(fixedNow, '2026-12-01')).toBe('2026-12-01');
    expect(getLocalDateKey(fixedNow, 'invalid-date')).toBe('2026-12-01');

    const startOfVietnamDay = getLocalStartOfDayMs(fixedNow, -420);
    expect(startOfVietnamDay).toBe(Date.UTC(2026, 10, 30, 17, 0, 0)); // 2026-12-01 00:00 +07:00
    const res = calculateNextReview({ intervalDays: 0, easeFactor: 2.5, repetitions: 0 }, 'easy', fixedNow, -420);
    expect(res.nextReviewAt).toBe(startOfVietnamDay + DAY_MS);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/lib/srs.test.ts`
Expected: FAIL because `@/lib/srs` does not exist.

- [ ] **Step 3: Implement `src/lib/srs/index.ts`**

Implement `calculateNextReview`, `getLocalDateKey` (strict `/^\d{4}-\d{2}-\d{2}$/` regex validation with `Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' })` fallback), and `getLocalStartOfDayMs` following Section 5.2 of the spec exactly.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/lib/srs.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/srs/index.ts tests/lib/srs.test.ts
git commit -m "feat: add pure SRS scheduler and UTC+7 local date helpers"
```

---

### Task 3: Passcode Auth Provider & Middleware

**Files:**
- Create: `src/lib/auth/provider.ts`, `src/lib/auth/index.ts`
- Create: `src/middleware.ts`
- Create: `src/app/api/auth/unlock/route.ts`, `src/app/api/auth/logout/route.ts`
- Create: `src/app/unlock/page.tsx`
- Test: `tests/lib/auth.test.ts`

**Interfaces:**
- Consumes: `src/db` (`getDb`, `ensureOwnerUser`)
- Produces:
  - `export const SESSION_COOKIE_NAME = 'le_session'`
  - `export interface AuthUser { id: string; role: 'owner' | 'learner' | 'admin'; displayName: string }`
  - `export interface AuthProvider { isEnabled(): boolean; verifyPasscode(input: string): boolean; createSessionToken(userId: string): string; verifySessionToken(token: string | undefined): { userId: string } | null; getCurrentUser(cookieValue?: string): Promise<AuthUser | null> }`
  - `export function getAuthProvider(): AuthProvider`
  - `export function requireApiUser(request: Request): Promise<AuthUser | Response>` (returns `401` JSON `Response` if passcode enabled and session invalid)

- [ ] **Step 1: Write the failing auth tests in `tests/lib/auth.test.ts`**

```ts
import { describe, it, expect } from 'vitest';
import { createPasscodeAuthProvider } from '@/lib/auth/provider';

describe('PasscodeAuthProvider', () => {
  it('bypasses passcode and returns owner when APP_PASSCODE is empty (local dev)', async () => {
    const auth = createPasscodeAuthProvider({ passcode: '', secret: 'test-secret' });
    expect(auth.isEnabled()).toBe(false);
    const user = await auth.getCurrentUser(undefined);
    expect(user?.id).toBe('owner');
  });

  it('rejects missing or tampered cookies and accepts valid signed token when APP_PASSCODE is set', async () => {
    const auth = createPasscodeAuthProvider({ passcode: '246810', secret: 'super-secret-key' });
    expect(auth.isEnabled()).toBe(true);
    expect(auth.verifyPasscode('wrong')).toBe(false);
    expect(auth.verifyPasscode('246810')).toBe(true);

    expect(await auth.getCurrentUser(undefined)).toBeNull();
    expect(await auth.getCurrentUser('owner.tampered-sig')).toBeNull();

    const token = auth.createSessionToken('owner');
    const user = await auth.getCurrentUser(token);
    expect(user?.id).toBe('owner');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/lib/auth.test.ts`
Expected: FAIL because `@/lib/auth/provider` does not exist.

- [ ] **Step 3: Implement `src/lib/auth/provider.ts`, `src/lib/auth/index.ts`, `src/middleware.ts`, `/api/auth/*`, and `/unlock/page.tsx`**

Use Web Crypto / Node `crypto` HMAC-SHA256 for signing tokens (`userId.expiresAt.signature`) and `crypto.timingSafeEqual` (after hashing/length-equalizing buffers) for passcode verification. In `src/middleware.ts`, when `process.env.APP_PASSCODE` is set: allow `/unlock`, `/api/auth/unlock`, `/api/health`, `/manifest.webmanifest`, and static assets; return `401` JSON on unauthenticated `/api/*` requests and redirect unauthenticated page requests to `/unlock`. Create clean Vietnamese `/unlock` passcode form.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/lib/auth.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/auth src/middleware.ts src/app/api/auth src/app/unlock tests/lib/auth.test.ts
git commit -m "feat: add AuthProvider passcode gate and unlock page"
```

---

### Task 4: Multi-Track Content Schema, 4-Stage Roadmap & Stage 1 Curriculum (12 Original Lessons + Mini-Check)

**Files:**
- Create: `src/content/schema.ts`, `src/content/repository.ts`, `src/content/roadmap.ts`
- Create: `src/content/stage-1/lessons-01-04.ts`, `src/content/stage-1/lessons-05-08.ts`, `src/content/stage-1/lessons-09-12.ts`, `src/content/stage-1/mini-check.ts`, `src/content/stage-1/index.ts`, `src/content/index.ts`
- Test: `tests/content/stage1.test.ts`

**Interfaces:**
- Consumes: None
- Produces:
  - `src/content/schema.ts`: Zod schemas & TS types `VocabItem` (with optional `audioUrl`, `stressGuide`, `pronunciationTipVi`, `cefrLevel`, `tags`, `topic`), `GrammarTip` (with `vietEnglishTrapVi`, `confusedWords?`, `patterns[]`), `ListeningQuestion`, `ReadingQuestion`, `WritingPrompt`, `SpeakingPrompt`, `StandardLesson` (`kind: 'lesson'`), `MiniCheckLesson` (`kind: 'mini_check'`), `AnyLesson`, `StageOutline`, `TrackDefinition`, `VocabTopicOutline`
  - `src/content/repository.ts`: `ContentRepository` interface (`getTrack(trackId)`, `listStages(trackId)`, `listLessons(trackId)`, `getLessonById(lessonId)`, `listVocabTopics()`) + `StaticContentRepository`
  - `src/content/index.ts`: `contentRepository`

- [ ] **Step 1: Write the failing curriculum validation test in `tests/content/stage1.test.ts`**

```ts
import { describe, it, expect } from 'vitest';
import { contentRepository } from '@/content';
import { AnyLessonSchema, TrackDefinitionSchema } from '@/content/schema';

describe('TOEIC 4-stage roadmap & Stage 1 original curriculum', () => {
  it('defines 4 TOEIC stages and all 50 topics of 600 Essential Words', () => {
    const track = contentRepository.getTrack('toeic-4skills');
    expect(TrackDefinitionSchema.safeParse(track).success).toBe(true);
    expect(track.stages).toHaveLength(4);
    expect(track.stages[0].status).toBe('ready');
    expect(track.stages.slice(1).every((s) => s.status === 'coming_soon')).toBe(true);
    expect(contentRepository.listVocabTopics()).toHaveLength(50);
  });

  it('provides 12 complete Stage 1 lessons + 1 Mini-Check with valid 4-skill exercises and unique IDs', () => {
    const lessons = contentRepository.listLessons('toeic-4skills');
    expect(lessons).toHaveLength(13);

    const ids = new Set(lessons.map((l) => l.id));
    expect(ids.size).toBe(13);

    const standardLessons = lessons.filter((l) => l.kind === 'lesson');
    expect(standardLessons).toHaveLength(12);

    for (const lesson of standardLessons) {
      const parsed = AnyLessonSchema.safeParse(lesson);
      expect(parsed.success, `Lesson ${lesson.id} failed schema`).toBe(true);
      expect(lesson.vocab.length).toBeGreaterThanOrEqual(4);
      expect(lesson.vocab.length).toBeLessThanOrEqual(6);
      expect(lesson.listening.length).toBeGreaterThanOrEqual(1);
      expect(lesson.reading.length).toBeGreaterThanOrEqual(1);
      expect(lesson.writing.requiredKeywords.length).toBe(2);
      expect(lesson.speaking.targetText.length).toBeGreaterThan(5);
    }

    const miniCheck = contentRepository.getLessonById('s1-check');
    expect(miniCheck?.kind).toBe('mini_check');
    if (miniCheck?.kind === 'mini_check') {
      expect(miniCheck.listening).toHaveLength(2);
      expect(miniCheck.reading).toHaveLength(2);
      expect(miniCheck.writing.requiredKeywords).toHaveLength(2);
      expect(miniCheck.speaking.targetText.length).toBeGreaterThan(5);
    }
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/content/stage1.test.ts`
Expected: FAIL because `@/content` does not exist.

- [ ] **Step 3: Implement `src/content/schema.ts`, `src/content/repository.ts`, `src/content/roadmap.ts`, and all 12 Stage 1 lessons + `s1-check`**

Author all 12 lessons (`s1-01` through `s1-12`) matching the exact table in Spec Section 2.3 (*Very Easy TOEIC* 12-unit grammar sequence + confused word pairs + *600 Essential Words* themes) and `s1-check`, following all 5 pedagogical principles (original workplace/daily sentences, chunks, Vietnamese-English traps, spiral reuse from previous lesson, Vietnamese pronunciation stress/ending-sound tips). Populate `roadmap.ts` with all 4 stages (*Very Easy TOEIC*, *Big Step 1*, *Big Step 2*, *Big Step 3*) and all 50 topic names of *600 Essential Words*.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/content/stage1.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/content tests/content/stage1.test.ts
git commit -m "feat: add multi-track ContentRepository, 4-stage TOEIC roadmap, and 12 original Stage 1 lessons"
```

---

### Task 5: AI Provider Abstraction, 5 Gemini Tasks, Zod Fallbacks & Usage Logging

**Files:**
- Create: `src/lib/ai/schemas.ts`, `src/lib/ai/provider.ts`, `src/lib/ai/index.ts`
- Test: `tests/lib/ai.test.ts`

**Interfaces:**
- Consumes: `src/db` (`AppDb`, `aiUsageLogs`)
- Produces:
  - `export class AiUnavailableError extends Error`
  - `export type AiFeature = 'tutor' | 'writing' | 'speaking' | 'generate_card' | 'mnemonic'`
  - `export interface AiTutorProvider` with methods:
    - `tutorChat(input: TutorChatInput): Promise<AiCallResult<{ replyVi: string }>>`
    - `evaluateWriting(input: EvaluateWritingInput): Promise<AiCallResult<WritingEvaluation>>`
    - `evaluateSpeaking(input: EvaluateSpeakingInput): Promise<AiCallResult<SpeakingEvaluation>>`
    - `generateCard(input: { termEn: string }): Promise<AiCallResult<GeneratedCard>>`
    - `generateMnemonic(input: { frontEn: string; backVi: string; exampleEn: string }): Promise<AiCallResult<{ mnemonicVi: string }>>`
  - `export function createGeminiAiProvider(client: GeminiGenerateClient, model?: string): AiTutorProvider`
  - `export function runTrackedAiCall<T>(db: AppDb, userId: string, feature: AiFeature, fn: () => Promise<AiCallResult<T>>): Promise<T>`

- [ ] **Step 1: Write the failing AI parser, fallback & usage logging tests in `tests/lib/ai.test.ts`**

```ts
import { describe, it, expect, vi } from 'vitest';
import { createGeminiAiProvider, runTrackedAiCall, AiUnavailableError } from '@/lib/ai';
import { createDb, ensureSchema, ensureOwnerUser } from '@/db';
import { aiUsageLogs } from '@/db/schema';

describe('GeminiAiProvider parsing, fallbacks, and usage logging', () => {
  it('parses markdown-fenced JSON from Gemini and logs ok usage', async () => {
    const db = createDb(':memory:');
    await ensureSchema(db);
    await ensureOwnerUser(db);

    const mockClient = {
      generateContent: vi.fn().mockResolvedValue({
        text: '```json\n{"isGood":true,"praiseVi":"Câu tự nhiên lắm!","correctedSentence":"I usually drink coffee at work.","tipsVi":["Bạn dùng trạng từ usually đúng vị trí."]}\n```',
        usageMetadata: { promptTokenCount: 95, candidatesTokenCount: 45 },
      }),
    };

    const provider = createGeminiAiProvider(mockClient);
    const result = await runTrackedAiCall(db, 'owner', 'writing', () =>
      provider.evaluateWriting({
        prompt: 'Viết 1 câu về thói quen uống cà phê',
        requiredKeywords: ['usually', 'coffee'],
        userSentence: 'I usually drink coffee at work.',
        cefrLevel: 'A1',
      })
    );

    expect(result.isGood).toBe(true);
    expect(result.praiseVi).toContain('tự nhiên');
    const logs = await db.select().from(aiUsageLogs);
    expect(logs).toHaveLength(1);
    expect(logs[0].status).toBe('ok');
    expect(logs[0].promptTokens).toBe(95);
  });

  it('falls back safely on malformed JSON instead of crashing', async () => {
    const mockClient = {
      generateContent: vi.fn().mockResolvedValue({ text: 'Sorry I cannot format JSON right now.' }),
    };
    const provider = createGeminiAiProvider(mockClient);
    const res = await provider.evaluateSpeaking({
      audioBase64: 'ZmFrZQ==',
      mimeType: 'audio/webm',
      targetText: 'I work in an office.',
      taskType: 'read_aloud',
    });
    expect(res.data.clarityLevel).toBe('good');
    expect(res.data.praiseVi.length).toBeGreaterThan(5);
    expect(res.data.tipsVi.length).toBeLessThanOrEqual(2);
  });

  it('throws AiUnavailableError and logs status error when Gemini fails with 429/network error', async () => {
    const db = createDb(':memory:');
    await ensureSchema(db);
    await ensureOwnerUser(db);

    const mockClient = {
      generateContent: vi.fn().mockRejectedValue(new Error('429 RESOURCE_EXHAUSTED')),
    };
    const provider = createGeminiAiProvider(mockClient);

    await expect(
      runTrackedAiCall(db, 'owner', 'tutor', () =>
        provider.tutorChat({
          lessonTitle: 'Unit 1',
          stepLabel: 'Từ vựng',
          itemContext: 'schedule',
          history: [],
          message: 'Từ này đọc sao?',
        })
      )
    ).rejects.toBeInstanceOf(AiUnavailableError);

    const logs = await db.select().from(aiUsageLogs);
    expect(logs).toHaveLength(1);
    expect(logs[0].status).toBe('error');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/lib/ai.test.ts`
Expected: FAIL because `@/lib/ai` does not exist.

- [ ] **Step 3: Implement `src/lib/ai/schemas.ts`, `src/lib/ai/provider.ts`, and `src/lib/ai/index.ts`**

Use `@google/genai` (`GoogleGenAI`) with `gemini-2.5-flash` behind an injectable `GeminiGenerateClient` interface so tests mock cleanly without network. Prompt every task for warm Vietnamese explanations without jargon; limit speaking tips to max 2 items focusing on stress and final consonants for Vietnamese learners; send inline audio (`inlineData: { data: audioBase64, mimeType }`) in `evaluateSpeaking`; slice tutor chat history to last 8 messages; parse JSON by stripping ```` ```json ```` fences and validating via Zod with safe fallback objects.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/lib/ai.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/ai tests/lib/ai.test.ts
git commit -m "feat: add Gemini AiTutorProvider with Zod fallbacks and usage logging"
```

---

### Task 6: Domain Services Layer (Lessons, Flashcards, Dashboard)

**Files:**
- Create: `src/services/lessonService.ts`, `src/services/flashcardService.ts`, `src/services/dashboardService.ts`, `src/services/index.ts`
- Test: `tests/services/learning-flow.test.ts`

**Interfaces:**
- Consumes: `src/db`, `src/content` (`ContentRepository`), `src/lib/srs` (`calculateNextReview`, `getLocalDateKey`)
- Produces:
  - `lessonService`: `listLessonsWithProgress(db, repo, userId, trackId?)`, `getLessonDetail(db, repo, userId, lessonId)`, `updateLessonProgress(db, repo, userId, lessonId, input)`
  - `flashcardService`: `listFlashcards(db, userId, filter, nowMs?)`, `createFlashcard(db, userId, input, nowMs?)`, `updateFlashcard(db, userId, cardId, patch)`, `deleteFlashcard(db, userId, cardId)`, `reviewFlashcard(db, userId, cardId, rating, nowMs?, clientDateKey?)`
  - `dashboardService`: `getDashboardSummary(db, repo, userId, trackId?, nowMs?)`

- [ ] **Step 1: Write the failing domain integration tests in `tests/services/learning-flow.test.ts`**

```ts
import { describe, it, expect } from 'vitest';
import { createDb, ensureSchema, ensureOwnerUser } from '@/db';
import { contentRepository } from '@/content';
import { updateLessonProgress } from '@/services/lessonService';
import { listFlashcards, createFlashcard, reviewFlashcard } from '@/services/flashcardService';
import { getDashboardSummary } from '@/services/dashboardService';

describe('Domain services end-to-end learning flow', () => {
  it('completes a lesson, auto-seeds vocab once without duplicates, reviews a card, and updates dashboard', async () => {
    const db = createDb(':memory:');
    await ensureSchema(db);
    await ensureOwnerUser(db);
    const now = Date.UTC(2026, 11, 1, 15, 0, 0);

    const firstDone = await updateLessonProgress(db, contentRepository, 'owner', 's1-01', {
      status: 'completed',
      currentStep: 5,
      dateKey: '2026-12-01',
    }, now);
    expect(firstDone.seededCardsCount).toBeGreaterThanOrEqual(4);

    // Completing again must not duplicate cards
    const secondDone = await updateLessonProgress(db, contentRepository, 'owner', 's1-01', {
      status: 'completed',
      currentStep: 5,
      dateKey: '2026-12-01',
    }, now);
    expect(secondDone.seededCardsCount).toBe(0);

    const allCards = await listFlashcards(db, 'owner', 'all', now);
    const initialCount = allCards.length;

    // Case-insensitive duplicate custom card must return existing card instead of inserting duplicate
    const existingFront = allCards[0].frontEn.toUpperCase();
    const dupAttempt = await createFlashcard(db, 'owner', {
      frontEn: existingFront,
      backVi: 'Nghĩa khác',
      phonetic: '/test/',
      exampleEn: 'Example.',
      exampleVi: 'Ví dụ.',
    }, now);
    expect(dupAttempt.created).toBe(false);
    expect((await listFlashcards(db, 'owner', 'all', now)).length).toBe(initialCount);

    // Review card with 'easy' -> pushes nextReviewAt to future
    const reviewed = await reviewFlashcard(db, 'owner', allCards[0].id, 'easy', now, '2026-12-01');
    expect(reviewed.intervalDays).toBe(1);
    expect(reviewed.nextReviewAt).toBeGreaterThan(now);

    const summary = await getDashboardSummary(db, contentRepository, 'owner', 'toeic-4skills', now);
    expect(summary.completedLessonsCount).toBe(1);
    expect(summary.totalStage1Lessons).toBe(12);
    expect(summary.recommendedLesson.id).toBe('s1-02');
    expect(summary.studyDaysCount).toBe(1);
    expect(summary.dueCardsCount).toBe(initialCount - 1);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/services/learning-flow.test.ts`
Expected: FAIL because `@/services/*` do not exist.

- [ ] **Step 3: Implement `src/services/lessonService.ts`, `src/services/flashcardService.ts`, `src/services/dashboardService.ts`, and `src/services/index.ts`**

Implement idempotent `lesson_progress` upsert, case-insensitive deduplicated flashcard seeding (`front_en.trim().toLowerCase()`) on lesson completion, `study_logs` upsert using `getLocalDateKey`, `reviewFlashcard` using `calculateNextReview`, and `getDashboardSummary` returning the in-progress or next uncompleted lesson (or `s1-check` once all 12 are done).

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/services/learning-flow.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/services tests/services/learning-flow.test.ts
git commit -m "feat: add domain services for lessons, flashcards SRS, and dashboard"
```

---

### Task 7: API Route Handlers

**Files:**
- Create: `src/app/api/health/route.ts`
- Create: `src/app/api/dashboard/route.ts`
- Create: `src/app/api/lessons/route.ts`, `src/app/api/lessons/[id]/route.ts`, `src/app/api/lessons/[id]/progress/route.ts`
- Create: `src/app/api/flashcards/route.ts`, `src/app/api/flashcards/[id]/route.ts`, `src/app/api/flashcards/[id]/review/route.ts`
- Create: `src/app/api/ai/tutor/route.ts`, `src/app/api/ai/evaluate-writing/route.ts`, `src/app/api/ai/evaluate-speaking/route.ts`, `src/app/api/ai/generate-card/route.ts`, `src/app/api/ai/mnemonic/route.ts`
- Test: `tests/api/routes.test.ts`

**Interfaces:**
- Consumes: `src/lib/auth` (`requireApiUser`), `src/services/*`, `src/lib/ai`, `src/content`
- Produces: All 14 REST Route Handlers defined in Spec Section 6.1, returning consistent `{ error: string }` JSON on `400`/`401`/`404`/`503`.

- [ ] **Step 1: Write the failing API route tests in `tests/api/routes.test.ts`**

Test:
1. `POST /api/ai/evaluate-speaking` rejects empty 0-byte audio, >2MB audio, and non-audio MIME (`text/plain`) with HTTP `400` and Vietnamese error message (Review Focus #1).
2. `POST /api/lessons/s1-01/progress` returns `200` with `seededCardsCount`, and `GET /api/flashcards?filter=due` returns those seeded cards.
3. `POST /api/flashcards/[id]/review` validates `rating` via Zod (`400` on invalid rating, `200` on `'easy'`).
4. `GET /api/dashboard` returns `401` when `APP_PASSCODE` is configured and cookie is missing.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/api/routes.test.ts`
Expected: FAIL because route handlers do not exist.

- [ ] **Step 3: Implement all Route Handlers**

Keep every handler thin: check `requireApiUser(request)`, validate input with Zod, call the matching `src/services/` or `src/lib/ai/` function, map `AiUnavailableError` to HTTP `503` with *"Gia sư AI đang bận một chút, bạn có thể học tiếp và thử lại sau nhé"*. In `POST /api/ai/evaluate-speaking`, validate `audio instanceof File`, `audio.size > 0`, `audio.size <= 2 * 1024 * 1024`, and `audio.type.startsWith('audio/')` before reading bytes. In `POST /api/ai/tutor`, persist both user and assistant messages to `tutor_messages`. In `POST /api/ai/mnemonic`, persist generated `mnemonicVi` to `flashcards.mnemonic_vi`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/api/routes.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/app/api tests/api/routes.test.ts
git commit -m "feat: add REST and Gemini AI route handlers with strict validation"
```

---

### Task 8: Browser Hybrid Audio Module & Core UI Screens (Home, Roadmap, Lesson Runner + AI Tutor, Flashcards)

**Files:**
- Create: `src/lib/audio/player.ts`, `src/lib/audio/recorder.ts`
- Create: `src/app/layout.tsx`, `src/app/globals.css`
- Create: `src/components/AppShell.tsx`, `src/components/AudioPlayButton.tsx`, `src/components/TutorDrawer.tsx`, `src/components/WritingPracticeStep.tsx`, `src/components/SpeakingPracticeStep.tsx`, `src/components/LessonRunner.tsx`, `src/components/FlashcardWorkspace.tsx`
- Create: `src/app/page.tsx`, `src/app/roadmap/page.tsx`, `src/app/lessons/[id]/page.tsx`, `src/app/flashcards/page.tsx`
- Test: `tests/lib/audio.test.ts`

**Interfaces:**
- Consumes: All API routes from Task 7, `contentRepository`, `dashboardService`, `lessonService`
- Produces:
  - `pickBestEnglishVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null` (`en-US` -> `en-GB` -> `en-*`)
  - `pickSupportedAudioMimeType(isSupported: (mime: string) => boolean): string | null` (`audio/webm;codecs=opus` -> `audio/webm` -> `audio/mp4`)
  - `validateRecordingGuard(durationMs: number, sizeBytes: number): { ok: true } | { ok: false; reasonVi: string }` (0.5s–15s, <=2MB)
  - Complete responsive Vietnamese UI across `/`, `/roadmap`, `/lessons/[id]`, `/flashcards`

- [ ] **Step 1: Write the failing browser audio helper tests in `tests/lib/audio.test.ts`**

```ts
import { describe, it, expect } from 'vitest';
import { pickBestEnglishVoice } from '@/lib/audio/player';
import { pickSupportedAudioMimeType, validateRecordingGuard } from '@/lib/audio/recorder';

describe('Browser audio player and recorder helpers', () => {
  it('selects en-US over en-GB over other en-* voices', () => {
    const voices = [
      { lang: 'vi-VN', name: 'Vi' },
      { lang: 'en-AU', name: 'Au' },
      { lang: 'en-GB', name: 'Gb' },
      { lang: 'en-US', name: 'Us' },
    ] as SpeechSynthesisVoice[];
    expect(pickBestEnglishVoice(voices)?.lang).toBe('en-US');
    expect(pickBestEnglishVoice(voices.slice(0, 3))?.lang).toBe('en-GB');
    expect(pickBestEnglishVoice(voices.slice(0, 1))).toBeNull();
  });

  it('negotiates MediaRecorder MIME type for Chrome and iOS Safari and enforces duration/size guards', () => {
    expect(pickSupportedAudioMimeType((m) => m === 'audio/mp4')).toBe('audio/mp4');
    expect(pickSupportedAudioMimeType((m) => m.startsWith('audio/webm'))).toBe('audio/webm;codecs=opus');
    expect(pickSupportedAudioMimeType(() => false)).toBeNull();

    expect(validateRecordingGuard(300, 1000).ok).toBe(false);
    expect(validateRecordingGuard(16_000, 1000).ok).toBe(false);
    expect(validateRecordingGuard(3000, 3 * 1024 * 1024).ok).toBe(false);
    expect(validateRecordingGuard(3000, 40_000).ok).toBe(true);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/lib/audio.test.ts`
Expected: FAIL because `@/lib/audio/*` do not exist.

- [ ] **Step 3: Implement `src/lib/audio/*` and all UI components & 4 core pages**

Design principles for the UI:
- Warm, calm, low-clutter Vietnamese editorial aesthetic (soft warm stone/cream background, crisp dark slate ink, gentle emerald/amber accents, large comfortable touch targets for mobile phones, zero arcade noise).
- **Home (`/`):** Single prominent card *"Bài học hôm nay (~6–8 phút)"*, secondary pill *"Ôn nhanh X thẻ ghi nhớ (~1 phút)"* when `dueCardsCount > 0`, Stage 1 progress bar (`X/12 bài`) + cumulative study days badge.
- **Lesson Runner (`/lessons/[id]`):** Top 5-step progress indicator; handles both `kind: 'lesson'` (5 steps: Vocab → Grammar & Vietnamese-English Trap → Mini Listening & Reading → Mini Writing AI → Mini Speaking AI) and `kind: 'mini_check'` (4-skill check); persistent bottom-right *"Hỏi gia sư AI"* button opening `TutorDrawer` with 3 one-tap prompts + free Vietnamese chat; speaking step always shows *"Gõ câu thay thế"* and *"Bỏ qua bước nói hôm nay"* fallback; completion screen celebrates progress and shows how many new flashcards were added to SRS.
- **Flashcards (`/flashcards`):** Two clean tabs — *Ôn tập lật thẻ* (smooth flip card, `Anh ↔ Việt` toggle, `1.0x`/`0.75x` audio, star toggle, *"AI bày mẹo nhớ"* button, 3 clear buttons *Quên / Nhớ mang máng / Nhớ chắc* where *Quên* requeues card to end of current session) and *Sổ từ & Thêm thẻ* (search, filter due/starred/lesson/custom, add form with *"AI điền hộ"*).
- **Roadmap (`/roadmap`):** Full 4-stage TOEIC journey (*Very Easy TOEIC* ready + *Big Step 1–3* outlined with *"Đang chuẩn bị nội dung"* badge) + collapsible 50-topic *600 Essential Words* map.

- [ ] **Step 4: Run audio tests and production build verification**

Run: `npx vitest run tests/lib/audio.test.ts && npm run build`
Expected: All audio tests PASS and `next build` succeeds with 0 TypeScript or build errors.

- [ ] **Step 5: Commit**

```bash
git add src/lib/audio src/components src/app tests/lib/audio.test.ts
git commit -m "feat: build hybrid audio helpers and 4 core Vietnamese learning UI screens"
```

---

### Task 9: Full Verification Suite, Open Code Review (`ocr`) Gate & Live Browser Smoke Test

**Files:**
- Modify: Only files needed to fix issues surfaced by tests, lint, build, or `open-codereview` (`ocr`).

**Interfaces:**
- Consumes: Entire codebase from Tasks 1–8.
- Produces: Verified, lint-clean, review-checked v1 ready to use locally or deploy to Vercel + Turso.

- [ ] **Step 1: Run full automated test suite, lint, and production build**

Run: `npx vitest run && npm run lint && npm run build`
Expected: 100% tests PASS, 0 lint errors, clean Next.js production build.

- [ ] **Step 2: Run Open Code Review (`ocr`) on the branch changes**

Check if `ocr` CLI (`https://open-codereview.ai/` — `alibaba/open-code-review`) is installed (`ocr --version`). If available (or once installed/configured with user's Gemini API key), run `ocr review` against the branch commits/diff. Triage every finding carefully (fixing real bugs, edge cases, security issues, and regressions; re-running `npx vitest run` after any fix).

- [ ] **Step 3: Live browser smoke test (Desktop + Mobile viewport)**

Start the dev server and verify end-to-end flows:
1. Home page loads cleanly with Stage 1 Lesson 1 CTA and zero console errors.
2. Open `/lessons/s1-01`, test sample audio `1.0x` / `0.75x`, open `TutorDrawer`, walk through Steps 1–5 (including Writing & Speaking fallback/AI), complete lesson.
3. Navigate to `/flashcards`, confirm vocab from `s1-01` auto-seeded, flip card, rate card, test Add Card form.
4. Navigate to `/roadmap`, verify all 4 stages and 12 Stage 1 lessons + Mini-Check render cleanly on mobile width (`390px`).

- [ ] **Step 4: Commit any polish fixes from verification/review**

```bash
git status
git add -A
git commit -m "fix: address code review and smoke test findings"
```
