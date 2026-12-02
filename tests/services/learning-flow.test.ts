import { describe, it, expect, vi, beforeEach } from 'vitest';
import { createDb, ensureSchema, type AppDb } from '@/db';
import { aiUsageLogs } from '@/db/schema';
import { AI_CONFIG, APP_DEFAULTS } from '@/config/constants';
import { contentRepository, type ContentRepository } from '@/repositories/contentRepository';
import { createStudyLogRepository } from '@/repositories/studyLogRepository';
import { NotFoundError } from '@/domain/errors';
import type { AiTutorProvider } from '@/providers/ai/provider';
import { createAppServices } from '@/services';

function createMockAiProvider(): AiTutorProvider {
  return {
    model: 'gemini-2.5-flash-test',
    tutorChat: vi.fn().mockResolvedValue({
      data: { replyVi: 'Với ngôi he/she/it ở thì hiện tại đơn, bạn thêm -s vào động từ nhé.' },
      model: 'gemini-2.5-flash-test',
      usage: { promptTokens: 100, outputTokens: 40 },
    }),
    evaluateWriting: vi.fn().mockResolvedValue({
      data: {
        isGood: true,
        praiseVi: 'Bạn đặt câu rất tự nhiên!',
        correctedSentence: 'She works at an office near my home.',
        tipsVi: ['Chú ý mạo từ "an" trước "office" nhé.'],
      },
      model: 'gemini-2.5-flash-test',
      usage: { promptTokens: 120, outputTokens: 55 },
    }),
    evaluateSpeaking: vi.fn().mockResolvedValue({
      data: {
        transcript: 'She works at an office.',
        clarityLevel: 'great',
        praiseVi: 'Giọng bạn rõ ràng và nhấn trọng âm tốt!',
        tipsVi: ['Bật nhẹ âm cuối /s/ ở từ works nhé.'],
      },
      model: 'gemini-2.5-flash-test',
      usage: { promptTokens: 200, outputTokens: 60 },
    }),
    generateCard: vi.fn().mockResolvedValue({
      data: {
        frontEn: 'invoice',
        backVi: 'hóa đơn',
        phonetic: '/ˈɪn.vɔɪs/',
        stressGuide: 'IN-voice',
        exampleEn: 'Please send the invoice by Friday.',
        exampleVi: 'Vui lòng gửi hóa đơn trước thứ Sáu.',
        cefrLevel: 'A2',
        tags: ['TOEIC', 'Office'],
      },
      model: 'gemini-2.5-flash-test',
      usage: { promptTokens: 80, outputTokens: 50 },
    }),
    generateMnemonic: vi.fn().mockResolvedValue({
      data: {
        mnemonicVi: 'Hãy nhớ "invoice" có chữ "voice" — hóa đơn lên tiếng nhắc thanh toán!',
      },
      model: 'gemini-2.5-flash-test',
      usage: { promptTokens: 70, outputTokens: 35 },
    }),
  };
}

