import { z } from 'zod';
import { parseJsonBody, withApiHandler } from '@/http/handler';
import { ok } from '@/http/response';
import { getAppServices } from '@/services';

const FlashcardFilterSchema = z.enum(['due', 'all', 'starred', 'lesson', 'custom']);

const CreateFlashcardBodySchema = z.object({
  frontEn: z.string().trim().min(1),
  backVi: z.string().trim().min(1),
  phonetic: z.string().optional(),
  stressGuide: z.string().nullable().optional(),
  exampleEn: z.string().optional(),
  exampleVi: z.string().optional(),
  mnemonicVi: z.string().nullable().optional(),
  cefrLevel: z.string().optional(),
  topic: z.string().nullable().optional(),
  tags: z.array(z.string()).optional(),
});

export const GET = withApiHandler(async ({ request, user }) => {
  const rawFilter = new URL(request.url).searchParams.get('filter')?.trim() || 'due';
  const filter = FlashcardFilterSchema.parse(rawFilter);

  const { flashcardService } = await getAppServices();
  const cards = await flashcardService.listFlashcards(user.id, filter);
  return ok(cards);
});

export const POST = withApiHandler(async ({ request, user }) => {
  const body = await parseJsonBody(request, CreateFlashcardBodySchema);
  const { flashcardService } = await getAppServices();
  const result = await flashcardService.createFlashcard(user.id, body);
  return ok(result, result.created ? 201 : 200);
});
