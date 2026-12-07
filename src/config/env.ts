import { z } from 'zod';
import { AI_CONFIG, AUTH_CONFIG } from './constants';
import { parseConfiguredAccounts } from '@/providers/auth/accounts';

const EnvSchema = z
  .object({
    GEMINI_API_KEY: z.string().optional().default(''),
    GEMINI_MODEL: z.string().min(1).optional().default(AI_CONFIG.DEFAULT_MODEL),
    DATABASE_URL: z.string().min(1).optional().default('file:./local.db'),
    DATABASE_AUTH_TOKEN: z.string().optional(),
    APP_PASSCODE: z.string().optional().default(''),
    AUTH_ACCOUNTS: z.string().optional().default(''),
    AUTH_SECRET: z.string().optional().default(AUTH_CONFIG.DEV_FALLBACK_SECRET),
    NODE_ENV: z.enum(['development', 'test', 'production']).optional().default('development'),
  })
  .superRefine((env, ctx) => {
    const authEnabled =
      env.APP_PASSCODE.trim().length > 0 || parseConfiguredAccounts(env.AUTH_ACCOUNTS).length > 0;
    if (env.NODE_ENV === 'production' && authEnabled) {
      const secret = env.AUTH_SECRET.trim();
      if (
        secret === AUTH_CONFIG.DEV_FALLBACK_SECRET ||
        secret.length < AUTH_CONFIG.MIN_PRODUCTION_SECRET_LENGTH
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['AUTH_SECRET'],
          message: `AUTH_SECRET must be explicitly set (>= ${AUTH_CONFIG.MIN_PRODUCTION_SECRET_LENGTH} chars) in production when authentication is enabled.`,
        });
      }
    }
  });

export type AppEnv = z.infer<typeof EnvSchema>;

export function getEnv(): AppEnv {
  return EnvSchema.parse({
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
    GEMINI_MODEL: process.env.GEMINI_MODEL || undefined,
    DATABASE_URL: process.env.DATABASE_URL || undefined,
    DATABASE_AUTH_TOKEN: process.env.DATABASE_AUTH_TOKEN || undefined,
    APP_PASSCODE: process.env.APP_PASSCODE,
    AUTH_ACCOUNTS: process.env.AUTH_ACCOUNTS,
    AUTH_SECRET: process.env.AUTH_SECRET || undefined,
    NODE_ENV: process.env.NODE_ENV,
  });
}
