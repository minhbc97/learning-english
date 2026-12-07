import { z } from 'zod';
import { parseJsonBody, withApiHandler } from '@/http/handler';
import { ok } from '@/http/response';
import { getAppServices } from '@/services';

export const maxDuration = 30;

const EvaluateWritingBodySchema = z.object({
  prompt: z.string().trim().min(1),
  requiredKeywords: z.array(z.string()),
  userSentence: z.string().trim().min(1),
  cefrLevel: z.string().trim().min(1).optional(),
  dateKey: z.string().nullable().optional(),
});

export const POST = withApiHandler(async ({ request, user }) => {
  const body = await parseJsonBody(request, EvaluateWritingBodySchema);
  const { aiService } = await getAppServices();
  const evaluation = await aiService.evaluateWriting(user.id, body);
  return ok(evaluation);
});
