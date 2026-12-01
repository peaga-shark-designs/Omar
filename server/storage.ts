import crypto from 'node:crypto';
import dns from 'node:dns/promises';
import fs from 'node:fs/promises';
import net from 'node:net';
import path from 'node:path';
import type {
  StoredSubmission,
  SubmissionCategory,
  SubmissionStatus,
} from '../src/utils/submissionSchema.ts';

const DATA_DIR = path.resolve(process.cwd(), '.omar-data');
const SUBMISSIONS_FILE = path.join(DATA_DIR, 'submissions.json');
const NOTIFICATION_SETTINGS_FILE = path.join(DATA_DIR, 'notification-settings.json');

export interface NotificationSettingsRecord {
  webhookEnabled: boolean;
  webhookUrl: string;
  updatedAt: string | null;
  lastDeliveryStatus: 'never' | 'sent' | 'failed';
  lastDeliveryAt: string | null;
  lastDeliveryCode: number | null;
  lastDeliveryError: string | null;
}

export interface NotificationPublicStatus {
  webhookEnabled: boolean;
  configured: boolean;
  source: 'panel' | 'env' | 'none';
  maskedUrl: string | null;
  updatedAt: string | null;
  lastDeliveryStatus: 'never' | 'sent' | 'failed';
  lastDeliveryAt: string | null;
  lastDeliveryCode: number | null;
  lastDeliveryError: string | null;
}

const DEFAULT_SETTINGS: NotificationSettingsRecord = {
  webhookEnabled: true,
  webhookUrl: '',
  updatedAt: null,
  lastDeliveryStatus: 'never',
  lastDeliveryAt: null,
  lastDeliveryCode: null,
  lastDeliveryError: null,
};

async function ensureDir(targetPath: string): Promise<void> {
  await fs.mkdir(path.dirname(targetPath), { recursive: true, mode: 0o700 });
}

async function atomicWriteJson(targetPath: string, data: unknown): Promise<void> {
  await ensureDir(targetPath);
  const tmpPath = `${targetPath}.${crypto.randomUUID()}.tmp`;
  const serialized = JSON.stringify(data, null, 2);
  await fs.writeFile(tmpPath, serialized, { encoding: 'utf8', mode: 0o600 });
  await fs.rename(tmpPath, targetPath);
}

export async function readAllSubmissions(filePath = SUBMISSIONS_FILE): Promise<StoredSubmission[]> {
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredSubmission[]) : [];
  } catch (err) {
    if ((err as NodeJS.ErrnoException)?.code === 'ENOENT') {
      return [];
    }
    throw err;
  }
}

export async function appendSubmission(
  record: StoredSubmission,
  filePath = SUBMISSIONS_FILE
): Promise<StoredSubmission> {
  const current = await readAllSubmissions(filePath);
  const updated = [record, ...current];
  await atomicWriteJson(filePath, updated);
  return record;
}

export async function updateSubmissionById(
  id: string,
  patch: { status?: SubmissionStatus; privateNotes?: string },
  filePath = SUBMISSIONS_FILE
): Promise<StoredSubmission | null> {
  const current = await readAllSubmissions(filePath);
  const idx = current.findIndex((item) => item.id === id);
  if (idx === -1) return null;

  const existing = current[idx];
  const updatedRecord: StoredSubmission = {
    ...existing,
    status: patch.status ?? existing.status,
    privateNotes:
      typeof patch.privateNotes === 'string'
        ? patch.privateNotes.trim().slice(0, 3000)
        : existing.privateNotes,
    updatedAt: new Date().toISOString(),
  };

  const next = [...current];
  next[idx] = updatedRecord;
  await atomicWriteJson(filePath, next);
  return updatedRecord;
}

export function filterSubmissions(
  items: StoredSubmission[],
  filters: {
    category?: SubmissionCategory | 'all';
    status?: SubmissionStatus | 'all';
    q?: string;
  }
): StoredSubmission[] {
  const qNorm = (filters.q ?? '').trim().toLowerCase();
  return items.filter((item) => {
    if (filters.category && filters.category !== 'all' && item.category !== filters.category) {
      return false;
    }
    if (filters.status && filters.status !== 'all' && item.status !== filters.status) {
      return false;
    }
    if (qNorm) {
      const haystack = [
        item.referenceCode,
        item.contactName,
        item.contactEmail,
        item.organization,
        item.summaryTitle,
        item.summarySubtitle,
        item.privateNotes,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(qNorm)) {
        return false;
      }
    }
    return true;
  });
}

