import { AI_CONFIG, APP_DEFAULTS } from '@/config/constants';
import { VI_COPY } from '@/copy/vi';
import type { TutorMessageRow } from '@/db/schema';
import { NotFoundError } from '@/domain/errors';
import { getLocalDateKey } from '@/domain/srs';
import { runTrackedAiCall } from '@/providers/ai';
import type {
  GenerateCardInput,
  SpeakingEvalInput,
  WritingEvalInput,
} from '@/providers/ai/prompts';
import type { AiTutorProvider } from '@/providers/ai/provider';
import type {
  GeneratedCard,
  SpeakingEvaluation,
  WritingEvaluation,
} from '@/providers/ai/schemas';
import type { AiUsageRepository } from '@/repositories/aiUsageRepository';
import type { ContentRepository } from '@/repositories/contentRepository';
import type { Flashcard, FlashcardRepository } from '@/repositories/flashcardRepository';
import type { StudyLogRepository } from '@/repositories/studyLogRepository';
import type { TutorMessageRepository } from '@/repositories/tutorMessageRepository';
import type { UserRepository } from '@/repositories/userRepository';

export interface AiServiceDeps {
  aiProvider: AiTutorProvider;
  aiUsageRepo: AiUsageRepository;
  contentRepo: ContentRepository;
  userRepo: UserRepository;
  tutorMessageRepo: TutorMessageRepository;
  flashcardRepo: FlashcardRepository;
  studyLogRepo: StudyLogRepository;
}

export interface ChatWithTutorInput {
  lessonId: string;
  trackId?: string;
  stepLabel: string;
  itemContext?: string;
  message: string;
}

export interface ChatWithTutorResult {
  replyVi: string;
  userMessage: TutorMessageRow;
  assistantMessage: TutorMessageRow;
}

export interface EvaluateWritingServiceInput extends WritingEvalInput {
  dateKey?: string | null;
}

export interface EvaluateSpeakingServiceInput extends SpeakingEvalInput {
  dateKey?: string | null;
}

export interface GenerateCardMnemonicResult {
  card: Flashcard;
  mnemonicVi: string;
}

export interface AiService {
  chatWithTutor(
    userId: string,
    input: ChatWithTutorInput,
    nowMs?: number
  ): Promise<ChatWithTutorResult>;
  evaluateWriting(
    userId: string,
    input: EvaluateWritingServiceInput,
    nowMs?: number
  ): Promise<WritingEvaluation>;
  evaluateSpeaking(
    userId: string,
    input: EvaluateSpeakingServiceInput,
    nowMs?: number
  ): Promise<SpeakingEvaluation>;
  generateCard(userId: string, input: GenerateCardInput): Promise<GeneratedCard>;
  generateCardMnemonic(userId: string, cardId: string): Promise<GenerateCardMnemonicResult>;
}

async function ensureUserIfOwner(userRepo: UserRepository, userId: string): Promise<void> {
  if (userId !== APP_DEFAULTS.OWNER_USER_ID) {
    return;
  }
  const existing = await userRepo.findById(userId);
  if (!existing) {
    await userRepo.ensureOwnerUser();
  }
}

