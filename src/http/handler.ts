import { z } from 'zod';
import { AUTH_CONFIG } from '@/config/constants';
import { VI_COPY } from '@/copy/vi';
import { UnauthorizedError, ValidationError } from '@/domain/errors';
import { getAuthProvider, type AuthProvider, type AuthUser } from '@/providers/auth';
import { fail } from './response';

export interface ApiHandlerContext<
  TParams extends Record<string, string> = Record<string, string>,
> {
  request: Request;
  params: TParams;
  user: AuthUser | null;
}

export interface AuthenticatedApiHandlerContext<
  TParams extends Record<string, string> = Record<string, string>,
> {
  request: Request;
  params: TParams;
  user: AuthUser;
}

export interface ApiHandlerOptions {
  requireAuth?: boolean;
  authProvider?: AuthProvider;
}

type RouteContext<TParams extends Record<string, string>> = {
  params: Promise<TParams>;
};

function readCookie(request: Request, name: string): string | undefined {
  const cookieHeader = request.headers.get('cookie');
  if (!cookieHeader) return undefined;

  for (const part of cookieHeader.split(';')) {
    const eqIndex = part.indexOf('=');
    if (eqIndex === -1) continue;

    const key = part.slice(0, eqIndex).trim();
    if (key === name) {
      const raw = part.slice(eqIndex + 1).trim();
      try {
        return decodeURIComponent(raw);
      } catch {
        return raw;
      }
    }
  }

  return undefined;
}

export function withApiHandler<
  TParams extends Record<string, string> = Record<string, string>,
>(
  handler: (ctx: AuthenticatedApiHandlerContext<TParams>) => Promise<Response>,
  options?: { requireAuth?: true; authProvider?: AuthProvider },
): (request: Request, context?: RouteContext<TParams>) => Promise<Response>;

export function withApiHandler<
  TParams extends Record<string, string> = Record<string, string>,
>(
  handler: (ctx: ApiHandlerContext<TParams>) => Promise<Response>,
  options: { requireAuth: false; authProvider?: AuthProvider },
): (request: Request, context?: RouteContext<TParams>) => Promise<Response>;

export function withApiHandler<
  TParams extends Record<string, string> = Record<string, string>,
>(
  handler:
    | ((ctx: AuthenticatedApiHandlerContext<TParams>) => Promise<Response>)
    | ((ctx: ApiHandlerContext<TParams>) => Promise<Response>),
  options?: ApiHandlerOptions,
): (request: Request, context?: RouteContext<TParams>) => Promise<Response> {
  const requireAuth = options?.requireAuth ?? true;

  return async (request: Request, context?: RouteContext<TParams>): Promise<Response> => {
    try {
      const auth = options?.authProvider ?? getAuthProvider();
      const cookieValue = readCookie(request, AUTH_CONFIG.SESSION_COOKIE_NAME);
      const user = await auth.getCurrentUser(cookieValue);

      if (requireAuth && !user) {
        throw new UnauthorizedError(VI_COPY.errors.unauthorized);
      }

      const params = (context?.params ? await context.params : {}) as TParams;
      return await (handler as (ctx: ApiHandlerContext<TParams>) => Promise<Response>)({
        request,
        params,
        user,
      });
    } catch (err) {
      return fail(err);
    }
  };
}

export async function parseJsonBody<T>(request: Request, schema: z.ZodType<T>): Promise<T> {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    throw new ValidationError(VI_COPY.errors.validation);
  }

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    throw new ValidationError(VI_COPY.errors.validation, parsed.error.flatten());
  }

  return parsed.data;
}
