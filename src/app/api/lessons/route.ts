import { APP_DEFAULTS } from '@/config/constants';
import { VI_COPY } from '@/copy/vi';
import { NotFoundError } from '@/domain/errors';
import { withApiHandler } from '@/http/handler';
import { ok } from '@/http/response';
import { getAppServices } from '@/services';

export const GET = withApiHandler(async ({ request, user }) => {
  const { searchParams } = new URL(request.url);
  const trackId = searchParams.get('trackId')?.trim() || APP_DEFAULTS.TRACK_ID;
  const stageId = searchParams.get('stageId')?.trim() || undefined;

  const { contentRepo, lessonService } = await getAppServices();
  const track = contentRepo.getTrack(trackId);
  if (!track) {
    throw new NotFoundError(VI_COPY.errors.notFound);
  }

  const lessons = await lessonService.listLessonsWithProgress(user.id, trackId, stageId);
  const vocabTopics = contentRepo.listVocabTopics(stageId);
  return ok({ track, lessons, vocabTopics });
});