describe('Task 6: Repositories & Domain Services Learning Flow', () => {
  let db: AppDb;
  let mockAiProvider: AiTutorProvider;
  const userId = APP_DEFAULTS.OWNER_USER_ID;
  const fixedNowMs = Date.UTC(2026, 11, 1, 3, 0, 0); // 2026-12-01 10:00 UTC+7

  beforeEach(async () => {
    db = createDb(':memory:');
    await ensureSchema(db);
    mockAiProvider = createMockAiProvider();
  });

  describe('Review Focus #3: Lesson completion, vocab seeding & idempotency', () => {
    it('completing s0-01 seeds all vocab items once and logs 1 study day; re-completing seeds 0 new cards', async () => {
      const services = createAppServices(db, { aiProvider: mockAiProvider });
      const lesson = contentRepository.getLessonById('s0-01');
      expect(lesson).toBeDefined();
      expect(lesson?.kind).toBe('lesson');
      const expectedVocabCount = lesson?.kind === 'lesson' ? lesson.vocab.length : 0;
      expect(expectedVocabCount).toBeGreaterThan(0);

      const firstResult = await services.lessonService.updateLessonProgress(
        userId,
        's0-01',
        { status: 'completed', currentStep: AI_CONFIG.LESSON_TOTAL_STEPS, dateKey: '2026-12-01' },
        fixedNowMs
      );

      expect(firstResult.progress.status).toBe('completed');
      expect(firstResult.progress.completedAt).toBe(fixedNowMs);
      expect(firstResult.seededCardsCount).toBe(expectedVocabCount);

      const seededCards = await services.flashcardService.listFlashcards(userId, 'lesson', fixedNowMs);
      expect(seededCards).toHaveLength(expectedVocabCount);
      expect(seededCards.every((card) => card.sourceLessonId === 's0-01')).toBe(true);
      expect(seededCards.every((card) => card.nextReviewAt === fixedNowMs)).toBe(true);

      const summaryAfterFirst = await services.dashboardService.getDashboardSummary(
        userId,
        APP_DEFAULTS.TRACK_ID,
        fixedNowMs
      );
      expect(summaryAfterFirst.completedLessonsCount).toBe(1);
      expect(summaryAfterFirst.dueCardsCount).toBe(expectedVocabCount);
      expect(summaryAfterFirst.studyDaysCount).toBe(1);

      const secondResult = await services.lessonService.updateLessonProgress(
        userId,
        's0-01',
        { status: 'completed', currentStep: AI_CONFIG.LESSON_TOTAL_STEPS, dateKey: '2026-12-01' },
        fixedNowMs + 60_000
      );

      expect(secondResult.seededCardsCount).toBe(0);
      const allCardsAfterSecond = await services.flashcardService.listFlashcards(
        userId,
        'all',
        fixedNowMs + 60_000
      );
      expect(allCardsAfterSecond).toHaveLength(expectedVocabCount);

      const summaryAfterSecond = await services.dashboardService.getDashboardSummary(
        userId,
        APP_DEFAULTS.TRACK_ID,
        fixedNowMs + 60_000
      );
      expect(summaryAfterSecond.studyDaysCount).toBe(1);

      // Reviewing an already-completed lesson must never downgrade status back to in_progress
      const reviewStepResult = await services.lessonService.updateLessonProgress(
        userId,
        's0-01',
        { status: 'in_progress', currentStep: 2, dateKey: '2026-12-01' },
        fixedNowMs + 120_000
      );
      expect(reviewStepResult.progress.status).toBe('completed');
      expect(reviewStepResult.progress.completedAt).toBe(fixedNowMs);

      const summaryAfterReview = await services.dashboardService.getDashboardSummary(
        userId,
        APP_DEFAULTS.TRACK_ID,
        fixedNowMs + 120_000
      );
      expect(summaryAfterReview.completedLessonsCount).toBe(1);
      expect(summaryAfterReview.recommendedLesson?.id).toBe('s0-02');
    });

    it('getLessonDetail returns lesson, progress, and recent tutorMessages or throws NotFoundError', async () => {
      const services = createAppServices(db, { aiProvider: mockAiProvider });

      await expect(services.lessonService.getLessonDetail(userId, 'missing-lesson')).rejects.toThrow(
        NotFoundError
      );

      await services.lessonService.updateLessonProgress(
        userId,
        's1-01',
        { status: 'in_progress', currentStep: 2 },
        fixedNowMs
      );

      const detail = await services.lessonService.getLessonDetail(userId, 's1-01');
      expect(detail.lesson.id).toBe('s1-01');
      expect(detail.progress?.status).toBe('in_progress');
      expect(detail.progress?.currentStep).toBe(2);
      expect(detail.tutorMessages).toEqual([]);
    });

    it('listLessonsWithProgress reflects in_progress and completed statuses', async () => {
      const services = createAppServices(db, { aiProvider: mockAiProvider });

      await services.lessonService.updateLessonProgress(
        userId,
        's1-01',
        { status: 'completed', currentStep: 5 },
        fixedNowMs
      );
      await services.lessonService.updateLessonProgress(
        userId,
        's1-02',
        { status: 'in_progress', currentStep: 3 },
        fixedNowMs
      );

      const items = await services.lessonService.listLessonsWithProgress(userId);
      const first = items.find((item) => item.lesson.id === 's1-01');
      const second = items.find((item) => item.lesson.id === 's1-02');
      const third = items.find((item) => item.lesson.id === 's1-03');

      expect(first?.status).toBe('completed');
      expect(second?.status).toBe('in_progress');
      expect(second?.currentStep).toBe(3);
      expect(third?.status).toBe('not_started');
    });
  });

  describe('Review Focus #3: Flashcard dedup, CRUD, filtering & SRS review', () => {
    it('prevents duplicate card insertion on case-insensitive match and supports filters/CRUD', async () => {
      const services = createAppServices(db, { aiProvider: mockAiProvider });

      await services.lessonService.updateLessonProgress(
        userId,
        's1-01',
        { status: 'completed', currentStep: 5 },
        fixedNowMs
      );

      const lessonCards = await services.flashcardService.listFlashcards(userId, 'lesson', fixedNowMs);
      const existing = lessonCards[0];
      expect(existing).toBeDefined();

      const dupAttempt = await services.flashcardService.createFlashcard(
        userId,
        {
          frontEn: `  ${existing.frontEn.toUpperCase()}  `,
          backVi: 'Nghĩa khác',
        },
        fixedNowMs
      );

      expect(dupAttempt.created).toBe(false);
      expect(dupAttempt.card.id).toBe(existing.id);

      const createdCustom = await services.flashcardService.createFlashcard(
        userId,
        {
          frontEn: 'deadline',
          backVi: 'hạn chót',
          phonetic: '/ˈded.laɪn/',
          tags: ['Office'],
        },
        fixedNowMs
      );
      expect(createdCustom.created).toBe(true);
      expect(createdCustom.card.nextReviewAt).toBe(fixedNowMs);
      expect(createdCustom.card.tags).toEqual(['Office']);

      const customOnly = await services.flashcardService.listFlashcards(userId, 'custom', fixedNowMs);
      expect(customOnly.map((c) => c.id)).toEqual([createdCustom.card.id]);

      const starredCard = await services.flashcardService.updateFlashcard(
        userId,
        createdCustom.card.id,
        { starred: true, backVi: 'hạn chót hoàn thành' }
      );
      expect(starredCard.starred).toBe(true);
      expect(starredCard.backVi).toBe('hạn chót hoàn thành');

      const starredList = await services.flashcardService.listFlashcards(userId, 'starred', fixedNowMs);
      expect(starredList.map((c) => c.id)).toEqual([createdCustom.card.id]);

      await services.flashcardService.deleteFlashcard(userId, createdCustom.card.id);
      await expect(
        services.flashcardService.updateFlashcard(userId, createdCustom.card.id, { starred: false })
      ).rejects.toThrow(NotFoundError);
      await expect(
        services.flashcardService.deleteFlashcard(userId, createdCustom.card.id)
      ).rejects.toThrow(NotFoundError);
    });

    it('reviewing a card with easy updates intervalDays, pushes nextReviewAt, logs review, and decrements dueCardsCount', async () => {
      const services = createAppServices(db, { aiProvider: mockAiProvider });

      await services.lessonService.updateLessonProgress(
        userId,
        's1-01',
        { status: 'completed', currentStep: 5, dateKey: '2026-12-01' },
        fixedNowMs
      );

      const beforeSummary = await services.dashboardService.getDashboardSummary(
        userId,
        APP_DEFAULTS.TRACK_ID,
        fixedNowMs
      );
      const dueCards = await services.flashcardService.listFlashcards(userId, 'due', fixedNowMs);
      expect(dueCards).toHaveLength(beforeSummary.dueCardsCount);

      const targetCard = dueCards[0];
      const reviewed = await services.flashcardService.reviewFlashcard(
        userId,
        targetCard.id,
        'easy',
        fixedNowMs,
        '2026-12-01'
      );

      expect(reviewed.intervalDays).toBe(1);
      expect(reviewed.repetitions).toBe(1);
      expect(reviewed.nextReviewAt).toBeGreaterThan(fixedNowMs);
      expect(reviewed.lastReviewedAt).toBe(fixedNowMs);

      const afterSummary = await services.dashboardService.getDashboardSummary(
        userId,
        APP_DEFAULTS.TRACK_ID,
        fixedNowMs
      );
      expect(afterSummary.dueCardsCount).toBe(beforeSummary.dueCardsCount - 1);

      const studyLogRepo = createStudyLogRepository(db);
      const todayLog = await studyLogRepo.findByUserAndDate(userId, '2026-12-01');
      expect(todayLog?.cardsReviewed).toBe(1);
    });
  });

  describe('Review Focus #3: Dynamic Dashboard summary', () => {
    it('computes totalStageLessons dynamically from ContentRepository and prioritizes in_progress lesson', async () => {
      const stage1Lessons = contentRepository.listLessons(APP_DEFAULTS.TRACK_ID, 'stage-1');
      const subsetLessons = stage1Lessons.slice(0, 3);
      const originalStage1 = contentRepository.listStages(APP_DEFAULTS.TRACK_ID)[0];

      const customContentRepo: ContentRepository = {
        getTrack: () => contentRepository.getTrack(APP_DEFAULTS.TRACK_ID),
        listStages: () => [
          {
            ...originalStage1,
            lessons: originalStage1.lessons.slice(0, 3),
          },
        ],
        listLessons: () => subsetLessons,
        getLessonById: (id) => subsetLessons.find((l) => l.id === id),
        listVocabTopics: () => [],
        listIpaSounds: () => [],
        getIpaSoundsBySymbols: () => [],
      };

      const services = createAppServices(db, {
        contentRepo: customContentRepo,
        aiProvider: mockAiProvider,
      });

      const initialSummary = await services.dashboardService.getDashboardSummary(
        userId,
        APP_DEFAULTS.TRACK_ID,
        fixedNowMs
      );
      expect(initialSummary.totalStageLessons).toBe(3);
      expect(initialSummary.recommendedLesson?.id).toBe(subsetLessons[0].id);
      expect(initialSummary.recommendedStatus).toBe('not_started');

      await services.lessonService.updateLessonProgress(
        userId,
        subsetLessons[1].id,
        { status: 'in_progress', currentStep: 2 },
        fixedNowMs
      );

      const inProgressSummary = await services.dashboardService.getDashboardSummary(
        userId,
        APP_DEFAULTS.TRACK_ID,
        fixedNowMs
      );
      expect(inProgressSummary.recommendedLesson?.id).toBe(subsetLessons[1].id);
      expect(inProgressSummary.recommendedStatus).toBe('in_progress');
    });
  });

  describe('AI Service: tutor chat persistence, writing/speaking logs, card & mnemonic generation', () => {
    it('persists tutor chat history, tracks AI usage, and returns recent history via getLessonDetail', async () => {
      const services = createAppServices(db, { aiProvider: mockAiProvider });

      const firstTurn = await services.aiService.chatWithTutor(
        userId,
        {
          lessonId: 's1-01',
          stepLabel: 'Ngữ pháp',
          itemContext: 'She works at a café.',
          message: 'Vì sao động từ works có đuôi s?',
        },
        fixedNowMs
      );

      expect(firstTurn.replyVi).toContain('he/she/it');
      expect(firstTurn.userMessage.role).toBe('user');
      expect(firstTurn.assistantMessage.role).toBe('assistant');

      await services.aiService.chatWithTutor(
        userId,
        {
          lessonId: 's1-01',
          stepLabel: 'Ngữ pháp',
          message: 'Cho mình thêm 1 ví dụ nữa nhé.',
        },
        fixedNowMs + 5000
      );

      expect(mockAiProvider.tutorChat).toHaveBeenLastCalledWith(
        expect.objectContaining({
          history: [
            { role: 'user', content: 'Vì sao động từ works có đuôi s?' },
            { role: 'assistant', content: firstTurn.replyVi },
          ],
        })
      );

      const detail = await services.lessonService.getLessonDetail(userId, 's1-01');
      expect(detail.tutorMessages).toHaveLength(4);
      expect(detail.tutorMessages[0].role).toBe('user');
      expect(detail.tutorMessages[3].role).toBe('assistant');

      const usageRows = await db.select().from(aiUsageLogs);
      expect(usageRows.filter((row) => row.feature === 'tutor')).toHaveLength(2);
    });

    it('evaluates writing & speaking with study log increments, generates cards, and saves card mnemonics', async () => {
      const services = createAppServices(db, { aiProvider: mockAiProvider });

      const writing = await services.aiService.evaluateWriting(
        userId,
        {
          prompt: 'Viết 1 câu với works và office',
          requiredKeywords: ['works', 'office'],
          userSentence: 'She works at an office.',
          dateKey: '2026-12-01',
        },
        fixedNowMs
      );
      expect(writing.isGood).toBe(true);

      const speaking = await services.aiService.evaluateSpeaking(
        userId,
        {
          targetText: 'She works at an office.',
          taskType: 'read_aloud',
          audioBase64: 'UklGRg==',
          mimeType: 'audio/webm',
          dateKey: '2026-12-01',
        },
        fixedNowMs
      );
      expect(speaking.clarityLevel).toBe('great');

      const generated = await services.aiService.generateCard(userId, { termEn: 'invoice' });
      expect(generated.frontEn).toBe('invoice');

      const { card } = await services.flashcardService.createFlashcard(
        userId,
        {
          frontEn: generated.frontEn,
          backVi: generated.backVi,
          phonetic: generated.phonetic,
          stressGuide: generated.stressGuide,
          exampleEn: generated.exampleEn,
          exampleVi: generated.exampleVi,
        },
        fixedNowMs
      );

      const mnemonicResult = await services.aiService.generateCardMnemonic(userId, card.id);
      expect(mnemonicResult.mnemonicVi).toContain('voice');
      expect(mnemonicResult.card.mnemonicVi).toBe(mnemonicResult.mnemonicVi);

      await expect(
        services.aiService.generateCardMnemonic(userId, 'non-existent-card')
      ).rejects.toThrow(NotFoundError);

      const studyLogRepo = createStudyLogRepository(db);
      const log = await studyLogRepo.findByUserAndDate(userId, '2026-12-01');
      expect(log?.writingAttempts).toBe(1);
      expect(log?.speakingAttempts).toBe(1);
    });
  });
});
