import { withApiHandler } from '@/http/handler';
import { ok } from '@/http/response';
import { getAuthProvider } from '@/providers/auth';

export const GET = withApiHandler(
  async () => {
    const auth = getAuthProvider();
    return ok({
      status: 'ok',
      authEnabled: auth.isEnabled(),
    });
  },
  { requireAuth: false },
);
