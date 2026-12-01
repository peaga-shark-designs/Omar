import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import {
  BUDGET_OPTIONS,
  CONTACT_REASON_OPTIONS,
  SUBMISSION_STATUS_OPTIONS,
  TIMELINE_OPTIONS,
  classifyContactSubmission,
  classifyHireSubmission,
  validateContactPayload,
  validateHirePayload,
  type StoredSubmission,
  type SubmissionCategory,
  type SubmissionStatus,
} from './src/utils/submissionSchema.ts';
import {
  SlidingWindowRateLimiter,
  getAdminAuthStatus,
  issueAdminBearerToken,
  registerInitialAdminAccount,
  updateAdminPassword,
  verifyAdminBearerToken,
  verifyAdminEmailPassword,
  verifyOptionalEnvAccessKey,
} from './server/auth.ts';
import {
  appendSubmission,
  dispatchNotificationWebhook,
  filterSubmissions,
  getPublicNotificationStatus,
  readAllSubmissions,
  resolveEffectiveWebhookConfig,
  updateNotificationSettings,
  updateSubmissionById,
} from './server/storage.ts';

const PORT = Number(process.env.PORT ?? 3000);
const isProduction = process.env.NODE_ENV === 'production';

const submissionLimiter = new SlidingWindowRateLimiter(10 * 60 * 1000, 8);
const authLimiter = new SlidingWindowRateLimiter(15 * 60 * 1000, 12);

function getClientIp(req: express.Request): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) {
    return fwd.split(',')[0].trim();
  }
  return req.ip || 'unknown';
}

function generateReferenceCode(prefix: 'MSG' | 'PRP'): string {
  const token = crypto.randomBytes(3).toString('hex').toUpperCase();
  const y = new Date().getUTCFullYear().toString().slice(-2);
  return `OMR-${prefix}-${y}-${token}`;
}

