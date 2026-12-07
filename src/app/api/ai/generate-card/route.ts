import { z } from 'zod';
import { parseJsonBody, withApiHandler } from '@/http/handler';
import { ok } from '@/http/response';
import { getAppServices } from '@/services';

export const maxDuration = 30;

const GenerateCardBodySchema = z.object({
  termEn: z.string().trim().min(1),
});

export const POST = withApiHandler(async ({ request, user }) => {
  const body = await parseJsonBody(request, GenerateCardBodySchema);
  const { aiService } = await getAppServices();
  const generatedCard = await aiService.generateCard(user.id, body);
  return ok(generatedCard);
});
