import { getEnv } from '@/config/env';
import {
  createPasscodeAuthProvider,
  type AuthProvider,
  type AuthUser,
  type PasscodeAuthConfig,
} from './provider';

export type { AuthProvider, AuthUser, PasscodeAuthConfig };
export { createPasscodeAuthProvider };

export function getAuthProvider(): AuthProvider {
  const env = getEnv();
  return createPasscodeAuthProvider({
    passcode: env.APP_PASSCODE,
    secret: env.AUTH_SECRET,
  });
}
