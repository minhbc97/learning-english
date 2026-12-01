import { z } from 'zod';
import { AI_CONFIG } from '@/config/constants';
import { parseJsonBody, withApiHandler } from '@/http/handler';
import { ok } from '@/http/response';
import { getAppServices } from '@/services';

const LessonProgressBodySchema = z.object({
  status: z.enum(['not_started', 'in_progress', 'completed']),
  currentStep: z.number().int().min(1).max(AI_CONFIG.LESSON_TOTAL_STEPS),
  miniCheckScore: z.number().int().min(0).nullable().optional(),
  dateKey: z.string().nullable().optional(),
});

export const POST = withApiHandler<{ id: string }>(async ({ request, params, user }) => {
  const body = await parseJsonBody(request, LessonProgressBodySchema);
  const { lessonService } = await getAppServices();
  const result = await lessonService.updateLessonProgress(user.id, params.id, body);
  return ok(result);
});
