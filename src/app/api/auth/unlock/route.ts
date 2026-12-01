import { z } from 'zod';
import { APP_DEFAULTS, AUTH_CONFIG } from '@/config/constants';
import { getEnv } from '@/config/env';
import { VI_COPY } from '@/copy/vi';
import { UnauthorizedError } from '@/domain/errors';
import { parseJsonBody, withApiHandler } from '@/http/handler';
import { ok } from '@/http/response';
import { getAuthProvider } from '@/providers/auth';

const UnlockBodySchema = z.object({
  passcode: z.string(),
});

export const POST = withApiHandler(
  async ({ request }) => {
    const { passcode } = await parseJsonBody(request, UnlockBodySchema);
    const auth = getAuthProvider();

    if (auth.isEnabled() && !auth.verifyPasscode(passcode)) {
      throw new UnauthorizedError(VI_COPY.errors.invalidPasscode);
    }

    const token = auth.createSessionToken(APP_DEFAULTS.OWNER_USER_ID);
    const response = ok({ unlocked: true });
    response.cookies.set(AUTH_CONFIG.SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: getEnv().NODE_ENV === 'production',
      path: '/',
      maxAge: AUTH_CONFIG.SESSION_TTL_SECONDS,
    });
    return response;
  },
  { requireAuth: false },
);
