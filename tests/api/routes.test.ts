import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AI_CONFIG, APP_DEFAULTS, AUDIO_LIMITS, AUTH_CONFIG } from '@/config/constants';
import { VI_COPY } from '@/copy/vi';
import { createDb, ensureSchema } from '@/db';
import type { AiTutorProvider } from '@/providers/ai/provider';
import { getAuthProvider } from '@/providers/auth';
import { createAppServices, type AppServices } from '@/services';

let activeServices: AppServices;

vi.mock('@/services', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/services')>();
  return {
    ...actual,
    getAppServices: vi.fn(async () => activeServices),
  };
});

import { GET as getDashboard } from '@/app/api/dashboard/route';
import { GET as getLessons } from '@/app/api/lessons/route';
import { GET as getLessonById } from '@/app/api/lessons/[id]/route';
import { POST as postLessonProgress } from '@/app/api/lessons/[id]/progress/route';
import { GET as getFlashcards, POST as postFlashcard } from '@/app/api/flashcards/route';
import {
  DELETE as deleteFlashcard,
  PATCH as patchFlashcard,
} from '@/app/api/flashcards/[id]/route';
import { POST as postFlashcardReview } from '@/app/api/flashcards/[id]/review/route';
import { POST as postAiTutor } from '@/app/api/ai/tutor/route';
import { POST as postEvaluateWriting } from '@/app/api/ai/evaluate-writing/route';
import { POST as postEvaluateSpeaking } from '@/app/api/ai/evaluate-speaking/route';
import { POST as postGenerateCard } from '@/app/api/ai/generate-card/route';
import { POST as postMnemonic } from '@/app/api/ai/mnemonic/route';

function createMockAiProvider(): AiTutorProvider {
  return {
    model: 'gemini-2.5-flash-test',
    tutorChat: vi.fn().mockResolvedValue({
      data: { replyVi: 'Ở thì hiện tại đơn, ngôi he/she/it cần thêm đuôi -s nhé.' },
      model: 'gemini-2.5-flash-test',
      usage: { promptTokens: 90, outputTokens: 35 },
    }),
    evaluateWriting: vi.fn().mockResolvedValue({
      data: {
        isGood: true,
        praiseVi: 'Câu của bạn rõ nghĩa và tự nhiên rồi!',
        correctedSentence: 'She works at an office downtown.',
        tipsVi: ['Giữ nguyên cách dùng thì hiện tại đơn rất tốt.'],
      },
      model: 'gemini-2.5-flash-test',
      usage: { promptTokens: 110, outputTokens: 50 },
    }),
    evaluateSpeaking: vi.fn().mockResolvedValue({
      data: {
        transcript: 'She works at an office.',
        clarityLevel: 'great',
        praiseVi: 'Bạn phát âm rõ và nhịp đọc rất ổn!',
        tipsVi: ['Bật nhẹ âm cuối /s/ ở từ works nhé.'],
      },
      model: 'gemini-2.5-flash-test',
      usage: { promptTokens: 180, outputTokens: 55 },
    }),
    generateCard: vi.fn().mockResolvedValue({
      data: {
        frontEn: 'invoice',
        backVi: 'hóa đơn',
        phonetic: '/ˈɪn.vɔɪs/',
        stressGuide: 'IN-voice',
        exampleEn: 'Please send the invoice today.',
        exampleVi: 'Vui lòng gửi hóa đơn hôm nay.',
        cefrLevel: 'A2',
        tags: ['TOEIC', 'Office'],
      },
      model: 'gemini-2.5-flash-test',
      usage: { promptTokens: 80, outputTokens: 45 },
    }),
    generateMnemonic: vi.fn().mockResolvedValue({
      data: {
        mnemonicVi: 'Nhớ từ "invoice" có "voice" — hóa đơn nhắc nhẹ bạn thanh toán!',
      },
      model: 'gemini-2.5-flash-test',
      usage: { promptTokens: 60, outputTokens: 30 },
    }),
  };
}