export function isPrivateIpAddress(ip: string): boolean {
  const lower = ip.toLowerCase().replace(/^\[|\]$/g, '');
  if (net.isIPv4(lower)) {
    const parts = lower.split('.').map(Number);
    return (
      parts[0] === 0 ||
      parts[0] === 10 ||
      parts[0] === 127 ||
      (parts[0] === 169 && parts[1] === 254) ||
      (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) ||
      (parts[0] === 192 && parts[1] === 168) ||
      (parts[0] === 100 && parts[1] >= 64 && parts[1] <= 127)
    );
  }
  if (net.isIPv6(lower)) {
    if (
      lower === '::' ||
      lower === '::1' ||
      lower.startsWith('fe80:') ||
      lower.startsWith('fc') ||
      lower.startsWith('fd')
    ) {
      return true;
    }
    if (lower.startsWith('::ffff:')) {
      return isPrivateIpAddress(lower.slice('::ffff:'.length));
    }
  }
  return false;
}

export function isPrivateOrLocalHostname(hostname: string): boolean {
  const lower = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (
    lower === 'localhost' ||
    lower === '127.0.0.1' ||
    lower === '::1' ||
    lower === '0.0.0.0' ||
    lower === '169.254.169.254' ||
    lower === 'metadata.google.internal' ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal')
  ) {
    return true;
  }
  return isPrivateIpAddress(lower);
}

export async function validateWebhookUrlSafety(
  rawUrl: string,
  opts?: { resolveDns?: boolean }
): Promise<{ ok: boolean; normalizedUrl?: string; error?: string }> {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { ok: false, error: 'empty_url' };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { ok: false, error: 'invalid_url' };
  }

  if (parsed.protocol !== 'https:') {
    return { ok: false, error: 'https_required' };
  }

  if (parsed.username || parsed.password) {
    return { ok: false, error: 'credentials_in_url_disallowed' };
  }

  if (isPrivateOrLocalHostname(parsed.hostname)) {
    return { ok: false, error: 'private_host_disallowed' };
  }

  if (opts?.resolveDns) {
    try {
      const addresses = await dns.lookup(parsed.hostname, { all: true });
      if (addresses.some((entry) => isPrivateIpAddress(entry.address))) {
        return { ok: false, error: 'private_ip_resolved' };
      }
    } catch {
      return { ok: false, error: 'dns_resolution_failed' };
    }
  }

  return { ok: true, normalizedUrl: parsed.toString() };
}

export function maskWebhookUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    return `${parsed.protocol}//${parsed.hostname}/••••`;
  } catch {
    return null;
  }
}

export async function readNotificationSettings(
  settingsPath = NOTIFICATION_SETTINGS_FILE
): Promise<NotificationSettingsRecord> {
  try {
    const raw = await fs.readFile(settingsPath, 'utf8');
    const parsed = JSON.parse(raw) as Partial<NotificationSettingsRecord>;
    return {
      webhookEnabled: typeof parsed.webhookEnabled === 'boolean' ? parsed.webhookEnabled : true,
      webhookUrl: typeof parsed.webhookUrl === 'string' ? parsed.webhookUrl : '',
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null,
      lastDeliveryStatus:
        parsed.lastDeliveryStatus === 'sent' || parsed.lastDeliveryStatus === 'failed'
          ? parsed.lastDeliveryStatus
          : 'never',
      lastDeliveryAt: typeof parsed.lastDeliveryAt === 'string' ? parsed.lastDeliveryAt : null,
      lastDeliveryCode: typeof parsed.lastDeliveryCode === 'number' ? parsed.lastDeliveryCode : null,
      lastDeliveryError: typeof parsed.lastDeliveryError === 'string' ? parsed.lastDeliveryError : null,
    };
  } catch (err) {
    if ((err as NodeJS.ErrnoException)?.code === 'ENOENT') {
      return { ...DEFAULT_SETTINGS };
    }
    throw err;
  }
}

export async function resolveEffectiveWebhookConfig(
  settingsPath = NOTIFICATION_SETTINGS_FILE
): Promise<{
  settings: NotificationSettingsRecord;
  source: 'panel' | 'env' | 'none';
  rawUrl: string;
  configured: boolean;
}> {
  const settings = await readNotificationSettings(settingsPath);
  const panelUrl = settings.webhookUrl.trim();
  const envUrl = (process.env.WEBHOOK_NOTIFICATION_URL ?? '').trim();

  if (panelUrl) {
    return {
      settings,
      source: 'panel',
      rawUrl: panelUrl,
      configured: settings.webhookEnabled,
    };
  }

  if (envUrl) {
    return {
      settings,
      source: 'env',
      rawUrl: envUrl,
      configured: settings.webhookEnabled,
    };
  }

  return {
    settings,
    source: 'none',
    rawUrl: '',
    configured: false,
  };
}