export function createAiService(deps: AiServiceDeps): AiService {
  return {
    async chatWithTutor(
      userId: string,
      input: ChatWithTutorInput,
      nowMs = Date.now()
    ): Promise<ChatWithTutorResult> {
      const trackId = input.trackId ?? APP_DEFAULTS.TRACK_ID;
      const lesson = deps.contentRepo.getLessonById(input.lessonId, trackId);
      if (!lesson) {
        throw new NotFoundError(VI_COPY.errors.notFound);
      }

      await ensureUserIfOwner(deps.userRepo, userId);

      const recentRows = await deps.tutorMessageRepo.listRecent(
        userId,
        input.lessonId,
        AI_CONFIG.MAX_TUTOR_HISTORY_TO_MODEL
      );
      const trimmedMessage = input.message.trim();

      const reply = await runTrackedAiCall(
        deps.aiUsageRepo,
        userId,
        'tutor',
        () =>
          deps.aiProvider.tutorChat({
            lessonTitle: `${lesson.unitLabel}: ${lesson.titleVi}`,
            stepLabel: input.stepLabel,
            itemContext: input.itemContext,
            history: recentRows.map((row) => ({
              role: row.role,
              content: row.content,
            })),
            message: trimmedMessage,
          }),
        deps.aiProvider.model
      );

      const [userMessage, assistantMessage] = await deps.tutorMessageRepo.appendMessages([
        {
          userId,
          lessonId: input.lessonId,
          role: 'user',
          content: trimmedMessage,
          createdAt: nowMs,
        },
        {
          userId,
          lessonId: input.lessonId,
          role: 'assistant',
          content: reply.replyVi,
          createdAt: nowMs + 1,
        },
      ]);

      return {
        replyVi: reply.replyVi,
        userMessage,
        assistantMessage,
      };
    },

    async evaluateWriting(
      userId: string,
      input: EvaluateWritingServiceInput,
      nowMs = Date.now()
    ): Promise<WritingEvaluation> {
      await ensureUserIfOwner(deps.userRepo, userId);

      const evaluation = await runTrackedAiCall(
        deps.aiUsageRepo,
        userId,
        'writing',
        () =>
          deps.aiProvider.evaluateWriting({
            prompt: input.prompt,
            requiredKeywords: input.requiredKeywords,
            userSentence: input.userSentence,
            cefrLevel: input.cefrLevel,
          }),
        deps.aiProvider.model
      );

      const dateKey = getLocalDateKey(nowMs, input.dateKey);
      await deps.studyLogRepo.incrementMetric(userId, dateKey, 'writingAttempts', 1);

      return evaluation;
    },

    async evaluateSpeaking(
      userId: string,
      input: EvaluateSpeakingServiceInput,
      nowMs = Date.now()
    ): Promise<SpeakingEvaluation> {
      await ensureUserIfOwner(deps.userRepo, userId);

      const evaluation = await runTrackedAiCall(
        deps.aiUsageRepo,
        userId,
        'speaking',
        () =>
          deps.aiProvider.evaluateSpeaking({
            targetText: input.targetText,
            taskType: input.taskType,
            audioBase64: input.audioBase64,
            mimeType: input.mimeType,
            contextPrompt: input.contextPrompt,
          }),
        deps.aiProvider.model
      );

      const dateKey = getLocalDateKey(nowMs, input.dateKey);
      await deps.studyLogRepo.incrementMetric(userId, dateKey, 'speakingAttempts', 1);

      return evaluation;
    },

    async generateCard(userId: string, input: GenerateCardInput): Promise<GeneratedCard> {
      await ensureUserIfOwner(deps.userRepo, userId);

      return runTrackedAiCall(
        deps.aiUsageRepo,
        userId,
        'generate_card',
        () => deps.aiProvider.generateCard({ termEn: input.termEn }),
        deps.aiProvider.model
      );
    },

    async generateCardMnemonic(
      userId: string,
      cardId: string
    ): Promise<GenerateCardMnemonicResult> {
      const existing = await deps.flashcardRepo.findById(userId, cardId);
      if (!existing) {
        throw new NotFoundError(VI_COPY.errors.notFound);
      }

      const result = await runTrackedAiCall(
        deps.aiUsageRepo,
        userId,
        'mnemonic',
        () =>
          deps.aiProvider.generateMnemonic({
            frontEn: existing.frontEn,
            backVi: existing.backVi,
            phonetic: existing.phonetic,
            stressGuide: existing.stressGuide,
            exampleEn: existing.exampleEn,
          }),
        deps.aiProvider.model
      );

      const updated = await deps.flashcardRepo.update(userId, cardId, {
        mnemonicVi: result.mnemonicVi,
      });
      if (!updated) {
        throw new NotFoundError(VI_COPY.errors.notFound);
      }

      return {
        card: updated,
        mnemonicVi: result.mnemonicVi,
      };
    },
  };
}
