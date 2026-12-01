import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { APP_DEFAULTS, AUTH_CONFIG } from '@/config/constants';

export interface AuthUser {
  id: string;
  role: 'owner' | 'learner' | 'admin';
  displayName: string;
}

export interface AuthProvider {
  isEnabled(): boolean;
  verifyPasscode(input: string): boolean;
  createSessionToken(userId: string, nowMs?: number): string;
  verifySessionToken(token: string | undefined, nowMs?: number): { userId: string } | null;
  getCurrentUser(cookieValue?: string): Promise<AuthUser | null>;
}

export interface PasscodeAuthConfig {
  passcode: string;
  secret: string;
}

function sha256Digest(value: string): Buffer {
  return createHash('sha256').update(value, 'utf8').digest();
}

function timingSafeCompare(a: string, b: string): boolean {
  return timingSafeEqual(sha256Digest(a), sha256Digest(b));
}

function signPayload(payload: string, secret: string): string {
  return createHmac('sha256', secret).update(payload, 'utf8').digest('hex');
}

function makeOwnerUser(id: string): AuthUser {
  return {
    id,
    role: 'owner',
    displayName: APP_DEFAULTS.OWNER_DISPLAY_NAME,
  };
}

export function createPasscodeAuthProvider(config: PasscodeAuthConfig): AuthProvider {
  const configuredPasscode = config.passcode.trim();
  const enabled = configuredPasscode.length > 0;
  const secret = config.secret;

  return {
    isEnabled(): boolean {
      return enabled;
    },

    verifyPasscode(input: string): boolean {
      if (!enabled) return true;
      return timingSafeCompare(input, configuredPasscode);
    },

    createSessionToken(userId: string, nowMs = Date.now()): string {
      const expiresAt = nowMs + AUTH_CONFIG.SESSION_TTL_SECONDS * 1000;
      const payload = `${userId}.${expiresAt}`;
      const sig = signPayload(payload, secret);
      return `${payload}.${sig}`;
    },

    verifySessionToken(token: string | undefined, nowMs = Date.now()): { userId: string } | null {
      if (!token) return null;
      const parts = token.split('.');
      if (parts.length !== 3) return null;

      const [userId, expiresAtRaw, sig] = parts;
      if (!userId || !/^\d+$/.test(expiresAtRaw) || !sig) return null;

      const expiresAt = Number(expiresAtRaw);
      if (!Number.isSafeInteger(expiresAt) || expiresAt <= nowMs) return null;

      const expectedSig = signPayload(`${userId}.${expiresAtRaw}`, secret);
      if (!timingSafeCompare(sig, expectedSig)) return null;

      return { userId };
    },

    async getCurrentUser(cookieValue?: string): Promise<AuthUser | null> {
      if (!enabled) {
        return makeOwnerUser(APP_DEFAULTS.OWNER_USER_ID);
      }

      const verified = this.verifySessionToken(cookieValue);
      if (!verified) return null;

      return makeOwnerUser(verified.userId);
    },
  };
}
