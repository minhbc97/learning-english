# AI English Learning App (v1) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a personal, mobile-first PWA English learning app for Vietnamese beginners (4 skills Listening/Speaking/Reading/Writing toward TOEIC), featuring Stage 1 (12 original lessons modeled on *Very Easy TOEIC* + Mini-Check), a full 4-stage TOEIC roadmap, SRS Flashcards, and 5 Gemini AI tutor/evaluation features — built strictly to the FE (`shadcn/ui` + semantic tokens) & BE Clean Architecture Design System with zero hardcoding.

**Architecture:** Single Next.js App Router (TypeScript + Tailwind v4 + `shadcn/ui`) repository enforcing strict one-way layered dependencies: `src/app/api/**` → `src/http/` (standardized `{ data }` / `{ error }` envelope + centralized error mapper) → `src/services/` (domain use cases) → `src/repositories/` (DB & Static Content data access) + `src/providers/` (`AuthProvider`, `AiTutorProvider` + isolated prompts) → `src/domain/` (pure SRS, audio guards, typed errors) + `src/config/` (Zod-validated env & constants) + `src/db/` (Drizzle ORM + `@libsql/client`).

**Tech Stack:** Next.js 15 (App Router, TypeScript), React 19, Tailwind CSS v4, `shadcn/ui` (`lucide-react`), Drizzle ORM, `@libsql/client`, `@google/genai`, Zod, Vitest, `autoskills` (`autoskills.sh`), Open Code Review (`ocr` — `https://open-codereview.ai/`).

**Spec:** [docs/superpowers/specs/2026-12-01-ai-english-learning-app-design.md](../specs/2026-12-01-ai-english-learning-app-design.md)  
**Design System:** [docs/DESIGN_SYSTEM.md](../../DESIGN_SYSTEM.md)  
**Agent Rules:** [AGENTS.md](../../../AGENTS.md)

---

## Global Constraints

- **Zero Hardcoding ("Cấm Fix Cứng"):** All env vars live in `src/config/env.ts` (never call `process.env.*` outside it); all limits/defaults/model names/SRS bounds/cookie names live in `src/config/constants.ts`; all Vietnamese UI copy & error messages live in `src/copy/vi.ts`; lesson/stage counts are always computed dynamically from `ContentRepository`.
- **FE Design System (`docs/DESIGN_SYSTEM.md`):** Strict `shadcn/ui` primitives in `src/components/ui/` + semantic CSS tokens in `src/app/globals.css` (`Be Vietnam Pro` + `JetBrains Mono` via `next/font/google`, `lucide-react` `strokeWidth={1.75}`, zero inline hex colors, zero emoji icons, `min-h-[100dvh]`, touch targets >= `44px`).
- **BE Clean Architecture:** Strict one-way layering (`app/api` → `http` → `services` → `repositories` / `providers` → `domain` / `config` / `db`). Every API route uses `withApiHandler()` and returns `{ data }` or `{ error: { code, message } }`.
- **Scalability Seams:** Every user-scoped table carries `user_id` referencing `users.id` via `AuthProvider.getCurrentUser()`; `lesson_progress` and `flashcards` carry `track_id`; all AI calls run through `AiTutorProvider` and log to `ai_usage_logs`.
- **Copyright-Clean Original Content:** All Stage 1 sentences, dialogues, reading texts, and exercises are newly written original content following *Very Easy TOEIC* & *600 Essential Words* progression — never copied verbatim from `materials/`.
- **Quality & Review Gates:** TDD on all non-trivial modules, `ponytail` simplicity, `humanizer` natural Vietnamese copy, `npx autoskills --yes` stack skills synced in Task 1, and `open-codereview` (`ocr`) diff review in Task 9.

---

## Review Focus

