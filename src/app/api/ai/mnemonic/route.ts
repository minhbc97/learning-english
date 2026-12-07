import { z } from 'zod';
import { parseJsonBody, withApiHandler } from '@/http/handler';
import { ok } from '@/http/response';
import { getAppServices } from '@/services';

export const maxDuration = 30;

const MnemonicBodySchema = z.object({
  cardId: z.string().trim().min(1),
});

export const POST = withApiHandler(async ({ request, user }) => {
  const { cardId } = await parseJsonBody(request, MnemonicBodySchema);
  const { aiService } = await getAppServices();
  const result = await aiService.generateCardMnemonic(user.id, cardId);
  return ok(result);
});
