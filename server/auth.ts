import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

const DATA_DIR = path.resolve(process.cwd(), '.omar-data');
const AUTH_FILE = path.join(DATA_DIR, 'admin-auth.json');

export interface StoredAdminAccount {
  email: string;
  saltHex: string;
  hashHex: string;
  role: 'admin';
  createdAt: string;
  updatedAt: string;
}

const SESSION_SIGNING_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 24
    ? process.env.SESSION_SECRET
    : crypto.randomBytes(32).toString('hex');

const SESSION_TTL_MS = 1000 * 60 * 60 * 8; // 8 hours
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeAdminEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function isValidEmailFormat(email: string): boolean {
  return EMAIL_RE.test(normalizeAdminEmail(email));
}

function hashSecret(secret: string, saltHex: string): Buffer {
  return crypto.scryptSync(secret, Buffer.from(saltHex, 'hex'), 64);
}

function constantTimeStringEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export async function readStoredAdminAccount(
  authFilePath = AUTH_FILE
): Promise<StoredAdminAccount | null> {
  try {
    const raw = await fs.readFile(authFilePath, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoredAdminAccount>;
    if (
      parsed &&
      typeof parsed.email === 'string' &&
      isValidEmailFormat(parsed.email) &&
      typeof parsed.saltHex === 'string' &&
      typeof parsed.hashHex === 'string'
    ) {
      return {
        email: normalizeAdminEmail(parsed.email),
        saltHex: parsed.saltHex,
        hashHex: parsed.hashHex,
        role: 'admin',
        createdAt: typeof parsed.createdAt === 'string' ? parsed.createdAt : new Date().toISOString(),
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
      };
    }
    return null;
  } catch (err) {
    if ((err as NodeJS.ErrnoException)?.code === 'ENOENT') {
      return null;
    }
    throw err;
  }
}

export function hasEnvAccessKey(): boolean {
  return (process.env.ADMIN_ACCESS_KEY ?? '').trim().length > 0;
}

export async function getAdminAuthStatus(authFilePath = AUTH_FILE): Promise<{
  emailAccountConfigured: boolean;
  accessKeyConfigured: boolean;
  configured: boolean;
}> {
  const stored = await readStoredAdminAccount(authFilePath);
  const emailAccountConfigured = Boolean(stored);
  const accessKeyConfigured = hasEnvAccessKey();
  return {
    emailAccountConfigured,
    accessKeyConfigured,
    configured: emailAccountConfigured || accessKeyConfigured,
  };
}

export async function registerInitialAdminAccount(
  rawEmail: string,
  rawPassword: string,
  authFilePath = AUTH_FILE
): Promise<{ ok: boolean; email?: string; error?: string }> {
  const email = normalizeAdminEmail(rawEmail);
  const password = rawPassword.trim();

  if (!isValidEmailFormat(email)) {
    return { ok: false, error: 'invalid_email' };
  }
  if (password.length < 10 || password.length > 128) {
    return { ok: false, error: 'password_length_invalid' };
  }

  await fs.mkdir(path.dirname(authFilePath), { recursive: true, mode: 0o700 });

  const existing = await readStoredAdminAccount(authFilePath);
  if (existing) {
    return { ok: false, error: 'already_registered' };
  }

  const saltHex = crypto.randomBytes(16).toString('hex');
  const hashHex = hashSecret(password, saltHex).toString('hex');
  const now = new Date().toISOString();
  const payload: StoredAdminAccount = {
    email,
    saltHex,
    hashHex,
    role: 'admin',
    createdAt: now,
    updatedAt: now,
  };

  try {
    const handle = await fs.open(authFilePath, 'wx', 0o600);
    await handle.writeFile(JSON.stringify(payload, null, 2), 'utf8');
    await handle.close();
    return { ok: true, email };
  } catch (err) {
    if ((err as NodeJS.ErrnoException)?.code === 'EEXIST') {
      // Only overwrite if an un-migrated legacy credential file existed without a valid email account
      const parsed = await readStoredAdminAccount(authFilePath);
      if (parsed) {
        return { ok: false, error: 'already_registered' };
      }
      const tmpPath = `${authFilePath}.${crypto.randomUUID()}.tmp`;
      await fs.writeFile(tmpPath, JSON.stringify(payload, null, 2), {
        encoding: 'utf8',
        mode: 0o600,
      });
      await fs.rename(tmpPath, authFilePath);
      return { ok: true, email };
    }
    throw err;
  }
}

export async function verifyAdminEmailPassword(
  rawEmail: string,
  rawPassword: string,
  authFilePath = AUTH_FILE
): Promise<{ ok: boolean; email?: string }> {
  const email = normalizeAdminEmail(rawEmail);
  const password = rawPassword.trim();
  if (!isValidEmailFormat(email) || !password) {
    return { ok: false };
  }

  const stored = await readStoredAdminAccount(authFilePath);
  if (!stored) {
    return { ok: false };
  }

  const emailMatches = constantTimeStringEqual(email, stored.email);
  const derived = hashSecret(password, stored.saltHex);
  const expected = Buffer.from(stored.hashHex, 'hex');
  const hashMatches =
    derived.length === expected.length && crypto.timingSafeEqual(derived, expected);

  if (!emailMatches || !hashMatches) {
    return { ok: false };
  }
  return { ok: true, email: stored.email };
}

export async function updateAdminPassword(
  actorEmail: string,
  currentPassword: string,
  newPassword: string,
  authFilePath = AUTH_FILE
): Promise<{ ok: boolean; error?: string }> {
  const trimmedNext = newPassword.trim();
  if (trimmedNext.length < 10 || trimmedNext.length > 128) {
    return { ok: false, error: 'password_length_invalid' };
  }

  const stored = await readStoredAdminAccount(authFilePath);
  if (!stored) {
    return { ok: false, error: 'no_email_account' };
  }

  const verified = await verifyAdminEmailPassword(actorEmail, currentPassword, authFilePath);
  if (!verified.ok) {
    return { ok: false, error: 'invalid_current_password' };
  }

  const saltHex = crypto.randomBytes(16).toString('hex');
  const hashHex = hashSecret(trimmedNext, saltHex).toString('hex');
  const updated: StoredAdminAccount = {
    ...stored,
    saltHex,
    hashHex,
    updatedAt: new Date().toISOString(),
  };

  const tmpPath = `${authFilePath}.${crypto.randomUUID()}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(updated, null, 2), {
    encoding: 'utf8',
    mode: 0o600,
  });
  await fs.rename(tmpPath, authFilePath);
  return { ok: true };
}

export function verifyOptionalEnvAccessKey(candidate: string): boolean {
  const envPasscode = (process.env.ADMIN_ACCESS_KEY ?? '').trim();
  const trimmedCandidate = candidate.trim();
  if (!envPasscode || !trimmedCandidate) {
    return false;
  }
  return constantTimeStringEqual(trimmedCandidate, envPasscode);
}

export function issueAdminBearerToken(
  subjectEmail: string,
  authMethod: 'password' | 'access_key' = 'password'
): { token: string; expiresAt: number } {
  const expiresAt = Date.now() + SESSION_TTL_MS;
  const nonce = crypto.randomBytes(16).toString('hex');
  const body = Buffer.from(
    JSON.stringify({
      sub: subjectEmail,
      role: 'admin',
      authMethod,
      exp: expiresAt,
      nonce,
    })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SIGNING_SECRET)
    .update(body)
    .digest('base64url');
  return { token: `${body}.${sig}`, expiresAt };
}

export function verifyAdminBearerToken(authHeader: string | undefined): {
  ok: boolean;
  email?: string;
  authMethod?: 'password' | 'access_key';
} {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { ok: false };
  }
  const token = authHeader.slice('Bearer '.length).trim();
  const parts = token.split('.');
  if (parts.length !== 2) return { ok: false };

  const [body, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SIGNING_SECRET)
    .update(body)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return { ok: false };
  }

  try {
    const parsed = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as {
      sub?: string;
      role?: string;
      authMethod?: 'password' | 'access_key';
      exp?: number;
    };
    if (
      parsed.role === 'admin' &&
      typeof parsed.exp === 'number' &&
      parsed.exp > Date.now() &&
      typeof parsed.sub === 'string'
    ) {
      return {
        ok: true,
        email: parsed.sub,
        authMethod: parsed.authMethod === 'access_key' ? 'access_key' : 'password',
      };
    }
    return { ok: false };
  } catch {
    return { ok: false };
  }
}

export class SlidingWindowRateLimiter {
  private hits = new Map<string, number[]>();
  private readonly windowMs: number;
  private readonly maxHits: number;

  constructor(windowMs: number, maxHits: number) {
    this.windowMs = windowMs;
    this.maxHits = maxHits;
  }

  check(key: string, now = Date.now()): { allowed: boolean; retryAfterSec: number } {
    const cutoff = now - this.windowMs;
    const recent = (this.hits.get(key) ?? []).filter((ts) => ts > cutoff);
    if (recent.length >= this.maxHits) {
      const oldest = recent[0];
      const retryAfterSec = Math.max(1, Math.ceil((oldest + this.windowMs - now) / 1000));
      this.hits.set(key, recent);
      return { allowed: false, retryAfterSec };
    }
    recent.push(now);
    this.hits.set(key, recent);
    return { allowed: true, retryAfterSec: 0 };
  }
}
