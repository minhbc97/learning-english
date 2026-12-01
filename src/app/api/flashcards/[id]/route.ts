import { z } from 'zod';
import { parseJsonBody, withApiHandler } from '@/http/handler';
import { ok } from '@/http/response';
import { getAppServices } from '@/services';

const UpdateFlashcardBodySchema = z.object({
  frontEn: z.string().trim().min(1).optional(),
  backVi: z.string().trim().min(1).optional(),
  phonetic: z.string().optional(),
  stressGuide: z.string().nullable().optional(),
  exampleEn: z.string().optional(),
  exampleVi: z.string().optional(),
  mnemonicVi: z.string().nullable().optional(),
  starred: z.boolean().optional(),
  cefrLevel: z.string().optional(),
  topic: z.string().nullable().optional(),
  tags: z.array(z.string()).optional(),
});

export const PATCH = withApiHandler<{ id: string }>(async ({ request, params, user }) => {
  const body = await parseJsonBody(request, UpdateFlashcardBodySchema);
  const { flashcardService } = await getAppServices();
  const card = await flashcardService.updateFlashcard(user.id, params.id, body);
  return ok(card);
});

export const DELETE = withApiHandler<{ id: string }>(async ({ params, user }) => {
  const { flashcardService } = await getAppServices();
  const result = await flashcardService.deleteFlashcard(user.id, params.id);
  return ok(result);
});
