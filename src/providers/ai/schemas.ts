import { z } from 'zod';
import { AI_CONFIG, APP_DEFAULTS } from '@/config/constants';

const NonEmptyStringArraySchema = z
  .array(z.string())
  .default([])
  .transform((items) => items.map((item) => item.trim()).filter((item) => item.length > 0));

export const WritingEvaluationSchema = z.object({
  isGood: z.boolean(),
  praiseVi: z.string().trim().min(1),
  correctedSentence: z.string().trim().min(1),
  tipsVi: NonEmptyStringArraySchema.transform((tips) =>
    tips.slice(0, AI_CONFIG.MAX_WRITING_TIPS)
  ),
});

export type WritingEvaluation = z.infer<typeof WritingEvaluationSchema>;

export const SpeakingEvaluationSchema = z.object({
  transcript: z.string().trim().default(''),
  clarityLevel: z.enum(['great', 'good', 'try_again']),
  praiseVi: z.string().trim().min(1),
  tipsVi: NonEmptyStringArraySchema.transform((tips) =>
    tips.slice(0, AI_CONFIG.MAX_SPEAKING_TIPS)
  ),
});

export type SpeakingEvaluation = z.infer<typeof SpeakingEvaluationSchema>;

export const GeneratedCardSchema = z.object({
  frontEn: z.string().trim().min(1),
  backVi: z.string().trim().min(1),
  phonetic: z.string().trim().default(''),
  stressGuide: z.string().trim().default(''),
  exampleEn: z.string().trim().default(''),
  exampleVi: z.string().trim().default(''),
  cefrLevel: z.string().trim().min(1).default(APP_DEFAULTS.DEFAULT_CEFR_LEVEL),
  tags: NonEmptyStringArraySchema,
});

export type GeneratedCard = z.infer<typeof GeneratedCardSchema>;

export const MnemonicResultSchema = z.object({
  mnemonicVi: z.string().trim().min(1),
});

export type MnemonicResult = z.infer<typeof MnemonicResultSchema>;

export const TutorReplySchema = z.object({
  replyVi: z.string().trim().min(1),
});

export type TutorReply = z.infer<typeof TutorReplySchema>;

const JSON_FENCE_REGEX = /```(?:json)?\s*([\s\S]*?)\s*```/i;
const UNCLOSED_FENCE_PREFIX = /^```(?:json)?\s*/i;
const RAW_JSON_FRAGMENT_REGEX = /\{\s*"[^"]+"\s*:/;
const MAX_PLAIN_TEXT_FALLBACK_LENGTH = 500;

export function stripJsonFence(raw: string): string {
  const trimmed = raw.trim();
  const fencedMatch = trimmed.match(JSON_FENCE_REGEX);
  if (fencedMatch && fencedMatch[1] !== undefined) {
    return fencedMatch[1].trim();
  }
  return trimmed.replace(UNCLOSED_FENCE_PREFIX, '').replace(/```$/g, '').trim();
}

export function cleanPlainTextFallback(raw: string): string {
  const cleaned = stripJsonFence(raw).trim();
  if (
    !cleaned ||
    cleaned.startsWith('{') ||
    cleaned.startsWith('[') ||
    cleaned.includes('```') ||
    RAW_JSON_FRAGMENT_REGEX.test(cleaned)
  ) {
    return '';
  }
  return cleaned.slice(0, MAX_PLAIN_TEXT_FALLBACK_LENGTH);
}

function tryJsonParse(text: string): unknown | null {
  try {
    return JSON.parse(text);
  } catch {
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    if (start !== -1 && end > start) {
      try {
        return JSON.parse(text.slice(start, end + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
}

export function safeParseAiJson<S extends z.ZodTypeAny>(
  raw: string,
  schema: S
): z.output<S> | null {
  const cleaned = stripJsonFence(raw);
  if (!cleaned) {
    return null;
  }
  const parsedJson = tryJsonParse(cleaned);
  if (parsedJson === null) {
    return null;
  }
  const result = schema.safeParse(parsedJson);
  return result.success ? result.data : null;
}

export function parseAiJsonWithFallback<S extends z.ZodTypeAny>(
  raw: string,
  schema: S,
  fallback: z.output<S>
): z.output<S> {
  return safeParseAiJson(raw, schema) ?? fallback;
}
