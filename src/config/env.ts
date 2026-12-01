import { z } from 'zod';

const EnvSchema = z.object({
  GEMINI_API_KEY: z.string().optional().default(''),
  GEMINI_MODEL: z.string().min(1).optional().default('gemini-2.5-flash'),
  DATABASE_URL: z.string().min(1).optional().default('file:./local.db'),
  DATABASE_AUTH_TOKEN: z.string().optional(),
  APP_PASSCODE: z.string().optional().default(''),
  AUTH_SECRET: z.string().optional().default('local-dev-auth-secret-change-in-prod'),
  NODE_ENV: z.enum(['development', 'test', 'production']).optional().default('development'),
});

export type AppEnv = z.infer<typeof EnvSchema>;

export function getEnv(): AppEnv {
  return EnvSchema.parse({
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
    GEMINI_MODEL: process.env.GEMINI_MODEL || undefined,
    DATABASE_URL: process.env.DATABASE_URL || undefined,
    DATABASE_AUTH_TOKEN: process.env.DATABASE_AUTH_TOKEN || undefined,
    APP_PASSCODE: process.env.APP_PASSCODE,
    AUTH_SECRET: process.env.AUTH_SECRET || undefined,
    NODE_ENV: process.env.NODE_ENV,
  });
}