export async function createApp() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', async (_req, res) => {
    const webhook = await resolveEffectiveWebhookConfig();
    const authStatus = await getAdminAuthStatus();
    res.json({
      ok: true,
      persistence: 'server_store',
      webhookConfigured: webhook.configured,
      adminConfigured: authStatus.configured,
    });
  });

  app.post('/api/submissions/contact', async (req, res) => {
    const ip = getClientIp(req);
    const rate = submissionLimiter.check(`contact:${ip}`);
    if (!rate.allowed) {
      res.setHeader('Retry-After', String(rate.retryAfterSec));
      res.status(429).json({ ok: false, error: 'rate_limited', retryAfterSec: rate.retryAfterSec });
      return;
    }

    const validation = validateContactPayload(req.body, { enforceDwellMs: 1200 });
    if (!validation.ok || !validation.data) {
      res.status(400).json({
        ok: false,
        error: validation.spamDetected ? 'spam_rejected' : 'validation_failed',
        errors: validation.errors,
      });
      return;
    }

    const data = validation.data;
    const now = new Date().toISOString();
    const category = classifyContactSubmission(data.reason);
    const reasonLabel =
      CONTACT_REASON_OPTIONS.find((opt) => opt.value === data.reason)?.pt ?? data.reason;

    const record: StoredSubmission = {
      id: crypto.randomUUID(),
      referenceCode: generateReferenceCode('MSG'),
      kind: 'contact',
      category,
      status: 'new',
      createdAt: now,
      updatedAt: now,
      privateNotes: '',
      contactName: data.name,
      contactEmail: data.email,
      organization: data.organization ?? '',
      summaryTitle: data.subject,
      summarySubtitle: reasonLabel,
      payload: {
        reason: data.reason,
        message: data.message,
      },
    };

    await appendSubmission(record);
    const notify = await dispatchNotificationWebhook(record);

    res.status(201).json({
      ok: true,
      referenceCode: record.referenceCode,
      category: record.category,
      createdAt: record.createdAt,
      notification: notify,
    });
  });

  app.post('/api/submissions/hire', async (req, res) => {
    const ip = getClientIp(req);
    const rate = submissionLimiter.check(`hire:${ip}`);
    if (!rate.allowed) {
      res.setHeader('Retry-After', String(rate.retryAfterSec));
      res.status(429).json({ ok: false, error: 'rate_limited', retryAfterSec: rate.retryAfterSec });
      return;
    }

    const validation = validateHirePayload(req.body, { enforceDwellMs: 1200 });
    if (!validation.ok || !validation.data) {
      res.status(400).json({
        ok: false,
        error: validation.spamDetected ? 'spam_rejected' : 'validation_failed',
        errors: validation.errors,
      });
      return;
    }

    const data = validation.data;
    const now = new Date().toISOString();
    const category = classifyHireSubmission(data.selectedAreas, data.selectedCapabilities);
    const budgetLabel = BUDGET_OPTIONS.find((b) => b.value === data.budget)?.pt ?? data.budget;
    const timelineLabel = TIMELINE_OPTIONS.find((tl) => tl.value === data.timeline)?.pt ?? data.timeline;

    const record: StoredSubmission = {
      id: crypto.randomUUID(),
      referenceCode: generateReferenceCode('PRP'),
      kind: 'hire',
      category,
      status: 'new',
      createdAt: now,
      updatedAt: now,
      privateNotes: '',
      contactName: data.contactName,
      contactEmail: data.contactEmail,
      organization: data.organization ?? '',
      summaryTitle: data.projectName,
      summarySubtitle: `${budgetLabel} · ${timelineLabel}`,
      payload: {
        selectedAreas: data.selectedAreas,
        selectedCapabilities: data.selectedCapabilities,
        projectDescription: data.projectDescription,
        projectObjectives: data.projectObjectives,
        desiredFeatures: data.desiredFeatures,
        referencesLinks: data.referencesLinks,
        budget: data.budget,
        timeline: data.timeline,
        website: data.website,
        additionalNotes: data.additionalNotes,
      },
    };

    await appendSubmission(record);
    const notify = await dispatchNotificationWebhook(record);

    res.status(201).json({
      ok: true,
      referenceCode: record.referenceCode,
      category: record.category,
      createdAt: record.createdAt,
      notification: notify,
    });
  });

  // Admin Authentication Status (never leaks emails or keys)
  app.get('/api/admin/auth-status', async (_req, res) => {
    const status = await getAdminAuthStatus();
    res.json(status);
  });

  // Primary first-run setup: register admin email + hashed password atomically
  app.post('/api/admin/register-initial', async (req, res) => {
    const ip = getClientIp(req);
    const rate = authLimiter.check(`auth:${ip}`);
    if (!rate.allowed) {
      res.setHeader('Retry-After', String(rate.retryAfterSec));
      res.status(429).json({ ok: false, error: 'rate_limited', retryAfterSec: rate.retryAfterSec });
      return;
    }

    const email = typeof req.body?.email === 'string' ? req.body.email : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const result = await registerInitialAdminAccount(email, password);
    if (!result.ok || !result.email) {
      res.status(400).json({ ok: false, error: result.error });
      return;
    }

    const session = issueAdminBearerToken(result.email, 'password');
    res.status(201).json({
      ok: true,
      token: session.token,
      expiresAt: session.expiresAt,
      email: result.email,
      authMethod: 'password',
    });
  });

  // Login supporting Email + Password (primary) OR optional ADMIN_ACCESS_KEY (secondary fallback)
  app.post('/api/admin/login', async (req, res) => {
    const ip = getClientIp(req);
    const rate = authLimiter.check(`auth:${ip}`);
    if (!rate.allowed) {
      res.setHeader('Retry-After', String(rate.retryAfterSec));
      res.status(429).json({ ok: false, error: 'rate_limited', retryAfterSec: rate.retryAfterSec });
      return;
    }

    const email = typeof req.body?.email === 'string' ? req.body.email : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const accessKey = typeof req.body?.accessKey === 'string' ? req.body.accessKey : '';

    if (accessKey.trim().length > 0 && !password) {
      if (!verifyOptionalEnvAccessKey(accessKey)) {
        res.status(401).json({ ok: false, error: 'invalid_credentials' });
        return;
      }
      const session = issueAdminBearerToken('server-access-key', 'access_key');
      res.json({
        ok: true,
        token: session.token,
        expiresAt: session.expiresAt,
        email: 'server-access-key',
        authMethod: 'access_key',
      });
      return;
    }

    const verified = await verifyAdminEmailPassword(email, password);
    if (!verified.ok || !verified.email) {
      res.status(401).json({ ok: false, error: 'invalid_credentials' });
      return;
    }

    const session = issueAdminBearerToken(verified.email, 'password');
    res.json({
      ok: true,
      token: session.token,
      expiresAt: session.expiresAt,
      email: verified.email,
      authMethod: 'password',
    });
  });

  // Protected Admin Middleware
  const requireAdmin: express.RequestHandler = (req, res, next) => {
    const session = verifyAdminBearerToken(req.headers.authorization);
    if (!session.ok || !session.email) {
      res.status(401).json({ ok: false, error: 'unauthorized' });
      return;
    }
    res.locals.adminEmail = session.email;
    res.locals.adminAuthMethod = session.authMethod;
    next();
  };

  app.get('/api/admin/session', requireAdmin, async (_req, res) => {
    const authStatus = await getAdminAuthStatus();
    res.json({
      ok: true,
      email: res.locals.adminEmail,
      authMethod: res.locals.adminAuthMethod,
      emailAccountConfigured: authStatus.emailAccountConfigured,
      accessKeyConfigured: authStatus.accessKeyConfigured,
    });
  });

  app.post('/api/admin/change-password', requireAdmin, async (req, res) => {
    if (res.locals.adminAuthMethod !== 'password') {
      res.status(400).json({ ok: false, error: 'password_login_required' });
      return;
    }

    const currentPassword =
      typeof req.body?.currentPassword === 'string' ? req.body.currentPassword : '';
    const newPassword = typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';

    const result = await updateAdminPassword(
      String(res.locals.adminEmail),
      currentPassword,
      newPassword
    );
    if (!result.ok) {
      res.status(400).json({ ok: false, error: result.error });
      return;
    }

    res.json({ ok: true });
  });

  app.get('/api/admin/requests', requireAdmin, async (req, res) => {
    const all = await readAllSubmissions();
    const category =
      typeof req.query.category === 'string'
        ? (req.query.category as SubmissionCategory | 'all')
        : 'all';
    const status =
      typeof req.query.status === 'string' ? (req.query.status as SubmissionStatus | 'all') : 'all';
    const q = typeof req.query.q === 'string' ? req.query.q : '';

    const items = filterSubmissions(all, { category, status, q });
    res.json({
      ok: true,
      total: all.length,
      items,
    });
  });

  app.patch('/api/admin/requests/:id', requireAdmin, async (req, res) => {
    const id = typeof req.params.id === 'string' ? req.params.id : '';
    const rawStatus = typeof req.body?.status === 'string' ? req.body.status : undefined;
    const rawNotes = typeof req.body?.privateNotes === 'string' ? req.body.privateNotes : undefined;

    if (rawStatus !== undefined && !SUBMISSION_STATUS_OPTIONS.some((s) => s.value === rawStatus)) {
      res.status(400).json({ ok: false, error: 'invalid_status' });
      return;
    }

    const updated = await updateSubmissionById(id, {
      status: rawStatus as SubmissionStatus | undefined,
      privateNotes: rawNotes,
    });

    if (!updated) {
      res.status(404).json({ ok: false, error: 'not_found' });
      return;
    }

    res.json({ ok: true, item: updated });
  });

  // Protected Notification Settings Endpoints (never leaks raw webhook URLs or secrets)
  app.get('/api/admin/notifications', requireAdmin, async (_req, res) => {
    const status = await getPublicNotificationStatus();
    res.json({ ok: true, status });
  });

  app.put('/api/admin/notifications', requireAdmin, async (req, res) => {
    const webhookEnabled =
      typeof req.body?.webhookEnabled === 'boolean' ? req.body.webhookEnabled : undefined;
    const webhookUrl = typeof req.body?.webhookUrl === 'string' ? req.body.webhookUrl : undefined;
    const clearWebhook = req.body?.clearWebhook === true;

    const result = await updateNotificationSettings({
      webhookEnabled,
      webhookUrl,
      clearWebhook,
    });

    if (!result.ok || !result.status) {
      res.status(400).json({ ok: false, error: result.error ?? 'invalid_settings' });
      return;
    }

    res.json({ ok: true, status: result.status });
  });

  app.post('/api/admin/notifications/test', requireAdmin, async (_req, res) => {
    const active = await resolveEffectiveWebhookConfig();
    if (!active.configured || !active.rawUrl) {
      res.status(400).json({ ok: false, error: 'webhook_not_configured' });
      return;
    }

    const delivery = await dispatchNotificationWebhook({
      event: 'omar_opportunities_test',
      createdAt: new Date().toISOString(),
    });
    const status = await getPublicNotificationStatus();

    res.status(delivery.dispatched ? 200 : 502).json({
      ok: delivery.dispatched,
      delivery,
      status,
    });
  });

  if (!isProduction) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('/{*splat}', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  return app;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename)) {
  const app = await createApp();
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`OMAR portfolio server listening on http://localhost:${PORT}`);
  });
}
