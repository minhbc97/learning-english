import { describe, it, expect, vi, beforeEach } from 'vitest';
import { createDb, ensureSchema, type AppDb } from '@/db';
import { aiUsageLogs } from '@/db/schema';
import { createUserRepository } from '@/repositories/userRepository';
import { createAiUsageRepository } from '@/repositories/aiUsageRepository';
import { AI_CONFIG, APP_DEFAULTS } from '@/config/constants';
import { VI_COPY } from '@/copy/vi';
import { AiUnavailableError } from '@/domain/errors';
import {
  stripJsonFence,
  WritingEvaluationSchema,
  SpeakingEvaluationSchema,
  GeneratedCardSchema,
  MnemonicResultSchema,
  TutorReplySchema,
} from '@/providers/ai/schemas';
import { buildTutorPrompt, buildSpeakingEvalPrompt } from '@/providers/ai/prompts';
import {
  createGeminiAiProvider,
  createGoogleGenAiClient,
  type GeminiGenerateClient,
} from '@/providers/ai/provider';
import { runTrackedAiCall } from '@/providers/ai';

describe('AI Provider, Prompts, Zod Fallbacks & Usage Logging', () => {
  let db: AppDb;
  let userId: string;

  beforeEach(async () => {
    db = createDb(':memory:');
    await ensureSchema(db);
    const userRepo = createUserRepository(db);
    const owner = await userRepo.ensureOwnerUser();
    userId = owner.id;
  });

  describe('stripJsonFence & prompt builders', () => {
    it('strips markdown json code fences cleanly', () => {
      const fenced = '```json\n{"isGood": true}\n```';
      expect(stripJsonFence(fenced)).toBe('{"isGood": true}');

      const plainFenced = '```\n{"replyVi": "Chào bạn"}\n```';
      expect(stripJsonFence(plainFenced)).toBe('{"replyVi": "Chào bạn"}');
    });

    it('slices tutor history to AI_CONFIG.MAX_TUTOR_HISTORY_TO_MODEL most recent messages', () => {
      const history = Array.from({ length: AI_CONFIG.MAX_TUTOR_HISTORY_TO_MODEL + 4 }, (_, i) => ({
        role: (i % 2 === 0 ? 'user' : 'assistant') as 'user' | 'assistant',
        content: `Tin nhắn số ${i + 1}`,
      }));

      const built = buildTutorPrompt({
        lessonTitle: 'Unit 1: Present Tense',
        stepLabel: 'Ngữ pháp',
        itemContext: 'She works at a café.',
        history,
        message: 'Vì sao phải thêm s ở works?',
      });

      expect(built.prompt).not.toContain('Tin nhắn số 1\n');
      expect(built.prompt).not.toContain('Tin nhắn số 4');
      expect(built.prompt).toContain(`Tin nhắn số ${AI_CONFIG.MAX_TUTOR_HISTORY_TO_MODEL + 4}`);
      expect(built.prompt).toContain('Tin nhắn số 5');
    });

    it('instructs speaking evaluation to limit tips to AI_CONFIG.MAX_SPEAKING_TIPS and focus on stress & final consonants', () => {
      const built = buildSpeakingEvalPrompt({
        targetText: 'She works at a coffee shop.',
        taskType: 'read_aloud',
        audioBase64: 'AAAA',
        mimeType: 'audio/webm',
      });

      expect(built.systemInstruction).toContain(String(AI_CONFIG.MAX_SPEAKING_TIPS));
      expect(built.systemInstruction.toLowerCase()).toContain('trọng âm');
      expect(built.systemInstruction.toLowerCase()).toContain('âm cuối');
    });
  });

  describe('Review Focus #4: Markdown-fenced JSON parsing & ok usage logging', () => {
    it('parses markdown-fenced JSON from Gemini and records status ok with token counts in ai_usage_logs', async () => {
      const mockClient: GeminiGenerateClient = {
        generateContent: vi.fn().mockResolvedValue({
          text: [
            '```json',
            JSON.stringify({
              isGood: true,
              praiseVi: 'Bạn dùng thì hiện tại đơn rất chuẩn rồi!',
              correctedSentence: 'She works at a small office near my house.',
              tipsVi: [
                'Nhớ thêm mạo từ "a" trước danh từ đếm được số ít "small office".',
                'Câu đã dùng đúng đuôi -s ở động từ "works".',
                'Mẹo dư thứ 3 phải bị cắt theo AI_CONFIG.MAX_WRITING_TIPS.',
              ],
            }),
            '```',
          ].join('\n'),
          promptTokens: 142,
          outputTokens: 68,
        }),
      };

      const provider = createGeminiAiProvider(mockClient, 'gemini-2.5-flash');
      const usageRepo = createAiUsageRepository(db);

      const result = await runTrackedAiCall(usageRepo, userId, 'writing', () =>
        provider.evaluateWriting({
          prompt: 'Viết 1 câu mô tả nơi làm việc của một người bạn.',
          requiredKeywords: ['works', 'office'],
          userSentence: 'She works at small office near my house.',
          cefrLevel: APP_DEFAULTS.DEFAULT_CEFR_LEVEL,
        })
      );

      expect(WritingEvaluationSchema.parse(result)).toEqual({
        isGood: true,
        praiseVi: 'Bạn dùng thì hiện tại đơn rất chuẩn rồi!',
        correctedSentence: 'She works at a small office near my house.',
        tipsVi: [
          'Nhớ thêm mạo từ "a" trước danh từ đếm được số ít "small office".',
          'Câu đã dùng đúng đuôi -s ở động từ "works".',
        ],
      });
      expect(result.tipsVi.length).toBeLessThanOrEqual(AI_CONFIG.MAX_WRITING_TIPS);

      const logs = await db.select().from(aiUsageLogs);
      expect(logs).toHaveLength(1);
      expect(logs[0]).toMatchObject({
        userId,
        feature: 'writing',
        model: 'gemini-2.5-flash',
        promptTokens: 142,
        outputTokens: 68,
        status: 'ok',
      });
    });

    it('passes inline audio to Gemini for evaluateSpeaking and caps tipsVi at AI_CONFIG.MAX_SPEAKING_TIPS', async () => {
      const generateContent = vi.fn().mockResolvedValue({
        text: '```json\n{"transcript":"She work at a cafe","clarityLevel":"good","praiseVi":"Giọng bạn rõ ràng, dễ nghe!","tipsVi":["Nhấn trọng âm vào ca-FE.","Bật nhẹ âm cuối /s/ ở từ works.","Mẹo thứ 3 không được giữ lại."]}\n```',
        promptTokens: 310,
        outputTokens: 75,
      });

      const provider = createGeminiAiProvider({ generateContent }, 'gemini-2.5-flash');
      const usageRepo = createAiUsageRepository(db);

      const result = await runTrackedAiCall(usageRepo, userId, 'speaking', () =>
        provider.evaluateSpeaking({
          targetText: 'She works at a café.',
          taskType: 'read_aloud',
          audioBase64: 'UklGRg==',
          mimeType: 'audio/webm;codecs=opus',
        })
      );

      expect(generateContent).toHaveBeenCalledWith(
        expect.objectContaining({
          model: 'gemini-2.5-flash',
          inlineData: {
            data: 'UklGRg==',
            mimeType: 'audio/webm;codecs=opus',
          },
        })
      );
      expect(SpeakingEvaluationSchema.parse(result).tipsVi).toHaveLength(
        AI_CONFIG.MAX_SPEAKING_TIPS
      );
      expect(result.clarityLevel).toBe('good');
    });
  });

  describe('Review Focus #4: Malformed plain-text graceful fallback', () => {
    it('falls back safely to valid structured responses when Gemini returns plain text or broken JSON', async () => {
      const plainTextClient: GeminiGenerateClient = {
        generateContent: vi
          .fn()
          .mockResolvedValueOnce({
            text: 'Câu này khá tự nhiên rồi, bạn chỉ cần thêm "a" trước "coffee shop" nhé.',
            promptTokens: 90,
            outputTokens: 25,
          })
          .mockResolvedValueOnce({
            text: '{ "transcript": "She works", "clarityLevel": ',
            promptTokens: 110,
            outputTokens: 12,
          })
          .mockResolvedValueOnce({
            text: 'cuộc hẹn công việc (không phải JSON)',
            promptTokens: 60,
            outputTokens: 15,
          })
          .mockResolvedValueOnce({
            text: 'Hãy nhớ "appointment" có chữ "point" — chấm một điểm hẹn trên lịch!',
            promptTokens: 50,
            outputTokens: 20,
          })
          .mockResolvedValueOnce({
            text: 'Với ngôi he/she/it ở thì hiện tại đơn, bạn thêm -s vào động từ nhé.',
            promptTokens: 70,
            outputTokens: 19,
          }),
      };

      const provider = createGeminiAiProvider(plainTextClient, 'gemini-2.5-flash');

      const writing = await provider.evaluateWriting({
        prompt: 'Viết 1 câu với works và coffee shop',
        requiredKeywords: ['works', 'coffee shop'],
        userSentence: 'She works at coffee shop.',
      });
      expect(() => WritingEvaluationSchema.parse(writing.data)).not.toThrow();
      expect(writing.data.praiseVi).toContain('coffee shop');
      expect(writing.data.correctedSentence).toBe('She works at coffee shop.');

      const speaking = await provider.evaluateSpeaking({
        targetText: 'She works at a coffee shop.',
        taskType: 'read_aloud',
        audioBase64: 'AAAA',
        mimeType: 'audio/webm',
      });
      expect(() => SpeakingEvaluationSchema.parse(speaking.data)).not.toThrow();
      expect(speaking.data.praiseVi).not.toContain('{ "transcript"');

      const card = await provider.generateCard({ termEn: 'appointment' });
      expect(() => GeneratedCardSchema.parse(card.data)).not.toThrow();
      expect(card.data.frontEn).toBe('appointment');
      expect(card.data.cefrLevel).toBe(APP_DEFAULTS.DEFAULT_CEFR_LEVEL);

      const mnemonic = await provider.generateMnemonic({
        frontEn: 'appointment',
        backVi: 'cuộc hẹn',
      });
      expect(() => MnemonicResultSchema.parse(mnemonic.data)).not.toThrow();
      expect(mnemonic.data.mnemonicVi).toContain('point');

      const tutor = await provider.tutorChat({
        lessonTitle: 'Unit 1: Present Tense',
        stepLabel: 'Ngữ pháp',
        history: [],
        message: 'Khi nào thêm s?',
      });
      expect(() => TutorReplySchema.parse(tutor.data)).not.toThrow();
      expect(tutor.data.replyVi).toContain('he/she/it');
    });

    it('sanitizes truncated fenced JSON without leaking raw JSON and filters empty tipsVi items', async () => {
      const truncatedClient: GeminiGenerateClient = {
        generateContent: vi.fn().mockResolvedValue({
          text: '```json\n{"transcript": "She works", "praiseVi": "Tốt',
        }),
      };
      const truncatedProvider = createGeminiAiProvider(truncatedClient, 'gemini-2.5-flash');
      const fallbackRes = await truncatedProvider.evaluateSpeaking({
        targetText: 'She works at an office.',
        taskType: 'read_aloud',
        audioBase64: 'AAAA',
        mimeType: 'audio/webm',
      });
      expect(fallbackRes.data.praiseVi).not.toContain('```');
      expect(fallbackRes.data.praiseVi).not.toContain('{"');

      const emptyTipsClient: GeminiGenerateClient = {
        generateContent: vi.fn().mockResolvedValue({
          text: JSON.stringify({
            isGood: true,
            praiseVi: 'Câu rất ổn!',
            correctedSentence: 'I order lunch early.',
            tipsVi: ['Giữ nguyên thứ tự từ này nhé.', '   ', ''],
          }),
        }),
      };
      const tipsProvider = createGeminiAiProvider(emptyTipsClient, 'gemini-2.5-flash');
      const tipsRes = await tipsProvider.evaluateWriting({
        prompt: 'Viết câu đặt bữa trưa',
        requiredKeywords: ['order', 'lunch'],
        userSentence: 'I order lunch early.',
        cefrLevel: 'A1',
      });
      expect(tipsRes.data.isGood).toBe(true);
      expect(tipsRes.data.praiseVi).toBe('Câu rất ổn!');
      expect(tipsRes.data.tipsVi).toEqual(['Giữ nguyên thứ tự từ này nhé.']);
    });
  });

  describe('Review Focus #4: Upstream 429 RESOURCE_EXHAUSTED & missing API key', () => {
    it('throws AiUnavailableError and logs status error when Gemini throws 429 RESOURCE_EXHAUSTED', async () => {
      const rateLimitedClient: GeminiGenerateClient = {
        generateContent: vi
          .fn()
          .mockRejectedValue(new Error('429 RESOURCE_EXHAUSTED: Quota exceeded for model')),
      };

      const provider = createGeminiAiProvider(rateLimitedClient, 'gemini-2.5-flash');
      const usageRepo = createAiUsageRepository(db);

      const callPromise = runTrackedAiCall(usageRepo, userId, 'speaking', () =>
        provider.evaluateSpeaking({
          targetText: 'I would like to order lunch.',
          taskType: 'read_aloud',
          audioBase64: 'AAAA',
          mimeType: 'audio/webm',
        })
      );

      await expect(callPromise).rejects.toThrow(AiUnavailableError);
      await expect(callPromise).rejects.toMatchObject({
        code: 'AI_UNAVAILABLE',
        statusCode: 503,
        message: VI_COPY.errors.aiUnavailable,
      });

      const logs = await db.select().from(aiUsageLogs);
      expect(logs).toHaveLength(1);
      expect(logs[0]).toMatchObject({
        userId,
        feature: 'speaking',
        status: 'error',
        promptTokens: null,
        outputTokens: null,
      });
    });

    it('throws AiUnavailableError when GoogleGenAI client is created without an API key', async () => {
      const client = createGoogleGenAiClient('');
      const provider = createGeminiAiProvider(client, 'gemini-2.5-flash');

      await expect(provider.generateCard({ termEn: 'invoice' })).rejects.toMatchObject({
        code: 'AI_UNAVAILABLE',
        statusCode: 503,
        message: VI_COPY.errors.aiUnavailable,
      });
    });

    it('falls back to gemini-3.5-flash-lite when configured model returns 404 NOT_FOUND', async () => {
      const generateContent = vi
        .fn()
        .mockRejectedValueOnce(
          Object.assign(
            new Error(
              '{"error":{"code":404,"message":"This model models/gemini-2.5-flash is no longer available to new users.","status":"NOT_FOUND"}}'
            ),
            { status: 404 }
          )
        )
        .mockResolvedValueOnce({
          text: JSON.stringify({ replyVi: 'Chào bạn, dùng thì hiện tại đơn cho thói quen nhé.' }),
          promptTokens: 20,
          outputTokens: 15,
        });

      const provider = createGeminiAiProvider({ generateContent }, 'gemini-2.5-flash');
      const result = await provider.tutorChat({
        lessonTitle: 'Unit 1: Present Tense',
        stepLabel: 'Ngữ pháp',
        history: [],
        message: 'Khi nào dùng hiện tại đơn?',
      });

      expect(generateContent).toHaveBeenCalledTimes(2);
      expect(generateContent.mock.calls[0]?.[0]?.model).toBe('gemini-2.5-flash');
      expect(generateContent.mock.calls[1]?.[0]?.model).toBe('gemini-3.5-flash-lite');
      expect(result.model).toBe('gemini-3.5-flash-lite');
      expect(result.data.replyVi).toContain('hiện tại đơn');
    });

    it('does not fail AI response when usage logging throws a database error', async () => {
      const failingUsageRepo = {
        recordUsage: vi.fn().mockRejectedValue(new Error('SQLITE_BUSY')),
      };

      const data = await runTrackedAiCall(failingUsageRepo, userId, 'tutor', async () => ({
        data: { replyVi: 'Câu này đúng rồi!' },
        model: 'gemini-3.5-flash-lite',
        usage: { promptTokens: 10, outputTokens: 5 },
      }));

      expect(data.replyVi).toBe('Câu này đúng rồi!');
      expect(failingUsageRepo.recordUsage).toHaveBeenCalledTimes(1);
    });
  });
});
