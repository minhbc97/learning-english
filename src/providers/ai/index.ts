import { getEnv } from '@/config/env';
import { VI_COPY } from '@/copy/vi';
import { AiUnavailableError } from '@/domain/errors';
import type { AiUsageFeature, AiUsageRepository } from '@/repositories/aiUsageRepository';
import {
  createGeminiAiProvider,
  createGoogleGenAiClient,
  type AiCallResult,
  type AiTutorProvider,
} from './provider';

let cachedEntry: { key: string; provider: AiTutorProvider } | null = null;

export function getAiProvider(): AiTutorProvider {
  const env = getEnv();
  const key = `${env.GEMINI_API_KEY}::${env.GEMINI_MODEL}`;
  if (!cachedEntry || cachedEntry.key !== key) {
    const client = createGoogleGenAiClient(env.GEMINI_API_KEY);
    cachedEntry = {
      key,
      provider: createGeminiAiProvider(client, env.GEMINI_MODEL),
    };
  }
  return cachedEntry.provider;
}

async function safeRecordUsage(
  usageRepo: AiUsageRepository,
  input: Parameters<AiUsageRepository['recordUsage']>[0]
): Promise<void> {
  try {
    await usageRepo.recordUsage(input);
  } catch (err) {
    console.warn('[AiUsage] failed to record usage log:', err);
  }
}

export async function runTrackedAiCall<T>(
  usageRepo: AiUsageRepository,
  userId: string,
  feature: AiUsageFeature,
  fn: () => Promise<AiCallResult<T>>,
  modelOverride?: string
): Promise<T> {
  try {
    const result = await fn();
    await safeRecordUsage(usageRepo, {
      userId,
      feature,
      model: result.model,
      promptTokens: result.usage.promptTokens,
      outputTokens: result.usage.outputTokens,
      status: 'ok',
    });
    return result.data;
  } catch (err) {
    const model = modelOverride ?? getEnv().GEMINI_MODEL;
    await safeRecordUsage(usageRepo, {
      userId,
      feature,
      model,
      promptTokens: null,
      outputTokens: null,
      status: 'error',
    });

    if (err instanceof AiUnavailableError) {
      throw err;
    }
    throw new AiUnavailableError(VI_COPY.errors.aiUnavailable);
  }
}

export * from './schemas';
export * from './prompts';
export * from './provider';
