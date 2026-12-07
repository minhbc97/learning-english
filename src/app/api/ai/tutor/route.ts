import { z } from 'zod';
import { parseJsonBody, withApiHandler } from '@/http/handler';
import { ok } from '@/http/response';
import { getAppServices } from '@/services';

export const maxDuration = 30;

const TutorBodySchema = z.object({
  lessonId: z.string().trim().min(1),
  stepLabel: z.string().trim().min(1),
  itemContext: z.string().optional(),
  message: z.string().trim().min(1),
});

export const POST = withApiHandler(async ({ request, user }) => {
  const body = await parseJsonBody(request, TutorBodySchema);
  const { aiService } = await getAppServices();
  const result = await aiService.chatWithTutor(user.id, body);
  return ok(result);
});
