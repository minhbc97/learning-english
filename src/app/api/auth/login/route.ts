import { z } from 'zod';
import { AUTH_CONFIG } from '@/config/constants';
import { getEnv } from '@/config/env';
import { VI_COPY } from '@/copy/vi';
import { UnauthorizedError } from '@/domain/errors';
import { parseJsonBody, withApiHandler } from '@/http/handler';
import { ok } from '@/http/response';
import { getAuthProvider, parseConfiguredAccounts } from '@/providers/auth';
import { verifyPassword } from '@/providers/auth/password';
import { getAppServices } from '@/services';

const LoginBodySchema = z.object({
  username: z.string().trim().min(1),
  password: z.string().min(1),
});

export const POST = withApiHandler(
  async ({ request }) => {
    const { username, password } = await parseJsonBody(request, LoginBodySchema);
    const env = getEnv();
    const configuredAccounts = parseConfiguredAccounts(env.AUTH_ACCOUNTS);

    const services = await getAppServices();
    if (configuredAccounts.length > 0) {
      await services.userRepo.syncConfiguredAccounts(configuredAccounts);
    }

    const userRow = await services.userRepo.findByUsername(username);
    if (!userRow || !verifyPassword(password, userRow.passwordHash)) {
      throw new UnauthorizedError(VI_COPY.errors.invalidCredentials);
    }

    const auth = getAuthProvider();
    const token = auth.createSessionToken(userRow.id);
    const response = ok({
      user: {
        id: userRow.id,
        username: userRow.username,
        displayName: userRow.displayName,
        role: userRow.role,
      },
    });
    response.cookies.set(AUTH_CONFIG.SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: env.NODE_ENV === 'production',
      path: '/',
      maxAge: AUTH_CONFIG.SESSION_TTL_SECONDS,
    });
    return response;
  },
  { requireAuth: false },
);
