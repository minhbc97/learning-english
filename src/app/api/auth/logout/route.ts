import { AUTH_CONFIG } from '@/config/constants';
import { getEnv } from '@/config/env';
import { withApiHandler } from '@/http/handler';
import { ok } from '@/http/response';

export const POST = withApiHandler(
  async () => {
    const response = ok({ loggedOut: true });
    response.cookies.set(AUTH_CONFIG.SESSION_COOKIE_NAME, '', {
      httpOnly: true,
      sameSite: 'lax',
      secure: getEnv().NODE_ENV === 'production',
      path: '/',
      maxAge: 0,
    });
    return response;
  },
  { requireAuth: false },
);