1. **Empty, oversized, or unsupported audio uploads on speaking evaluation:** `POST /api/ai/evaluate-speaking` receives 0-byte audio, `> AUDIO_LIMITS.MAX_BYTES`, or non-audio MIME → rejects with HTTP `400` (`VALIDATION_ERROR`) and Vietnamese copy from `src/copy/vi.ts` before touching Gemini *(pinned in Task 7)*.
2. **UTC+7 evening study rollover (`study_logs` & SRS `next_review_at`):** User studies at 22:30 ICT (`UTC+7`); naive UTC dates shift logs to tomorrow → validates client `dateKey` (`YYYY-MM-DD`) with `APP_DEFAULTS.TIMEZONE` (`Asia/Ho_Chi_Minh`) fallback and computes `next_review_at` from local day start *(pinned in Task 2)*.
3. **Duplicate flashcard creation on lesson re-completion or case variants:** Completing `s1-01` twice or adding `"Appointment"` when `"appointment"` exists → deduplicates case-insensitively per `(user_id, front_en.trim().toLowerCase())` *(pinned in Task 6)*.
4. **Markdown-fenced / malformed Gemini JSON & quota/network errors:** Gemini wraps JSON in ```` ```json ````, returns plain text, or throws `429/503` → strips fences, validates with Zod, falls back cleanly, maps upstream failures to `AiUnavailableError` (`503`), and records `status: 'error'` in `ai_usage_logs` *(pinned in Task 5)*.
5. **Passcode auth enforcement & timing-safe comparison:** When `env.APP_PASSCODE` is set, missing/tampered cookies return `401` (`UNAUTHORIZED`) on `/api/*`, redirect to `/unlock` on pages, and compare passcodes via `crypto.timingSafeEqual` *(pinned in Task 3)*.

---

## File Structure

```text
.env.example
AGENTS.md
components.json                         # shadcn/ui registry config
next.config.ts
drizzle.config.ts
vitest.config.ts
public/manifest.webmanifest
src/
├── config/
│   ├── env.ts                          # Zod-validated env vars (only file allowed to read process.env)
│   └── constants.ts                    # APP_DEFAULTS, SRS_CONFIG, AUDIO_LIMITS, AI_CONFIG, AUTH_CONFIG
├── copy/
│   └── vi.ts                           # Centralized, natural Vietnamese UI labels, prompts, & error messages
├── domain/
│   ├── errors.ts                       # AppError, ValidationError, UnauthorizedError, NotFoundError, AiUnavailableError
│   ├── srs/index.ts                    # Pure calculateNextReview(), getLocalDateKey(), getLocalStartOfDayMs()
│   └── audio/
│       ├── player.ts                   # Hybrid playSampleAudio (audioUrl -> Web Speech en-US/en-GB/en-*)
│       └── recorder.ts                 # MediaRecorder MIME negotiation + AUDIO_LIMITS guard
├── db/
│   ├── schema.ts                       # 6 Drizzle tables (users, lesson_progress, flashcards, study_logs, tutor_messages, ai_usage_logs)
│   └── index.ts                        # createDb(), getDb(), ensureSchema()
├── content/
│   ├── schema.ts                       # Zod schemas for Track, Stage, Lesson, MiniCheck, VocabItem, Exercises
│   ├── roadmap.ts                      # 4-stage TOEIC track metadata (Very Easy + Big Step 1-3) & 50 topics of 600 Words
│   └── stage-1/
│       ├── lessons-01-04.ts            # s1-01..s1-04
│       ├── lessons-05-08.ts            # s1-05..s1-08
│       ├── lessons-09-12.ts            # s1-09..s1-12
│       ├── mini-check.ts               # s1-check
│       └── index.ts
├── repositories/
│   ├── contentRepository.ts            # ContentRepository interface + StaticContentRepository
│   ├── userRepository.ts               # ensureOwnerUser, findById
│   ├── lessonProgressRepository.ts     # listByTrack, findByLesson, upsertProgress
│   ├── flashcardRepository.ts          # list, findById, findByNormalizedFront, create, update, remove, countDue
│   ├── studyLogRepository.ts           # incrementActivity, countStudyDays
│   ├── tutorMessageRepository.ts       # listRecent, createPair
│   └── aiUsageRepository.ts            # recordUsage
├── providers/
│   ├── auth/
│   │   ├── provider.ts                 # AuthProvider interface + PasscodeAuthProvider (HMAC + timingSafeEqual)
│   │   └── index.ts                    # getAuthProvider()
│   └── ai/
│       ├── schemas.ts                  # Zod schemas for 5 AI responses + stripJsonFence()
│       ├── prompts.ts                  # Isolated Vietnamese tutor & TOEIC evaluation prompt builders
│       ├── provider.ts                 # AiTutorProvider interface + GeminiAiProvider
│       └── index.ts                    # getAiProvider() + runTrackedAiCall()
├── services/
│   ├── lessonService.ts                # listLessonsWithProgress, getLessonDetail, updateLessonProgress (+ auto-seed SRS)
│   ├── flashcardService.ts             # listFlashcards, createFlashcard (dedup), updateFlashcard, deleteFlashcard, reviewFlashcard
│   ├── dashboardService.ts             # getDashboardSummary
│   └── aiService.ts                    # chatWithTutor, evaluateWriting, evaluateSpeaking, generateCard, generateCardMnemonic
├── http/
│   ├── response.ts                     # ok(data, status?), fail(error) -> unified { data } / { error: { code, message } }
│   └── handler.ts                      # withApiHandler(handler, { requireAuth? }), parseJsonBody(req, schema)
├── middleware.ts                       # Passcode gate redirect / 401 when env.APP_PASSCODE is configured
├── components/
│   ├── ui/                             # Official shadcn/ui primitives (button, card, badge, tabs, progress, sheet, input, textarea, separator, skeleton, sonner)
│   ├── layout/
│   │   └── AppShell.tsx                # Shared header + mobile bottom nav (Trang chủ, Lộ trình, Thẻ nhớ)
│   └── features/
│       ├── audio/AudioPlayButton.tsx   # 1.0x and 0.75x audio button using shadcn Button + lucide Volume2
│       ├── tutor/TutorDrawer.tsx       # shadcn Sheet drawer + 3 one-tap prompts + chat history
│       ├── lesson/
│       │   ├── LessonRunner.tsx        # 5-step lesson & 4-step Mini-Check orchestrator
│       │   ├── WritingPracticeStep.tsx # 2-keyword sentence form + Gemini feedback
│       │   └── SpeakingPracticeStep.tsx# Mic recorder + Gemini feedback + type/skip fallback
│       └── flashcards/
│           └── FlashcardWorkspace.tsx  # shadcn Tabs: Flip-card SRS review + Notebook/Add-with-AI
└── app/
    ├── layout.tsx                      # Be Vietnam Pro + JetBrains Mono fonts, PWA manifest, Toaster
    ├── globals.css                     # Single source of truth for Tailwind v4 @theme & FE Design System CSS variables
    ├── page.tsx                        # Home: focal daily lesson CTA + due flashcards pill + gentle progress
    ├── roadmap/page.tsx                # Full 4-stage TOEIC roadmap + 50-topic 600 Words overview
    ├── lessons/[id]/page.tsx           # Server loader -> LessonRunner
    ├── flashcards/page.tsx             # FlashcardWorkspace
    ├── unlock/page.tsx                 # Personal passcode unlock form
    └── api/                            # Thin Route Handlers (<= 25 lines each, all wrapped in withApiHandler)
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
```

---

### Task 1: Project Scaffold, `shadcn/ui`, `autoskills`, Config, Domain Errors & Database Layer

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `vitest.config.ts`, `drizzle.config.ts`, `.env.example`, `public/manifest.webmanifest`
- Create: `components.json`, `src/app/globals.css`, `src/components/ui/*` (via `npx shadcn@latest add`)
- Create: `src/config/env.ts`, `src/config/constants.ts`, `src/copy/vi.ts`, `src/domain/errors.ts`
- Create: `src/db/schema.ts`, `src/db/index.ts`, `src/repositories/userRepository.ts`
- Test: `tests/db/schema.test.ts`

**Interfaces:**
- Consumes: None
- Produces:
  - `src/config/env.ts`: `getEnv(): AppEnv` (Zod-parsed `GEMINI_API_KEY`, `GEMINI_MODEL`, `DATABASE_URL`, `DATABASE_AUTH_TOKEN`, `APP_PASSCODE`, `AUTH_SECRET`)
  - `src/config/constants.ts`: `APP_DEFAULTS`, `SRS_CONFIG`, `AUDIO_LIMITS`, `AI_CONFIG`, `AUTH_CONFIG`
  - `src/copy/vi.ts`: `VI_COPY`
  - `src/domain/errors.ts`: `AppError`, `ValidationError`, `UnauthorizedError`, `NotFoundError`, `AiUnavailableError`
  - `src/db/index.ts`: `createDb(url?: string, authToken?: string): AppDb`, `getDb(): AppDb`, `ensureSchema(db: AppDb): Promise<void>`
  - `src/repositories/userRepository.ts`: `createUserRepository(db: AppDb)` (`ensureOwnerUser`, `findById`)

- [ ] **Step 1: Initialize Next.js 15 + TypeScript + Tailwind v4 + `shadcn/ui` + `autoskills` + backend deps**

Create Next.js App Router workspace with `drizzle-orm`, `@libsql/client`, `@google/genai`, `zod`, `lucide-react`, `vitest`, `tsx`. Initialize `shadcn/ui` (`components.json`) and install official primitives: `button`, `card`, `badge`, `tabs`, `progress`, `sheet`, `input`, `textarea`, `separator`, `skeleton`, `sonner`. Configure `src/app/globals.css` with exact OKLCH tokens from `docs/DESIGN_SYSTEM.md` Section 1.2. Run `npx autoskills --yes` so stack-matched project skills are synced. Create `.env.example` and `public/manifest.webmanifest`.

- [ ] **Step 2: Write the failing config + DB schema test in `tests/db/schema.test.ts`**

```ts
import { describe, it, expect } from 'vitest';
import { createDb, ensureSchema } from '@/db';
import { lessonProgress, aiUsageLogs } from '@/db/schema';
import { createUserRepository } from '@/repositories/userRepository';
import { APP_DEFAULTS } from '@/config/constants';
import { eq } from 'drizzle-orm';

describe('database schema, config constants & user repository', () => {
  it('creates all 6 tables, seeds owner idempotently, and enforces unique lesson progress', async () => {
    const db = createDb(':memory:');
    await ensureSchema(db);
    const userRepo = createUserRepository(db);

    const owner1 = await userRepo.ensureOwnerUser();
    const owner2 = await userRepo.ensureOwnerUser();
    expect(owner1.id).toBe(APP_DEFAULTS.OWNER_USER_ID);
    expect(owner1.currentTrackId).toBe(APP_DEFAULTS.TRACK_ID);
    expect(owner2.id).toBe(owner1.id);

    await db.insert(lessonProgress).values({
      id: 'lp-1',
      userId: owner1.id,
      trackId: APP_DEFAULTS.TRACK_ID,
      lessonId: 's1-01',
      status: 'in_progress',
      currentStep: 2,
      updatedAt: Date.now(),
    });

    await expect(
      db.insert(lessonProgress).values({
        id: 'lp-2',
        userId: owner1.id,
        trackId: APP_DEFAULTS.TRACK_ID,
        lessonId: 's1-01',
        status: 'completed',
        currentStep: 5,
        updatedAt: Date.now(),
      })
    ).rejects.toThrow();

    await db.insert(aiUsageLogs).values({
      id: 'ai-1',
      userId: owner1.id,
      feature: 'tutor',
      model: 'gemini-2.5-flash',
      promptTokens: 120,
      outputTokens: 80,
      status: 'ok',
      createdAt: Date.now(),
    });

    const rows = await db.select().from(aiUsageLogs).where(eq(aiUsageLogs.userId, owner1.id));
    expect(rows).toHaveLength(1);
  });
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npx vitest run tests/db/schema.test.ts`
Expected: FAIL because `@/db`, `@/config/constants`, and `@/repositories/userRepository` do not exist.

- [ ] **Step 4: Implement `src/config/*`, `src/copy/vi.ts`, `src/domain/errors.ts`, `src/db/*`, and `src/repositories/userRepository.ts`**

Implement typed env loader (`src/config/env.ts`), centralized constants (`src/config/constants.ts`), natural Vietnamese copy (`src/copy/vi.ts`), typed domain error hierarchy (`src/domain/errors.ts`), all 6 Drizzle tables + idempotent `ensureSchema` (`src/db/`), and `createUserRepository`.

- [ ] **Step 5: Run test to verify it passes**

Run: `npx vitest run tests/db/schema.test.ts`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "chore: scaffold Next.js shadcn/ui PWA, config, domain errors, and Drizzle schema"
```

---

### Task 2: Pure SRS Engine & Local Date Helpers (`src/domain/srs/`)

**Files:**
- Create: `src/domain/srs/index.ts`
- Test: `tests/domain/srs.test.ts`

**Interfaces:**
- Consumes: `src/config/constants.ts` (`SRS_CONFIG`, `APP_DEFAULTS`)
- Produces:
  - `export type SrsRating = 'forgot' | 'hard' | 'easy'`
  - `export interface SrsState { intervalDays: number; easeFactor: number; repetitions: number }`
  - `export interface SrsResult extends SrsState { nextReviewAt: number }`
  - `export function calculateNextReview(state: SrsState, rating: SrsRating, nowMs: number, tzOffsetMinutes?: number): SrsResult`
  - `export function getLocalDateKey(nowMs: number, clientDateKey?: string | null): string`
  - `export function getLocalStartOfDayMs(nowMs: number, tzOffsetMinutes?: number): number`

- [ ] **Step 1: Write failing SRS & UTC+7 rollover tests in `tests/domain/srs.test.ts`**

Assert:
- `easy` progression `1 -> 3 -> 7 -> round(interval * ease)` capped at `SRS_CONFIG.MAX_INTERVAL_DAYS` (`60`), ease capped at `2.8`.
- `forgot` resets `repetitions = 0`, `intervalDays = 1`, floors `easeFactor` at `1.3`.
- `hard` gives `1` on first rep, `max(2, round(interval * 1.2))` afterwards, reduces ease by `0.1` floored at `1.3`.
- **Review Focus #2:** At `Date.UTC(2026, 11, 1, 15, 30, 0)` (22:30 UTC+7), `getLocalDateKey` returns `'2026-12-01'`, rejects malformed client dates cleanly, and `nextReviewAt` aligns to `2026-12-02 00:00 +07:00`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/domain/srs.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement `src/domain/srs/index.ts`**

Use `SRS_CONFIG` and `APP_DEFAULTS` constants exclusively (zero magic numbers). Validate `clientDateKey` against `/^\d{4}-\d{2}-\d{2}$/` and fall back to `Intl.DateTimeFormat('en-CA', { timeZone: APP_DEFAULTS.TIMEZONE })`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/domain/srs.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/domain/srs tests/domain/srs.test.ts
git commit -m "feat: add pure SRS scheduler and UTC+7 local date helpers"
```

---

### Task 3: Passcode Auth Provider, HTTP Layer & Unlock Screen

**Files:**
- Create: `src/providers/auth/provider.ts`, `src/providers/auth/index.ts`
- Create: `src/http/response.ts`, `src/http/handler.ts`
- Create: `src/middleware.ts`
- Create: `src/app/api/auth/unlock/route.ts`, `src/app/api/auth/logout/route.ts`, `src/app/api/health/route.ts`
- Create: `src/app/unlock/page.tsx`
- Test: `tests/providers/auth.test.ts`

**Interfaces:**
- Consumes: `src/config/env.ts`, `src/config/constants.ts`, `src/domain/errors.ts`, `src/copy/vi.ts`
- Produces:
  - `AuthProvider` interface & `createPasscodeAuthProvider(config)` (`isEnabled`, `verifyPasscode` using `crypto.timingSafeEqual`, `createSessionToken`, `verifySessionToken`, `getCurrentUser`)
  - `src/http/response.ts`: `ok<T>(data: T, status?: number)`, `fail(err: unknown)` returning `{ data }` or `{ error: { code, message, details? } }`
  - `src/http/handler.ts`: `withApiHandler(fn, options?)`, `parseJsonBody(request, schema)`

- [ ] **Step 1: Write failing auth & HTTP envelope tests in `tests/providers/auth.test.ts`**

Test:
- Local dev bypass when `passcode === ''` returns `APP_DEFAULTS.OWNER_USER_ID`.
- **Review Focus #5:** When `passcode` is configured, rejects wrong passcode, rejects missing/tampered/expired session token, accepts valid HMAC-signed token; `withApiHandler` maps `UnauthorizedError` → `401` `{ error: { code: 'UNAUTHORIZED', message } }`, `ValidationError` → `400`, `AiUnavailableError` → `503`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/providers/auth.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement `src/providers/auth/*`, `src/http/*`, `src/middleware.ts`, `/api/auth/*`, `/api/health`, and `/unlock/page.tsx`**

Use `shadcn/ui` `Card`, `Input`, `Button` on `/unlock` with Vietnamese copy from `VI_COPY`. Use constant-time digest comparison via `crypto.timingSafeEqual` for passcode check.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/providers/auth.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/providers/auth src/http src/middleware.ts src/app/api/auth src/app/api/health src/app/unlock tests/providers/auth.test.ts
git commit -m "feat: add AuthProvider passcode gate, standardized HTTP handler, and unlock page"
```

---

### Task 4: Multi-Track Content Schema, `ContentRepository`, 4-Stage Roadmap & 12 Original Stage 1 Lessons

**Files:**
- Create: `src/content/schema.ts`, `src/content/roadmap.ts`
- Create: `src/content/stage-1/lessons-01-04.ts`, `src/content/stage-1/lessons-05-08.ts`, `src/content/stage-1/lessons-09-12.ts`, `src/content/stage-1/mini-check.ts`, `src/content/stage-1/index.ts`
- Create: `src/repositories/contentRepository.ts`
- Test: `tests/content/stage1.test.ts`

**Interfaces:**
- Consumes: `src/config/constants.ts`
- Produces:
  - `src/content/schema.ts`: Zod schemas & types `VocabItem` (with optional `audioUrl`, `stressGuide`, `pronunciationTipVi`, `cefrLevel`, `tags`, `topic`), `GrammarTip`, `ListeningQuestion`, `ReadingQuestion`, `WritingPrompt`, `SpeakingPrompt`, `StandardLesson`, `MiniCheckLesson`, `AnyLesson`, `StageOutline`, `TrackDefinition`, `VocabTopicOutline`
  - `src/repositories/contentRepository.ts`: `ContentRepository` interface + `contentRepository` singleton (`getTrack`, `listStages`, `listLessons`, `getLessonById`, `listVocabTopics`)

- [ ] **Step 1: Write failing curriculum validation tests in `tests/content/stage1.test.ts`**

Validate:
- Track `'toeic-4skills'` parses against `TrackDefinitionSchema`, contains 4 stages (Stage 1 `ready`, Stages 2–4 `coming_soon`), and `listVocabTopics()` returns all 50 official *600 Essential Words* topics.
- Stage 1 exposes 12 `StandardLesson` items (`s1-01`..`s1-12`) + 1 `MiniCheckLesson` (`s1-check`) with unique IDs; every standard lesson passes `AnyLessonSchema` with 4–6 vocab items, 1 grammar tip + Viet–Eng trap, >=1 listening Q, >=1 reading Q, 2-keyword writing prompt, and speaking prompt; `s1-check` has 2 listening + 2 reading + 1 writing + 1 speaking task.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/content/stage1.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement `src/content/*` and `src/repositories/contentRepository.ts`**

Author all 12 original Stage 1 lessons (`s1-01`..`s1-12`) matching Spec Section 2.3 (*Very Easy TOEIC* 12-unit sequence + confused words + *600 Essential Words* topics) + `s1-check` Mini-Check with natural, humanized Vietnamese explanations and spiral reuse across consecutive units. Populate `roadmap.ts` with all 4 stages (*Very Easy TOEIC*, *Big Step 1*, *Big Step 2*, *Big Step 3*) and 50 vocab topics.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/content/stage1.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/content src/repositories/contentRepository.ts tests/content/stage1.test.ts
git commit -m "feat: add ContentRepository, 4-stage TOEIC roadmap, and 12 original Stage 1 lessons"
```

---

### Task 5: AI Provider Abstraction, Isolated Prompts, Zod Fallbacks & Usage Logging

**Files:**
- Create: `src/providers/ai/schemas.ts`, `src/providers/ai/prompts.ts`, `src/providers/ai/provider.ts`, `src/providers/ai/index.ts`
- Create: `src/repositories/aiUsageRepository.ts`
- Test: `tests/providers/ai.test.ts`

**Interfaces:**
- Consumes: `src/config/env.ts`, `src/config/constants.ts`, `src/domain/errors.ts`, `src/copy/vi.ts`, `src/db`
- Produces:
  - `AiTutorProvider` interface (`tutorChat`, `evaluateWriting`, `evaluateSpeaking`, `generateCard`, `generateMnemonic`)
  - `createGeminiAiProvider(client, model)`
  - `createAiUsageRepository(db)` (`recordUsage`)
  - `runTrackedAiCall(usageRepo, userId, feature, fn)`

- [ ] **Step 1: Write failing AI parser, fallback & usage logging tests in `tests/providers/ai.test.ts`**

Pin **Review Focus #4**:
- Parses markdown-fenced JSON (```` ```json ... ``` ````) and records `status: 'ok'` with token counts in `ai_usage_logs`.
- Falls back safely to valid structured response when Gemini returns unparseable plain text.
- Throws `AiUnavailableError` and records `status: 'error'` in `ai_usage_logs` when Gemini throws `429 RESOURCE_EXHAUSTED` or network failure.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/providers/ai.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement `src/providers/ai/*` and `src/repositories/aiUsageRepository.ts`**

Keep all prompt text in `src/providers/ai/prompts.ts` (warm Vietnamese tutor, max 2 speaking tips focusing on stress & final consonants, max `AI_CONFIG.MAX_TUTOR_HISTORY` messages). Read default model from `getEnv().GEMINI_MODEL`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/providers/ai.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/providers/ai src/repositories/aiUsageRepository.ts tests/providers/ai.test.ts
git commit -m "feat: add Gemini AiTutorProvider with isolated prompts, Zod fallbacks, and usage logs"
```

---

### Task 6: Data Repositories & Domain Services Layer (`src/repositories/`, `src/services/`)

**Files:**
- Create: `src/repositories/lessonProgressRepository.ts`, `src/repositories/flashcardRepository.ts`, `src/repositories/studyLogRepository.ts`, `src/repositories/tutorMessageRepository.ts`
- Create: `src/services/lessonService.ts`, `src/services/flashcardService.ts`, `src/services/dashboardService.ts`, `src/services/aiService.ts`
- Test: `tests/services/learning-flow.test.ts`

**Interfaces:**
- Consumes: `src/db`, `src/repositories/contentRepository.ts`, `src/repositories/userRepository.ts`, `src/repositories/aiUsageRepository.ts`, `src/domain/srs`, `src/providers/ai`
- Produces:
  - `createLessonService(deps)` (`listLessonsWithProgress`, `getLessonDetail`, `updateLessonProgress`)
  - `createFlashcardService(deps)` (`listFlashcards`, `createFlashcard`, `updateFlashcard`, `deleteFlashcard`, `reviewFlashcard`)
  - `createDashboardService(deps)` (`getDashboardSummary`)
  - `createAiService(deps)` (`chatWithTutor`, `evaluateWriting`, `evaluateSpeaking`, `generateCard`, `generateCardMnemonic`)

- [ ] **Step 1: Write failing integration tests in `tests/services/learning-flow.test.ts`**

Pin **Review Focus #3**:
- Completing `s1-01` seeds all vocab items once and logs 1 study day; re-completing `s1-01` seeds `0` new cards.
- Manually creating a card with different casing (`existing.toUpperCase()`) returns `{ created: false }` and does not insert a duplicate row.
- Reviewing a card with `'easy'` updates `intervalDays`, pushes `nextReviewAt`, and decrements `dueCardsCount` in `getDashboardSummary`.
- `getDashboardSummary` computes `totalStageLessons` dynamically from `ContentRepository` (never hardcoded).

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/services/learning-flow.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement all DB repositories and 4 domain services**

Ensure services never import Drizzle query builders directly — all persistence flows cleanly through repositories.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/services/learning-flow.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/repositories src/services tests/services/learning-flow.test.ts
git commit -m "feat: add Drizzle repositories and layered domain services"
```

---

### Task 7: Thin API Route Handlers (`src/app/api/**`)

**Files:**
- Create: `src/app/api/dashboard/route.ts`
- Create: `src/app/api/lessons/route.ts`, `src/app/api/lessons/[id]/route.ts`, `src/app/api/lessons/[id]/progress/route.ts`
- Create: `src/app/api/flashcards/route.ts`, `src/app/api/flashcards/[id]/route.ts`, `src/app/api/flashcards/[id]/review/route.ts`
- Create: `src/app/api/ai/tutor/route.ts`, `src/app/api/ai/evaluate-writing/route.ts`, `src/app/api/ai/evaluate-speaking/route.ts`, `src/app/api/ai/generate-card/route.ts`, `src/app/api/ai/mnemonic/route.ts`
- Test: `tests/api/routes.test.ts`

**Interfaces:**
- Consumes: `src/http/*`, `src/services/*`, `src/config/constants.ts`, `src/copy/vi.ts`
- Produces: All REST & AI Route Handlers returning standardized `{ data }` / `{ error: { code, message } }`.

- [ ] **Step 1: Write failing API route tests in `tests/api/routes.test.ts`**

Pin **Review Focus #1**:
- `POST /api/ai/evaluate-speaking` rejects 0-byte audio, `> AUDIO_LIMITS.MAX_BYTES`, and `text/plain` MIME with HTTP `400` and `{ error: { code: 'VALIDATION_ERROR', message } }`.
- `POST /api/lessons/s1-01/progress` returns `200` `{ data: { seededCardsCount } }`, and `GET /api/flashcards?filter=due` returns those cards in `{ data }`.
- `POST /api/flashcards/[id]/review` returns `400` on invalid rating and `200` on `'easy'`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/api/routes.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement all thin Route Handlers (each wrapped in `withApiHandler`, <= 25 lines)**

Validate every request body/query via Zod schemas; validate speaking multipart upload against `AUDIO_LIMITS` before reading audio bytes; delegate 100% of business logic to `src/services/*`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/api/routes.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/app/api tests/api/routes.test.ts
git commit -m "feat: add standardized thin API route handlers for lessons, flashcards, and AI"
```

---

### Task 8: Browser Hybrid Audio Module & FE Design-System UI Screens (`shadcn/ui`)

**Files:**
- Create: `src/domain/audio/player.ts`, `src/domain/audio/recorder.ts`
- Create: `src/app/layout.tsx`
- Create: `src/components/layout/AppShell.tsx`
- Create: `src/components/features/audio/AudioPlayButton.tsx`
- Create: `src/components/features/tutor/TutorDrawer.tsx`
- Create: `src/components/features/lesson/WritingPracticeStep.tsx`, `src/components/features/lesson/SpeakingPracticeStep.tsx`, `src/components/features/lesson/LessonRunner.tsx`
- Create: `src/components/features/flashcards/FlashcardWorkspace.tsx`
- Create: `src/app/page.tsx`, `src/app/roadmap/page.tsx`, `src/app/lessons/[id]/page.tsx`, `src/app/flashcards/page.tsx`
- Test: `tests/domain/audio.test.ts`

**Interfaces:**
- Consumes: `src/components/ui/*` (`shadcn/ui`), `src/copy/vi.ts`, `src/config/constants.ts`, API routes from Task 7
- Produces:
  - `pickBestEnglishVoice(voices)`, `playSampleAudio(text, speed, audioUrl?)`
  - `pickSupportedAudioMimeType(isSupported)`, `validateRecordingGuard(durationMs, sizeBytes)`
  - 4 cohesive Vietnamese screens strictly following `docs/DESIGN_SYSTEM.md`

- [ ] **Step 1: Write failing browser audio tests in `tests/domain/audio.test.ts`**

Assert `en-US -> en-GB -> en-*` voice priority, `audio/webm;codecs=opus -> audio/webm -> audio/mp4` MIME negotiation for Chrome/iOS Safari, and `AUDIO_LIMITS` duration (`500ms–15000ms`) & size (`<= 2MB`) guards.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/domain/audio.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement `src/domain/audio/*` and all 4 UI screens strictly using `shadcn/ui` + `docs/DESIGN_SYSTEM.md` tokens**

Checklist enforced on every file:
- Zero inline hex colors, zero emoji UI icons (`lucide-react` `strokeWidth={1.75}` only), zero hardcoded strings that belong in `src/copy/vi.ts`, zero hardcoded lesson totals.
- `Be Vietnam Pro` + `JetBrains Mono` loaded via `next/font/google` in `src/app/layout.tsx`, plus `<Toaster />` (`sonner`) and PWA manifest metadata.
- **Home (`/`):** Single focal `Card` *"Bài học hôm nay"*, secondary due-cards CTA `Button`, `Progress` bar for active stage, cumulative study days `Badge`.
- **Lesson Runner (`/lessons/[id]`):** `Progress` step bar; supports both 5-step `lesson` and 4-step `mini_check`; floating `Button` opening `shadcn` `Sheet` (`TutorDrawer`) with 3 one-tap prompts + chat; `SpeakingPracticeStep` with mic recorder, live timer, graceful text-input / skip fallbacks; completion view reporting newly seeded flashcards.
- **Flashcards (`/flashcards`):** `shadcn` `Tabs` — Tab 1: flip-card SRS review (`Anh ↔ Việt` toggle, `1.0x`/`0.75x` audio, star toggle, *"AI bày mẹo nhớ"*, 3 touch-friendly `min-h-11` buttons *Quên / Nhớ mang máng / Nhớ chắc* with *Quên* requeuing in-session); Tab 2: searchable/filterable notebook + Add Card form with *"AI điền hộ"*.
- **Roadmap (`/roadmap`):** Full 4-stage TOEIC track (*Very Easy TOEIC* interactive + *Big Step 1–3* previewed with *"Đang chuẩn bị nội dung"* `Badge`) + 50-topic *600 Essential Words* overview.

- [ ] **Step 4: Run audio tests and production build verification**

Run: `npx vitest run tests/domain/audio.test.ts && npm run build`
Expected: Audio tests PASS and `next build` succeeds with 0 TypeScript or CSS errors.

- [ ] **Step 5: Commit**

```bash
git add src/domain/audio src/components src/app tests/domain/audio.test.ts
git commit -m "feat: implement hybrid audio helpers and 4 shadcn/ui design-system screens"
```

---

### Task 9: Full Verification Suite, Design-System Audit, Open Code Review (`ocr`) & Live Smoke Test

**Files:**
- Modify: Only files needed to fix issues surfaced by automated checks, audit, or `ocr`.

**Interfaces:**
- Consumes: Entire codebase from Tasks 1–8.
- Produces: Clean, tested, design-system-compliant, `open-codereview`-verified v1.

- [ ] **Step 1: Run full test suite, lint, typecheck, and production build**

Run: `npx vitest run && npm run lint && npm run build`
Expected: 100% tests PASS, 0 lint warnings/errors, clean production build.

- [ ] **Step 2: Automated anti-hardcoding & FE design-system grep audit**

Verify via grep/search:
- `process.env` appears ONLY in `src/config/env.ts` (and `next.config.ts` / `drizzle.config.ts` if needed).
- Zero inline hex colors (`#[0-9a-fA-F]{3,8}`) inside `src/components/` and `src/app/`.
- Zero direct `drizzle` or `@google/genai` imports inside `src/app/api/`.

- [ ] **Step 3: Run Open Code Review (`ocr`) on the branch changes**

Check `ocr --version`; run `open-codereview` (`ocr`) against the full branch diff. Triage every finding carefully, fix legitimate bugs/security/design violations, and re-run `npx vitest run && npm run build`.

- [ ] **Step 4: Live browser smoke test (Desktop 1280px & Mobile 390px)**

Verify end-to-end: Home → `/lessons/s1-01` Steps 1–5 (audio `1.0x`/`0.75x`, `TutorDrawer`, Writing & Speaking fallback/AI) → complete lesson → `/flashcards` (verify auto-seeded cards, flip, rate, add card) → `/roadmap` (4 stages & 50 topics).

- [ ] **Step 5: Commit any polish fixes**

```bash
git status
git add -A
git commit -m "fix: resolve code review, design-system audit, and smoke test findings"
```