export async function getPublicNotificationStatus(
  settingsPath = NOTIFICATION_SETTINGS_FILE
): Promise<NotificationPublicStatus> {
  const { settings, source, rawUrl, configured } = await resolveEffectiveWebhookConfig(settingsPath);
  return {
    webhookEnabled: settings.webhookEnabled,
    configured,
    source,
    maskedUrl: rawUrl ? maskWebhookUrl(rawUrl) : null,
    updatedAt: settings.updatedAt,
    lastDeliveryStatus: settings.lastDeliveryStatus,
    lastDeliveryAt: settings.lastDeliveryAt,
    lastDeliveryCode: settings.lastDeliveryCode,
    lastDeliveryError: settings.lastDeliveryError,
  };
}

export async function updateNotificationSettings(
  patch: {
    webhookEnabled?: boolean;
    webhookUrl?: string;
    clearWebhook?: boolean;
  },
  settingsPath = NOTIFICATION_SETTINGS_FILE
): Promise<{ ok: boolean; status?: NotificationPublicStatus; error?: string }> {
  const current = await readNotificationSettings(settingsPath);
  let nextUrl = current.webhookUrl;

  if (patch.clearWebhook) {
    nextUrl = '';
  } else if (typeof patch.webhookUrl === 'string' && patch.webhookUrl.trim().length > 0) {
    const check = await validateWebhookUrlSafety(patch.webhookUrl);
    if (!check.ok || !check.normalizedUrl) {
      return { ok: false, error: check.error ?? 'invalid_webhook_url' };
    }
    nextUrl = check.normalizedUrl;
  }

  const nextSettings: NotificationSettingsRecord = {
    ...current,
    webhookEnabled:
      typeof patch.webhookEnabled === 'boolean' ? patch.webhookEnabled : current.webhookEnabled,
    webhookUrl: nextUrl,
    updatedAt: new Date().toISOString(),
  };

  await atomicWriteJson(settingsPath, nextSettings);
  const status = await getPublicNotificationStatus(settingsPath);
  return { ok: true, status };
}

async function recordDeliveryOutcome(
  outcome: {
    status: 'sent' | 'failed';
    code: number | null;
    error: string | null;
  },
  settingsPath = NOTIFICATION_SETTINGS_FILE
): Promise<void> {
  const current = await readNotificationSettings(settingsPath);
  const updated: NotificationSettingsRecord = {
    ...current,
    lastDeliveryStatus: outcome.status,
    lastDeliveryAt: new Date().toISOString(),
    lastDeliveryCode: outcome.code,
    lastDeliveryError: outcome.error,
  };
  await atomicWriteJson(settingsPath, updated);
}

export async function dispatchNotificationWebhook(
  record: StoredSubmission | { event: 'omar_opportunities_test'; createdAt: string },
  settingsPath = NOTIFICATION_SETTINGS_FILE
): Promise<{ configured: boolean; dispatched: boolean; statusCode?: number; error?: string }> {
  const { configured, rawUrl } = await resolveEffectiveWebhookConfig(settingsPath);
  if (!configured || !rawUrl) {
    return { configured: false, dispatched: false };
  }

  const safety = await validateWebhookUrlSafety(rawUrl, { resolveDns: true });
  if (!safety.ok || !safety.normalizedUrl) {
    await recordDeliveryOutcome(
      { status: 'failed', code: null, error: safety.error ?? 'unsafe_webhook_url' },
      settingsPath
    );
    return { configured: true, dispatched: false, error: safety.error };
  }

  const bodyPayload =
    'referenceCode' in record
      ? {
          event: 'omar_portfolio_submission',
          referenceCode: record.referenceCode,
          kind: record.kind,
          category: record.category,
          summaryTitle: record.summaryTitle,
          createdAt: record.createdAt,
        }
      : {
          event: 'omar_opportunities_test',
          message: 'Test notification from OMAR Opportunities Center.',
          createdAt: record.createdAt,
        };

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);
    const res = await fetch(safety.normalizedUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      redirect: 'error',
      signal: controller.signal,
      body: JSON.stringify(bodyPayload),
    });
    clearTimeout(timer);

    if (res.ok) {
      await recordDeliveryOutcome({ status: 'sent', code: res.status, error: null }, settingsPath);
      return { configured: true, dispatched: true, statusCode: res.status };
    }

    await recordDeliveryOutcome(
      { status: 'failed', code: res.status, error: `HTTP ${res.status}` },
      settingsPath
    );
    return { configured: true, dispatched: false, statusCode: res.status, error: `http_${res.status}` };
  } catch {
    await recordDeliveryOutcome(
      { status: 'failed', code: null, error: 'request_failed' },
      settingsPath
    );
    return { configured: true, dispatched: false, error: 'request_failed' };
  }
}