function jsonRequest(url: string, method: string, body?: unknown, headers?: HeadersInit): Request {
  return new Request(url, {
    method,
    headers: {
      'content-type': 'application/json',
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
}

function createSpeakingRequest(fields: {
  audio?: File | string | null;
  targetText?: string;
  taskType?: string;
  dateKey?: string;
}): Request {
  const formData = new FormData();
  if (fields.audio !== undefined && fields.audio !== null) {
    formData.append('audio', fields.audio);
  }
  if (fields.targetText !== undefined) {
    formData.append('targetText', fields.targetText);
  }
  if (fields.taskType !== undefined) {
    formData.append('taskType', fields.taskType);
  }
  if (fields.dateKey !== undefined) {
    formData.append('dateKey', fields.dateKey);
  }
  return new Request('http://localhost/api/ai/evaluate-speaking', {
    method: 'POST',
    body: formData,
  });
}

describe('Task 7: API Route Handlers', () => {
  let mockAiProvider: AiTutorProvider;

  beforeEach(async () => {
    vi.stubEnv('APP_PASSCODE', '');
    vi.stubEnv('AUTH_SECRET', 'test-api-routes-secret');
    const db = createDb(':memory:');
    await ensureSchema(db);
    mockAiProvider = createMockAiProvider();
    activeServices = createAppServices(db, { aiProvider: mockAiProvider });
    await activeServices.userRepo.ensureOwnerUser();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  const emptyCtx = { params: Promise.resolve({}) };

  describe('Auth enforcement via withApiHandler', () => {
    it('returns 401 when passcode auth is enabled and cookie is missing, and 200 with valid cookie', async () => {
      vi.stubEnv('APP_PASSCODE', '2468');

      const unauthRes = await getDashboard(new Request('http://localhost/api/dashboard'), emptyCtx);
      expect(unauthRes.status).toBe(401);
      const unauthJson = await unauthRes.json();
      expect(unauthJson).toEqual({
        error: {
          code: 'UNAUTHORIZED',
          message: VI_COPY.errors.unauthorized,
        },
      });

      const token = getAuthProvider().createSessionToken(APP_DEFAULTS.OWNER_USER_ID);
      const authRes = await getDashboard(
        new Request('http://localhost/api/dashboard', {
          headers: {
            cookie: `${AUTH_CONFIG.SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
          },
        }),
        emptyCtx,
      );
      expect(authRes.status).toBe(200);
      const authJson = await authRes.json();
      expect(authJson.data.trackId).toBe(APP_DEFAULTS.TRACK_ID);
    });
  });

  describe('Review Focus #1: POST /api/ai/evaluate-speaking audio guardrails', () => {
    function createDirectFormDataRequest(fields: {
      audio?: File | string | null;
      targetText?: string;
      taskType?: string;
    }): Request {
      const formData = new FormData();
      if (fields.audio !== undefined && fields.audio !== null) {
        formData.append('audio', fields.audio);
      }
      if (fields.targetText !== undefined) {
        formData.append('targetText', fields.targetText);
      }
      if (fields.taskType !== undefined) {
        formData.append('taskType', fields.taskType);
      }
      const req = new Request('http://localhost/api/ai/evaluate-speaking', { method: 'POST' });
      vi.spyOn(req, 'formData').mockResolvedValue(formData);
      return req;
    }

    it('rejects 0-byte audio with 400 VALIDATION_ERROR before reading bytes', async () => {
      const emptyFile = new File([], 'empty.webm', { type: 'audio/webm' });
      const arrayBufferSpy = vi.spyOn(emptyFile, 'arrayBuffer');

      const res = await postEvaluateSpeaking(
        createDirectFormDataRequest({
          audio: emptyFile,
          targetText: 'She works at an office.',
          taskType: 'read_aloud',
        }),
        emptyCtx,
      );

      expect(res.status).toBe(400);
      const body = await res.json();
      expect(body).toEqual({
        error: {
          code: 'VALIDATION_ERROR',
          message: VI_COPY.errors.audioEmpty,
        },
      });
      expect(arrayBufferSpy).not.toHaveBeenCalled();
      expect(mockAiProvider.evaluateSpeaking).not.toHaveBeenCalled();
    });

    it('rejects audio larger than AUDIO_LIMITS.MAX_BYTES with 400 VALIDATION_ERROR before reading bytes', async () => {
      const oversizedBytes = new Uint8Array(AUDIO_LIMITS.MAX_BYTES + 1);
      const bigFile = new File([oversizedBytes], 'too-big.webm', { type: 'audio/webm' });
      const arrayBufferSpy = vi.spyOn(bigFile, 'arrayBuffer');

      const res = await postEvaluateSpeaking(
        createDirectFormDataRequest({
          audio: bigFile,
          targetText: 'She works at an office.',
          taskType: 'read_aloud',
        }),
        emptyCtx,
      );

      expect(res.status).toBe(400);
      const body = await res.json();
      expect(body).toEqual({
        error: {
          code: 'VALIDATION_ERROR',
          message: VI_COPY.errors.audioTooLarge,
        },
      });
      expect(arrayBufferSpy).not.toHaveBeenCalled();
      expect(mockAiProvider.evaluateSpeaking).not.toHaveBeenCalled();
    });

    it('rejects non-audio MIME type (text/plain) with 400 VALIDATION_ERROR before reading bytes', async () => {
      const textFile = new File(['hello world'], 'notes.txt', { type: 'text/plain' });
      const arrayBufferSpy = vi.spyOn(textFile, 'arrayBuffer');

      const res = await postEvaluateSpeaking(
        createDirectFormDataRequest({
          audio: textFile,
          targetText: 'She works at an office.',
          taskType: 'read_aloud',
        }),
        emptyCtx,
      );

      expect(res.status).toBe(400);
      const body = await res.json();
      expect(body).toEqual({
        error: {
          code: 'VALIDATION_ERROR',
          message: VI_COPY.errors.audioInvalidType,
        },
      });
      expect(arrayBufferSpy).not.toHaveBeenCalled();
      expect(mockAiProvider.evaluateSpeaking).not.toHaveBeenCalled();
    });

    it('rejects missing audio or invalid taskType with 400 VALIDATION_ERROR', async () => {
      const noAudioRes = await postEvaluateSpeaking(
        createSpeakingRequest({
          targetText: 'Hello',
          taskType: 'read_aloud',
        }),
        emptyCtx,
      );
      expect(noAudioRes.status).toBe(400);
      expect((await noAudioRes.json()).error.code).toBe('VALIDATION_ERROR');

      const validAudio = new File([new Uint8Array([1, 2, 3, 4])], 'clip.webm', {
        type: 'audio/webm',
      });
      const badTaskRes = await postEvaluateSpeaking(
        createSpeakingRequest({
          audio: validAudio,
          targetText: 'Hello',
          taskType: 'invalid_mode',
        }),
        emptyCtx,
      );
      expect(badTaskRes.status).toBe(400);
      expect((await badTaskRes.json()).error.code).toBe('VALIDATION_ERROR');
    });

    it('accepts valid audio upload, base64 encodes it, and returns 200 evaluation', async () => {
      const bytes = new Uint8Array([82, 73, 70, 70]); // "RIFF"
      const audioFile = new File([bytes], 'clip.webm', { type: 'audio/webm' });

      const res = await postEvaluateSpeaking(
        createSpeakingRequest({
          audio: audioFile,
          targetText: 'She works at an office.',
          taskType: 'read_aloud',
          dateKey: '2026-12-01',
        }),
        emptyCtx,
      );

      expect(res.status).toBe(200);
      const body = await res.json();
      expect(body.data).toMatchObject({
        transcript: 'She works at an office.',
        clarityLevel: 'great',
      });
      expect(mockAiProvider.evaluateSpeaking).toHaveBeenCalledWith(
        expect.objectContaining({
          targetText: 'She works at an office.',
          taskType: 'read_aloud',
          audioBase64: Buffer.from(bytes).toString('base64'),
          mimeType: 'audio/webm',
        }),
      );
    });

    it('normalizes codec-qualified audio/webm;codecs=opus and iOS audio/mp4 before passing to Gemini', async () => {
      const bytes = new Uint8Array([1, 2, 3, 4]);

      const opusFile = new File([bytes], 'clip.webm', { type: 'audio/webm;codecs=opus' });
      const opusRes = await postEvaluateSpeaking(
        createDirectFormDataRequest({
          audio: opusFile,
          targetText: 'She works at an office.',
          taskType: 'read_aloud',
        }),
        emptyCtx,
      );
      expect(opusRes.status).toBe(200);
      expect(mockAiProvider.evaluateSpeaking).toHaveBeenLastCalledWith(
        expect.objectContaining({ mimeType: 'audio/webm' }),
      );

      const iosFile = new File([bytes], 'clip.m4a', { type: 'audio/mp4' });
      const iosRes = await postEvaluateSpeaking(
        createDirectFormDataRequest({
          audio: iosFile,
          targetText: 'She works at an office.',
          taskType: 'read_aloud',
        }),
        emptyCtx,
      );
      expect(iosRes.status).toBe(200);
      expect(mockAiProvider.evaluateSpeaking).toHaveBeenLastCalledWith(
        expect.objectContaining({ mimeType: 'audio/m4a' }),
      );
    });
  });

  describe('Dashboard & Lessons routes', () => {
    it('GET /api/dashboard returns initial dynamic summary', async () => {
      const res = await getDashboard(new Request('http://localhost/api/dashboard'), emptyCtx);
      expect(res.status).toBe(200);
      const { data } = await res.json();
      expect(data.trackId).toBe(APP_DEFAULTS.TRACK_ID);
      expect(data.totalStageLessons).toBeGreaterThan(0);
      expect(data.completedLessonsCount).toBe(0);
      expect(data.dueCardsCount).toBe(0);
    });

    it('GET /api/lessons returns track, lessons, and vocabTopics with optional stageId filter', async () => {
      const res = await getLessons(new Request('http://localhost/api/lessons?stageId=stage-1'), emptyCtx);
      expect(res.status).toBe(200);
      const { data } = await res.json();
      expect(data.track.id).toBe(APP_DEFAULTS.TRACK_ID);
      expect(data.lessons.length).toBeGreaterThan(0);
      expect(data.lessons.every((item: { lesson: { stageId: string } }) => item.lesson.stageId === 'stage-1')).toBe(
        true,
      );
      expect(Array.isArray(data.vocabTopics)).toBe(true);

      const missingTrackRes = await getLessons(
        new Request('http://localhost/api/lessons?trackId=does-not-exist'),
        emptyCtx,
      );
      expect(missingTrackRes.status).toBe(404);
      expect((await missingTrackRes.json()).error.code).toBe('NOT_FOUND');
    });

    it('GET /api/lessons/[id] returns detail or 404 when missing', async () => {
      const okRes = await getLessonById(new Request('http://localhost/api/lessons/s1-01'), {
        params: Promise.resolve({ id: 's1-01' }),
      });
      expect(okRes.status).toBe(200);
      const { data } = await okRes.json();
      expect(data.lesson.id).toBe('s1-01');
      expect(data.progress).toBeNull();
      expect(data.tutorMessages).toEqual([]);

      const notFoundRes = await getLessonById(new Request('http://localhost/api/lessons/nope'), {
        params: Promise.resolve({ id: 'nope' }),
      });
      expect(notFoundRes.status).toBe(404);
      expect((await notFoundRes.json()).error.code).toBe('NOT_FOUND');
    });

    it('POST /api/lessons/s1-01/progress seeds flashcards and makes them appear in GET /api/flashcards?filter=due', async () => {
      const invalidRes = await postLessonProgress(
        jsonRequest('http://localhost/api/lessons/s1-01/progress', 'POST', {
          status: 'completed',
          currentStep: AI_CONFIG.LESSON_TOTAL_STEPS + 1,
        }),
        { params: Promise.resolve({ id: 's1-01' }) },
      );
      expect(invalidRes.status).toBe(400);
      expect((await invalidRes.json()).error.code).toBe('VALIDATION_ERROR');

      const completeRes = await postLessonProgress(
        jsonRequest('http://localhost/api/lessons/s1-01/progress', 'POST', {
          status: 'completed',
          currentStep: AI_CONFIG.LESSON_TOTAL_STEPS,
          dateKey: '2026-12-01',
        }),
        { params: Promise.resolve({ id: 's1-01' }) },
      );
      expect(completeRes.status).toBe(200);
      const completeBody = await completeRes.json();
      expect(completeBody.data.progress.status).toBe('completed');
      expect(completeBody.data.seededCardsCount).toBeGreaterThan(0);

      const seededCount = completeBody.data.seededCardsCount as number;

      const dueRes = await getFlashcards(new Request('http://localhost/api/flashcards?filter=due'), emptyCtx);
      expect(dueRes.status).toBe(200);
      const dueBody = await dueRes.json();
      expect(dueBody.data).toHaveLength(seededCount);

      const defaultDueRes = await getFlashcards(new Request('http://localhost/api/flashcards'), emptyCtx);
      expect(defaultDueRes.status).toBe(200);
      expect((await defaultDueRes.json()).data).toHaveLength(seededCount);

      const dashRes = await getDashboard(new Request('http://localhost/api/dashboard'), emptyCtx);
      const dashBody = await dashRes.json();
      expect(dashBody.data.completedLessonsCount).toBe(1);
      expect(dashBody.data.dueCardsCount).toBe(seededCount);
    });
  });

  describe('Flashcards CRUD & Review routes', () => {
    it('supports create (201/200 dedup), list filter validation, patch, review (400/200), and delete', async () => {
      const badFilterRes = await getFlashcards(
        new Request('http://localhost/api/flashcards?filter=unknown'),
        emptyCtx,
      );
      expect(badFilterRes.status).toBe(400);
      expect((await badFilterRes.json()).error.code).toBe('VALIDATION_ERROR');

      const createRes = await postFlashcard(
        jsonRequest('http://localhost/api/flashcards', 'POST', {
          frontEn: 'deadline',
          backVi: 'hạn chót',
          phonetic: '/ˈded.laɪn/',
          tags: ['Office'],
        }),
        emptyCtx,
      );
      expect(createRes.status).toBe(201);
      const createBody = await createRes.json();
      expect(createBody.data.created).toBe(true);
      const cardId = createBody.data.card.id as string;

      const dupRes = await postFlashcard(
        jsonRequest('http://localhost/api/flashcards', 'POST', {
          frontEn: 'DEADLINE',
          backVi: 'hạn cuối',
        }),
        emptyCtx,
      );
      expect(dupRes.status).toBe(200);
      const dupBody = await dupRes.json();
      expect(dupBody.data.created).toBe(false);
      expect(dupBody.data.card.id).toBe(cardId);

      const patchRes = await patchFlashcard(
        jsonRequest(`http://localhost/api/flashcards/${cardId}`, 'PATCH', {
          starred: true,
          backVi: 'hạn chót công việc',
        }),
        { params: Promise.resolve({ id: cardId }) },
      );
      expect(patchRes.status).toBe(200);
      const patchBody = await patchRes.json();
      expect(patchBody.data.starred).toBe(true);
      expect(patchBody.data.backVi).toBe('hạn chót công việc');

      const badReviewRes = await postFlashcardReview(
        jsonRequest(`http://localhost/api/flashcards/${cardId}/review`, 'POST', {
          rating: 'super_easy',
        }),
        { params: Promise.resolve({ id: cardId }) },
      );
      expect(badReviewRes.status).toBe(400);
      expect((await badReviewRes.json()).error.code).toBe('VALIDATION_ERROR');

      const goodReviewRes = await postFlashcardReview(
        jsonRequest(`http://localhost/api/flashcards/${cardId}/review`, 'POST', {
          rating: 'easy',
          dateKey: '2026-12-01',
          tzOffsetMinutes: APP_DEFAULTS.DEFAULT_TZ_OFFSET_MINUTES,
        }),
        { params: Promise.resolve({ id: cardId }) },
      );
      expect(goodReviewRes.status).toBe(200);
      const reviewBody = await goodReviewRes.json();
      expect(reviewBody.data.intervalDays).toBe(1);
      expect(reviewBody.data.repetitions).toBe(1);

      const delRes = await deleteFlashcard(
        new Request(`http://localhost/api/flashcards/${cardId}`, { method: 'DELETE' }),
        { params: Promise.resolve({ id: cardId }) },
      );
      expect(delRes.status).toBe(200);
      expect(await delRes.json()).toEqual({
        data: { deleted: true, id: cardId },
      });

      const delAgainRes = await deleteFlashcard(
        new Request(`http://localhost/api/flashcards/${cardId}`, { method: 'DELETE' }),
        { params: Promise.resolve({ id: cardId }) },
      );
      expect(delAgainRes.status).toBe(404);
      expect((await delAgainRes.json()).error.code).toBe('NOT_FOUND');
    });
  });

  describe('AI Tutor, Writing, Generate-Card, and Mnemonic routes', () => {
    it('POST /api/ai/tutor returns replyVi & persists tutor messages', async () => {
      const badRes = await postAiTutor(
        jsonRequest('http://localhost/api/ai/tutor', 'POST', {
          lessonId: 's1-01',
          stepLabel: 'Ngữ pháp',
          message: '   ',
        }),
        emptyCtx,
      );
      expect(badRes.status).toBe(400);

      const res = await postAiTutor(
        jsonRequest('http://localhost/api/ai/tutor', 'POST', {
          lessonId: 's1-01',
          stepLabel: 'Ngữ pháp',
          itemContext: 'She works at an office.',
          message: 'Tại sao works lại có s?',
        }),
        emptyCtx,
      );
      expect(res.status).toBe(200);
      const body = await res.json();
      expect(body.data.replyVi).toContain('he/she/it');
      expect(body.data.userMessage.role).toBe('user');
      expect(body.data.assistantMessage.role).toBe('assistant');
    });

    it('POST /api/ai/evaluate-writing validates body and returns evaluation', async () => {
      const badRes = await postEvaluateWriting(
        jsonRequest('http://localhost/api/ai/evaluate-writing', 'POST', {
          prompt: '',
          requiredKeywords: [],
          userSentence: 'Hi',
        }),
        emptyCtx,
      );
      expect(badRes.status).toBe(400);

      const res = await postEvaluateWriting(
        jsonRequest('http://localhost/api/ai/evaluate-writing', 'POST', {
          prompt: 'Viết 1 câu với works và office',
          requiredKeywords: ['works', 'office'],
          userSentence: 'She works at an office.',
          cefrLevel: 'A1',
          dateKey: '2026-12-01',
        }),
        emptyCtx,
      );
      expect(res.status).toBe(200);
      const body = await res.json();
      expect(body.data.isGood).toBe(true);
      expect(body.data.correctedSentence).toBe('She works at an office downtown.');
    });

    it('POST /api/ai/generate-card validates termEn and returns generatedCard', async () => {
      const badRes = await postGenerateCard(
        jsonRequest('http://localhost/api/ai/generate-card', 'POST', { termEn: '' }),
        emptyCtx,
      );
      expect(badRes.status).toBe(400);

      const res = await postGenerateCard(
        jsonRequest('http://localhost/api/ai/generate-card', 'POST', { termEn: 'invoice' }),
        emptyCtx,
      );
      expect(res.status).toBe(200);
      const body = await res.json();
      expect(body.data.frontEn).toBe('invoice');
      expect(body.data.backVi).toBe('hóa đơn');
    });

    it('POST /api/ai/mnemonic generates and saves mnemonic for an existing card, or 404 when missing', async () => {
      const missingRes = await postMnemonic(
        jsonRequest('http://localhost/api/ai/mnemonic', 'POST', { cardId: 'missing-id' }),
        emptyCtx,
      );
      expect(missingRes.status).toBe(404);
      expect((await missingRes.json()).error.code).toBe('NOT_FOUND');

      const createRes = await postFlashcard(
        jsonRequest('http://localhost/api/flashcards', 'POST', {
          frontEn: 'invoice',
          backVi: 'hóa đơn',
        }),
        emptyCtx,
      );
      const { card } = (await createRes.json()).data;

      const res = await postMnemonic(
        jsonRequest('http://localhost/api/ai/mnemonic', 'POST', { cardId: card.id }),
        emptyCtx,
      );
      expect(res.status).toBe(200);
      const body = await res.json();
      expect(body.data.mnemonicVi).toContain('voice');
      expect(body.data.card.mnemonicVi).toBe(body.data.mnemonicVi);
    });
  });
});
