import { z } from 'zod';
import { AUDIO_LIMITS } from '@/config/constants';
import { VI_COPY } from '@/copy/vi';
import { normalizeGeminiAudioMimeType } from '@/domain/audio/recorder';
import { ValidationError } from '@/domain/errors';
import { withApiHandler } from '@/http/handler';
import { ok } from '@/http/response';
import { getAppServices } from '@/services';

export const maxDuration = 30;

const SpeakingFieldsSchema = z.object({
  targetText: z.string().trim().min(1),
  taskType: z.enum(['read_aloud', 'respond']),
  dateKey: z.string().trim().min(1).optional(),
  contextPrompt: z.string().trim().min(1).optional(),
});

function validateAudioFile(entry: FormDataEntryValue | null): { file: File; mimeType: string } {
  if (!(entry instanceof File) || entry.size <= 0) {
    throw new ValidationError(VI_COPY.errors.audioEmpty);
  }
  if (entry.size > AUDIO_LIMITS.MAX_BYTES) {
    throw new ValidationError(VI_COPY.errors.audioTooLarge);
  }
  const normalizedMime = normalizeGeminiAudioMimeType(entry.type);
  if (!normalizedMime) {
    throw new ValidationError(VI_COPY.errors.audioInvalidType);
  }
  return { file: entry, mimeType: normalizedMime };
}

export const POST = withApiHandler(async ({ request, user }) => {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    throw new ValidationError(VI_COPY.errors.validation);
  }

  const { file: audio, mimeType } = validateAudioFile(formData.get('audio'));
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
    mimeType,
    dateKey: fields.dateKey,
    contextPrompt: fields.contextPrompt,
  });
  return ok(evaluation);
});
