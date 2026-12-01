import { randomUUID } from 'node:crypto';
import type { AppDb } from '@/db';
import { aiUsageLogs, type AiUsageLogRow } from '@/db/schema';

export type AiUsageFeature = AiUsageLogRow['feature'];
export type AiUsageStatus = AiUsageLogRow['status'];

export interface RecordAiUsageInput {
  userId: string;
  feature: AiUsageFeature;
  model: string;
  promptTokens?: number | null;
  outputTokens?: number | null;
  status: AiUsageStatus;
  createdAt?: number;
}

export interface AiUsageRepository {
  recordUsage(input: RecordAiUsageInput): Promise<AiUsageLogRow>;
}

export function createAiUsageRepository(db: AppDb): AiUsageRepository {
  return {
    async recordUsage(input: RecordAiUsageInput): Promise<AiUsageLogRow> {
      const row: AiUsageLogRow = {
        id: randomUUID(),
        userId: input.userId,
        feature: input.feature,
        model: input.model,
        promptTokens: input.promptTokens ?? null,
        outputTokens: input.outputTokens ?? null,
        status: input.status,
        createdAt: input.createdAt ?? Date.now(),
      };

      await db.insert(aiUsageLogs).values(row);
      return row;
    },
  };
}
