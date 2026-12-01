import { z } from 'zod';
import { AUDIO_LIMITS } from '@/config/constants';
import { VI_COPY } from '@/copy/vi';
import { ValidationError } from '@/domain/errors';
import { withApiHandler } from '@/http/handler';
import { ok } from '@/http/response';
import { getAppServices } from '@/services';

const SpeakingFieldsSchema = z.object({
  targetText: z.string().trim().min(1),
  taskType: z.enum(['read_aloud', 'respond']),
  dateKey: z.string().trim().min(1).optional(),
  contextPrompt: z.string().trim().min(1).optional(),
});

function validateAudioFile(entry: FormDataEntryValue | null): File {
  if (!(entry instanceof File) || entry.size <= 0) {
    throw new ValidationError(VI_COPY.errors.audioEmpty);
  }
  if (entry.size > AUDIO_LIMITS.MAX_BYTES) {
    throw new ValidationError(VI_COPY.errors.audioTooLarge);
  }
  if (!entry.type.toLowerCase().startsWith('audio/')) {
    throw new ValidationError(VI_COPY.errors.audioInvalidType);
  }
  return entry;
}

export const POST = withApiHandler(async ({ request, user }) => {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    throw new ValidationError(VI_COPY.errors.validation);
  }

  const audio = validateAudioFile(formData.get('audio'));
  const fields = SpeakingFieldsSchema.parse({
    targetText: formData.get('targetText'),
    taskType: formData.get('taskType'),
    dateKey: formData.get('dateKey') || undefined,
    contextPrompt: formData.get('contextPrompt') || undefined,
  });

  const audioBase64 = Buffer.from(await audio.arrayBuffer()).toString('base64');
  const { aiService } = await getAppServices();
  const evaluation = await aiService.evaluateSpeaking(user.id, {
    targetText: fields.targetText,
    taskType: fields.taskType,
    audioBase64,
    mimeType: audio.type,
    dateKey: fields.dateKey,
    contextPrompt: fields.contextPrompt,
  });
  return ok(evaluation);
});
