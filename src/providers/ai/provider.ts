import { GoogleGenAI } from '@google/genai';
import { APP_DEFAULTS } from '@/config/constants';
import { VI_COPY } from '@/copy/vi';
import { AiUnavailableError } from '@/domain/errors';
import {
  buildGenerateCardPrompt,
  buildMnemonicPrompt,
  buildSpeakingEvalPrompt,
  buildTutorPrompt,
  buildWritingEvalPrompt,
  type GenerateCardInput,
  type MnemonicInput,
  type SpeakingEvalInput,
  type TutorChatInput,
  type WritingEvalInput,
} from './prompts';
import {
  cleanPlainTextFallback,
  GeneratedCardSchema,
  MnemonicResultSchema,
  parseAiJsonWithFallback,
  SpeakingEvaluationSchema,
  TutorReplySchema,
  WritingEvaluationSchema,
  type GeneratedCard,
  type MnemonicResult,
  type SpeakingEvaluation,
  type TutorReply,
  type WritingEvaluation,
} from './schemas';

export interface GeminiInlineData {
  data: string;
  mimeType: string;
}

export interface GeminiGenerateRequest {
  model: string;
  systemInstruction?: string;
  prompt: string;
  inlineData?: GeminiInlineData;
  expectJson?: boolean;
}

export interface GeminiGenerateResponse {
  text: string;
  promptTokens?: number | null;
  outputTokens?: number | null;
}

export interface GeminiGenerateClient {
  generateContent(request: GeminiGenerateRequest): Promise<GeminiGenerateResponse>;
}

export interface AiTokenUsage {
  promptTokens: number | null;
  outputTokens: number | null;
}

export interface AiCallResult<T> {
  data: T;
  model: string;
  usage: AiTokenUsage;
}

export interface AiTutorProvider {
  readonly model: string;
  tutorChat(input: TutorChatInput): Promise<AiCallResult<TutorReply>>;
  evaluateWriting(input: WritingEvalInput): Promise<AiCallResult<WritingEvaluation>>;
  evaluateSpeaking(input: SpeakingEvalInput): Promise<AiCallResult<SpeakingEvaluation>>;
  generateCard(input: GenerateCardInput): Promise<AiCallResult<GeneratedCard>>;
  generateMnemonic(input: MnemonicInput): Promise<AiCallResult<MnemonicResult>>;
}

export function createGoogleGenAiClient(apiKey: string): GeminiGenerateClient {
  const trimmedKey = apiKey.trim();
  const ai = trimmedKey ? new GoogleGenAI({ apiKey: trimmedKey }) : null;

  return {
    async generateContent(request: GeminiGenerateRequest): Promise<GeminiGenerateResponse> {
      if (!ai) {
        throw new AiUnavailableError(VI_COPY.errors.aiUnavailable);
      }

      const contents = request.inlineData
        ? [
            { text: request.prompt },
            {
              inlineData: {
                data: request.inlineData.data,
                mimeType: request.inlineData.mimeType,
              },
            },
          ]
        : request.prompt;

      const response = await ai.models.generateContent({
        model: request.model,
        contents,
        config: {
          systemInstruction: request.systemInstruction,
          responseMimeType: request.expectJson ? 'application/json' : undefined,
        },
      });

      return {
        text: response.text ?? '',
        promptTokens: response.usageMetadata?.promptTokenCount ?? null,
        outputTokens: response.usageMetadata?.candidatesTokenCount ?? null,
      };
    },
  };
}

function toTokenUsage(response: GeminiGenerateResponse): AiTokenUsage {
  return {
    promptTokens: response.promptTokens ?? null,
    outputTokens: response.outputTokens ?? null,
  };
}

