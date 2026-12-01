import { z } from 'zod';
import { parseJsonBody, withApiHandler } from '@/http/handler';
import { ok } from '@/http/response';
import { getAppServices } from '@/services';

const ReviewFlashcardBodySchema = z.object({
  rating: z.enum(['forgot', 'hard', 'easy']),
  dateKey: z.string().nullable().optional(),
  tzOffsetMinutes: z.number().int().optional(),
});

export const POST = withApiHandler<{ id: string }>(async ({ request, params, user }) => {
  const body = await parseJsonBody(request, ReviewFlashcardBodySchema);
  const { flashcardService } = await getAppServices();
  const card = await flashcardService.reviewFlashcard(
    user.id,
    params.id,
    body.rating,
    undefined,
    body.dateKey,
    body.tzOffsetMinutes,
  );
  return ok(card);
});
