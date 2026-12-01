import { withApiHandler } from '@/http/handler';
import { ok } from '@/http/response';
import { getAppServices } from '@/services';

export const GET = withApiHandler<{ id: string }>(async ({ params, user }) => {
  const { lessonService } = await getAppServices();
  const detail = await lessonService.getLessonDetail(user.id, params.id);
  return ok(detail);
});
