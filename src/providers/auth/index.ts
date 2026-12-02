import { getEnv } from '@/config/env';
import { parseConfiguredAccounts, type ConfiguredAccount } from './accounts';
import {
  createPasscodeAuthProvider,
  type AuthProvider,
  type AuthUser,
  type PasscodeAuthConfig,
} from './provider';

export type { AuthProvider, AuthUser, PasscodeAuthConfig, ConfiguredAccount };
export { createPasscodeAuthProvider, parseConfiguredAccounts };

export function getAuthProvider(): AuthProvider {
  const env = getEnv();
  return createPasscodeAuthProvider({
    passcode: env.APP_PASSCODE,
    secret: env.AUTH_SECRET,
    accounts: parseConfiguredAccounts(env.AUTH_ACCOUNTS),
  });
}
