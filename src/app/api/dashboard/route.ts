import { withApiHandler } from '@/http/handler';
import { ok } from '@/http/response';
import { getAppServices } from '@/services';

export const GET = withApiHandler(async ({ user }) => {
  const { dashboardService } = await getAppServices();
  const summary = await dashboardService.getDashboardSummary(user.id);
  return ok(summary);
});