export function createGeminiAiProvider(
  client: GeminiGenerateClient,
  model: string
): AiTutorProvider {
  async function invoke(request: Omit<GeminiGenerateRequest, 'model'>) {
    try {
      return await client.generateContent({ ...request, model });
    } catch (err) {
      if (err instanceof AiUnavailableError) {
        throw err;
      }
      console.error('[GeminiAiProvider] upstream error:', err);
      throw new AiUnavailableError(VI_COPY.errors.aiUnavailable);
    }
  }

  return {
    model,

    async tutorChat(input) {
      const built = buildTutorPrompt(input);
      const response = await invoke({
        systemInstruction: built.systemInstruction,
        prompt: built.prompt,
        expectJson: true,
      });
      const fallbackText =
        cleanPlainTextFallback(response.text) ||
        'Mình đang xem câu hỏi của bạn — bạn có thể hỏi rõ thêm chỗ từ hoặc cấu trúc bạn đang vướng để mình giải thích dễ hiểu hơn nhé.';

      return {
        data: parseAiJsonWithFallback(response.text, TutorReplySchema, {
          replyVi: fallbackText,
        }),
        model,
        usage: toTokenUsage(response),
      };
    },

    async evaluateWriting(input) {
      const built = buildWritingEvalPrompt(input);
      const response = await invoke({
        systemInstruction: built.systemInstruction,
        prompt: built.prompt,
        expectJson: true,
      });
      const fallbackPraise =
        cleanPlainTextFallback(response.text) ||
        'Bạn đã chủ động đặt câu rất tốt rồi, cùng rà lại một chút để câu tự nhiên hơn nhé.';

      return {
        data: parseAiJsonWithFallback(response.text, WritingEvaluationSchema, {
          isGood: false,
          praiseVi: fallbackPraise,
          correctedSentence: input.userSentence.trim() || input.prompt,
          tipsVi: ['Kiểm tra lại thì của động từ và đủ các từ khóa gợi ý nhé.'],
        }),
        model,
        usage: toTokenUsage(response),
      };
    },

    async evaluateSpeaking(input) {
      const built = buildSpeakingEvalPrompt(input);
      const response = await invoke({
        systemInstruction: built.systemInstruction,
        prompt: built.prompt,
        inlineData: {
          data: input.audioBase64,
          mimeType: input.mimeType,
        },
        expectJson: true,
      });
      const fallbackPraise =
        cleanPlainTextFallback(response.text) ||
        'Mình đã nghe bản ghi âm của bạn — cứ đọc chậm rãi, rõ từng từ là sẽ tiến bộ rất nhanh.';

      return {
        data: parseAiJsonWithFallback(response.text, SpeakingEvaluationSchema, {
          transcript: '',
          clarityLevel: 'good',
          praiseVi: fallbackPraise,
          tipsVi: ['Thử nhấn rõ trọng âm chính và bật nhẹ âm cuối (/s/, /t/, /d/) nhé.'],
        }),
        model,
        usage: toTokenUsage(response),
      };
    },

    async generateCard(input) {
      const built = buildGenerateCardPrompt(input);
      const response = await invoke({
        systemInstruction: built.systemInstruction,
        prompt: built.prompt,
        expectJson: true,
      });
      const termEn = input.termEn.trim();
      const fallbackMeaning =
        cleanPlainTextFallback(response.text) ||
        'Chưa tạo được nghĩa tự động — bạn có thể tự nhập nghĩa tiếng Việt vào đây nhé.';

      return {
        data: parseAiJsonWithFallback(response.text, GeneratedCardSchema, {
          frontEn: termEn,
          backVi: fallbackMeaning,
          phonetic: '',
          stressGuide: '',
          exampleEn: '',
          exampleVi: '',
          cefrLevel: APP_DEFAULTS.DEFAULT_CEFR_LEVEL,
          tags: [],
        }),
        model,
        usage: toTokenUsage(response),
      };
    },

    async generateMnemonic(input) {
      const built = buildMnemonicPrompt(input);
      const response = await invoke({
        systemInstruction: built.systemInstruction,
        prompt: built.prompt,
        expectJson: true,
      });
      const fallbackMnemonic =
        cleanPlainTextFallback(response.text) ||
        `Hãy gắn từ "${input.frontEn.trim()}" (${input.backVi.trim()}) với một tình huống quen thuộc bạn gặp hằng ngày để nhớ lâu hơn nhé.`;

      return {
        data: parseAiJsonWithFallback(response.text, MnemonicResultSchema, {
          mnemonicVi: fallbackMnemonic,
        }),
        model,
        usage: toTokenUsage(response),
      };
    },
  };
}
