import crypto from 'crypto';
import { NextRequest } from 'next/server';
import { getStoredAdminHash, saveStoredAdminHash } from './seo-store';

const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours

declare global {
  var __deccanGridSessionSecret: string | undefined;
  var __deccanGridLoginAttempts: Map<string, { count: number; resetAt: number }> | undefined;
}

function getSigningSecret(): string {
  if (
    process.env.ADMIN_SESSION_SECRET &&
    process.env.ADMIN_SESSION_SECRET.trim().length >= 16
  ) {
    return process.env.ADMIN_SESSION_SECRET.trim();
  }
  if (!globalThis.__deccanGridSessionSecret) {
    globalThis.__deccanGridSessionSecret = crypto.randomBytes(32).toString('hex');
  }
  return globalThis.__deccanGridSessionSecret;
}

function getEnvAdminPassword(): string | null {
  const val = process.env.ADMIN_PASSWORD;
  if (val && val.trim().length > 0) {
    return val.trim();
  }
  return null;
}

export function getAdminAuthStatus(): {
  configuredViaEnv: boolean;
  needsSetup: boolean;
} {
  const envPwd = getEnvAdminPassword();
  if (envPwd) {
    return { configuredViaEnv: true, needsSetup: false };
  }
  const claimed = getStoredAdminHash();
  return {
    configuredViaEnv: false,
    needsSetup: !claimed,
  };
}

export function claimInitialAdminPassword(password: string): {
  ok: boolean;
  error?: string;
} {
  if (getEnvAdminPassword()) {
    return {
      ok: false,
      error: 'Admin password is already managed by server environment configuration.',
    };
  }
  if (getStoredAdminHash()) {
    return {
      ok: false,
      error: 'Admin password has already been initialized. Please sign in.',
    };
  }
  if (typeof password !== 'string' || password.trim().length < 8 || password.length > 128) {
    return {
      ok: false,
      error: 'Please choose a password between 8 and 128 characters.',
    };
  }
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  const saved = saveStoredAdminHash(salt, derived);
  if (!saved) {
    return { ok: false, error: 'Admin password was already claimed.' };
  }
  return { ok: true };
}

export function verifyAdminPassword(candidate: string): boolean {
  if (typeof candidate !== 'string' || candidate.length === 0 || candidate.length > 128) {
    return false;
  }

  // Configured server environment secret always overrides any claimed fallback hash
  const envPwd = getEnvAdminPassword();
  if (envPwd) {
    const a = crypto.createHash('sha256').update(candidate).digest();
    const b = crypto.createHash('sha256').update(envPwd).digest();
    return crypto.timingSafeEqual(a, b);
  }

  const stored = getStoredAdminHash();
  if (!stored) {
    return false;
  }

  const candidateHash = crypto.scryptSync(candidate, stored.salt, 64);
  const expectedHash = Buffer.from(stored.hash, 'hex');
  if (candidateHash.length !== expectedHash.length) {
    return false;
  }
  return crypto.timingSafeEqual(candidateHash, expectedHash);
}

export function checkLoginRateLimit(clientKey: string): boolean {
  if (!globalThis.__deccanGridLoginAttempts) {
    globalThis.__deccanGridLoginAttempts = new Map();
  }
  const now = Date.now();
  const entry = globalThis.__deccanGridLoginAttempts.get(clientKey);
  if (!entry || now > entry.resetAt) {
    globalThis.__deccanGridLoginAttempts.set(clientKey, {
      count: 1,
      resetAt: now + 15 * 60 * 1000,
    });
    return true;
  }
  if (entry.count >= 12) {
    return false;
  }
  entry.count += 1;
  return true;
}

export function issueAdminSessionToken(): { token: string; expiresAt: number } {
  const now = Math.floor(Date.now() / 1000);
  const exp = now + SESSION_TTL_SECONDS;
  const payload = Buffer.from(
    JSON.stringify({ role: 'admin', iat: now, exp })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(payload)
    .digest('base64url');
  return { token: `${payload}.${sig}`, expiresAt: exp * 1000 };
}

export function verifyAdminSessionToken(token: string | null | undefined): boolean {
  if (!token || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  if (!payload || !sig) return false;

  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(payload)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }

  try {
    const decoded = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8')
    ) as { role?: string; exp?: number };
    const now = Math.floor(Date.now() / 1000);
    return decoded.role === 'admin' && typeof decoded.exp === 'number' && decoded.exp > now;
  } catch {
    return false;
  }
}

export function requireAdminAuth(req: NextRequest): boolean {
  const authHeader = req.headers.get('authorization') || '';
  if (!authHeader.startsWith('Bearer ')) return false;
  const token = authHeader.slice(7).trim();
  return verifyAdminSessionToken(token);
}
