import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS } from '../data/projects';
import {
  buildSearchEntries,
  filterProjectsByCategory,
  getAdjacentProjects,
  normalizeSearchText,
  resolveInitialLanguage,
  resolveInitialTheme,
  searchPortfolioEntries,
} from './portfolioLogic';
import {
  classifyContactSubmission,
  classifyHireSubmission,
  isSafeHttpUrl,
  validateContactPayload,
  validateHirePayload,
} from './submissionSchema';
import {
  computeDampedAlpha,
  computeMagneticTarget,
  hasPointerSettled,
  lerpPoint,
} from './cursorMath';
import {
  SlidingWindowRateLimiter,
  getAdminAuthStatus,
  issueAdminBearerToken,
  registerInitialAdminAccount,
  updateAdminPassword,
  verifyAdminBearerToken,
  verifyAdminEmailPassword,
} from '../../server/auth';
import {
  dispatchNotificationWebhook,
  maskWebhookUrl,
  updateNotificationSettings,
  validateWebhookUrlSafety,
} from '../../server/storage';

test('catalog contains exclusively the 5 mandatory projects with 2 featured', () => {
  assert.equal(PROJECTS.length, 5);
  const slugs = PROJECTS.map((p) => p.slug);
  assert.deepEqual(slugs, [
    'shark-store',
    'shark-control-center',
    'spawnin-enterprise-systems',
    'sapwin-enterprise-systems',
    'txica-moca',
  ]);
  const featured = PROJECTS.filter((p) => p.featured).map((p) => p.slug);
  assert.deepEqual(featured, ['shark-store', 'shark-control-center']);
});

test('Shark Control Center explicitly distinguishes implemented and planned modules', () => {
  const scc = PROJECTS.find((p) => p.slug === 'shark-control-center');
  assert.ok(scc?.modules && scc.modules.length >= 4);
  const implemented = scc.modules.filter((m) => m.status === 'implemented');
  const planned = scc.modules.filter((m) => m.status === 'planned');
  assert.ok(implemented.length > 0);
  assert.ok(planned.length > 0);
});

test('filterProjectsByCategory returns expected subsets', () => {
  assert.equal(filterProjectsByCategory(PROJECTS, 'all').length, 5);
  assert.deepEqual(
    filterProjectsByCategory(PROJECTS, 'branding').map((p) => p.slug),
    ['shark-store', 'txica-moca']
  );
  assert.deepEqual(
    filterProjectsByCategory(PROJECTS, 'software').map((p) => p.slug),
    ['shark-control-center']
  );
  assert.deepEqual(
    filterProjectsByCategory(PROJECTS, 'enterprise').map((p) => p.slug),
    ['spawnin-enterprise-systems', 'sapwin-enterprise-systems']
  );
});

test('getAdjacentProjects wraps cleanly across all five case studies', () => {
  const first = getAdjacentProjects(PROJECTS, 'shark-store');
  assert.equal(first.previous?.slug, 'txica-moca');
  assert.equal(first.next?.slug, 'shark-control-center');

  const last = getAdjacentProjects(PROJECTS, 'txica-moca');
  assert.equal(last.previous?.slug, 'sapwin-enterprise-systems');
  assert.equal(last.next?.slug, 'shark-store');

  const missing = getAdjacentProjects(PROJECTS, 'non-existent');
  assert.equal(missing.previous, null);
  assert.equal(missing.next, null);
});

test('searchPortfolioEntries matches diacritic-insensitively across Portuguese and English including /contact and /hire', () => {
  const ptEntries = buildSearchEntries('pt');
  const txicaResults = searchPortfolioEntries(ptEntries, 'moca');
  assert.equal(txicaResults[0]?.id, 'project-txica-moca');

  const discordResults = searchPortfolioEntries(ptEntries, 'Discord');
  assert.ok(discordResults.some((r) => r.id === 'project-shark-control-center'));
  assert.ok(discordResults.some((r) => r.id === 'tech-discord-api'));

  const hireResults = searchPortfolioEntries(ptEntries, 'Contratar');
  assert.ok(hireResults.some((r) => r.to === '/hire'));

  const contactResults = searchPortfolioEntries(ptEntries, 'Contactar');
  assert.ok(contactResults.some((r) => r.to === '/contact'));

  const emptyResults = searchPortfolioEntries(ptEntries, 'zzznonexistentxyz');
  assert.equal(emptyResults.length, 0);
});

test('normalizeSearchText strips Portuguese diacritics accurately', () => {
  assert.equal(normalizeSearchText('Txica Moça — Inovação'), 'txica moca — inovacao');
});

test('resolveInitialTheme respects stored choice and defaults to primary dark identity', () => {
  assert.equal(resolveInitialTheme('light', false), 'light');
  assert.equal(resolveInitialTheme('dark', true), 'dark');
  assert.equal(resolveInitialTheme(null, true), 'dark');
  assert.equal(resolveInitialTheme(null, false), 'dark');
});

test('resolveInitialLanguage defaults to pt-PT unless en is stored', () => {
  assert.equal(resolveInitialLanguage(null), 'pt');
  assert.equal(resolveInitialLanguage('en'), 'en');
  assert.equal(resolveInitialLanguage('invalid'), 'pt');
});

test('validateContactPayload validates fields, enforces privacy consent, and blocks honeypot/dwell spam', () => {
  const valid = validateContactPayload(
    {
      name: 'Joana Almeida',
      email: 'Joana@Example.pt',
      organization: 'Studio Norte',
      reason: 'partnerships',
      subject: 'Parceria em produto digital',
      message: 'Gostaria de conversar sobre uma possível colaboração técnica e criativa.',
      privacyAccepted: true,
      websiteTrap: '',
      formOpenedAt: 1000,
    },
    { enforceDwellMs: 1200, nowMs: 5000 }
  );
  assert.equal(valid.ok, true);
  assert.equal(valid.data?.email, 'joana@example.pt');

  const spamTrap = validateContactPayload({
    name: 'Bot',
    email: 'bot@example.com',
    reason: 'general',
    subject: 'Offer',
    message: 'Spam text here that is long enough',
    privacyAccepted: true,
    websiteTrap: 'http://spam.example',
  });
  assert.equal(spamTrap.ok, false);
  assert.equal(spamTrap.spamDetected, true);

  const tooFast = validateContactPayload(
    {
      name: 'Fast Bot',
      email: 'fast@example.com',
      reason: 'general',
      subject: 'Hello',
      message: 'Very quick automated form submission text.',
      privacyAccepted: true,
      formOpenedAt: 4500,
    },
    { enforceDwellMs: 1500, nowMs: 5000 }
  );
  assert.equal(tooFast.ok, false);
  assert.equal(tooFast.spamDetected, true);

  const invalidFields = validateContactPayload({
    name: 'A',
    email: 'not-an-email',
    reason: 'invalid_reason',
    subject: 'Hi',
    message: 'short',
    privacyAccepted: false,
  });
  assert.equal(invalidFields.ok, false);
  assert.ok(invalidFields.errors.name);
  assert.ok(invalidFields.errors.email);
  assert.ok(invalidFields.errors.reason);
  assert.ok(invalidFields.errors.subject);
  assert.ok(invalidFields.errors.message);
  assert.ok(invalidFields.errors.privacyAccepted);
});

test('validateHirePayload checks areas, budget, timeline, URL scheme safety, and classifies categories', () => {
  assert.equal(isSafeHttpUrl('https://omar.pt'), true);
  assert.equal(isSafeHttpUrl('http://example.com'), true);
  assert.equal(isSafeHttpUrl('javascript:alert(1)'), false);
  assert.equal(isSafeHttpUrl('data:text/html,<script>'), false);

  const validProposal = validateHirePayload({
    selectedAreas: ['software_dev', 'branding_design'],
    selectedCapabilities: ['websites', 'visual-identity'],
    projectName: 'Plataforma Atlas',
    projectDescription: 'Construção de plataforma web e identidade visual moderna.',
    projectObjectives: 'Lançar versão inicial estruturada.',
    desiredFeatures: 'Autenticação e painel modular.',
    budget: '1000_2500',
    timeline: '1_to_3_months',
    contactName: 'Miguel Costa',
    contactEmail: 'miguel@atlas.pt',
    website: 'https://atlas.pt',
    privacyAccepted: true,
  });
  assert.equal(validProposal.ok, true);
  assert.equal(classifyHireSubmission(['software_dev'], ['websites']), 'project_proposal');
  assert.equal(classifyHireSubmission(['partnerships_collab'], ['tech-collaboration']), 'collaboration_request');
  assert.equal(classifyHireSubmission(['partnerships_collab'], ['prof-opportunities']), 'professional_opportunity');
  assert.equal(classifyContactSubmission('opportunities'), 'professional_opportunity');
  assert.equal(classifyContactSubmission('partnerships'), 'collaboration_request');
  assert.equal(classifyContactSubmission('general'), 'contact_message');

  const unsafeWebsite = validateHirePayload({
    selectedAreas: ['software_dev'],
    selectedCapabilities: [],
    projectName: 'Teste',
    projectDescription: 'Descrição suficientemente longa para passar validação.',
    budget: 'tbd',
    timeline: 'tbd',
    contactName: 'Teste',
    contactEmail: 'teste@example.com',
    website: 'javascript:alert(1)',
    privacyAccepted: true,
  });
  assert.equal(unsafeWebsite.ok, false);
  assert.equal(unsafeWebsite.errors.website, 'website_invalid_url');
});

test('SlidingWindowRateLimiter enforces per-key window limits accurately', () => {
  const limiter = new SlidingWindowRateLimiter(10_000, 2);
  assert.equal(limiter.check('127.0.0.1', 1000).allowed, true);
  assert.equal(limiter.check('127.0.0.1', 2000).allowed, true);
  const blocked = limiter.check('127.0.0.1', 3000);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSec >= 1);
  // After window expires, requests are allowed again
  assert.equal(limiter.check('127.0.0.1', 12000).allowed, true);
});

test('email and password admin auth registers atomically once, verifies credentials, rotates password, and issues valid Bearer tokens', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'omar-auth-test-'));
  const authFile = path.join(tmpDir, 'admin-auth.json');

  try {
    const initialStatus = await getAdminAuthStatus(authFile);
    assert.equal(initialStatus.emailAccountConfigured, false);

    const reg = await registerInitialAdminAccount('Owner@Omar.pt', 'StrongPass2026!', authFile);
    assert.equal(reg.ok, true);
    assert.equal(reg.email, 'owner@omar.pt');

    // Duplicate registration must be rejected atomically
    const dup = await registerInitialAdminAccount('other@example.com', 'AnotherPass2026!', authFile);
    assert.equal(dup.ok, false);
    assert.equal(dup.error, 'already_registered');

    // Verify login credentials
    const badPw = await verifyAdminEmailPassword('owner@omar.pt', 'WrongPass!', authFile);
    assert.equal(badPw.ok, false);

    const goodLogin = await verifyAdminEmailPassword('OWNER@omar.pt', 'StrongPass2026!', authFile);
    assert.equal(goodLogin.ok, true);
    assert.equal(goodLogin.email, 'owner@omar.pt');

    // Change password requires accurate current password
    const badChange = await updateAdminPassword('owner@omar.pt', 'WrongPass!', 'UpdatedPass2026!', authFile);
    assert.equal(badChange.ok, false);

    const goodChange = await updateAdminPassword('owner@omar.pt', 'StrongPass2026!', 'UpdatedPass2026!', authFile);
    assert.equal(goodChange.ok, true);

    const newLogin = await verifyAdminEmailPassword('owner@omar.pt', 'UpdatedPass2026!', authFile);
    assert.equal(newLogin.ok, true);

    // Bearer token check
    const issued = issueAdminBearerToken('owner@omar.pt', 'password');
    const verified = verifyAdminBearerToken(`Bearer ${issued.token}`);
    assert.equal(verified.ok, true);
    assert.equal(verified.email, 'owner@omar.pt');
    assert.equal(verifyAdminBearerToken(`Bearer ${issued.token}tampered`).ok, false);
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

test('optional webhook notification settings work without config, enforce HTTPS/public hosts, and mask stored secrets', async () => {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'omar-notif-test-'));
  const settingsFile = path.join(tmpDir, 'notification-settings.json');
  const prevEnvWebhook = process.env.WEBHOOK_NOTIFICATION_URL;
  delete process.env.WEBHOOK_NOTIFICATION_URL;

  try {
    // Unconfigured webhook must report configured=false and never simulate dispatched=true
    const emptyDispatch = await dispatchNotificationWebhook(
      { event: 'omar_opportunities_test', createdAt: new Date().toISOString() },
      settingsFile
    );
    assert.deepEqual(emptyDispatch, { configured: false, dispatched: false });

    // SSRF & protocol guards
    assert.equal((await validateWebhookUrlSafety('http://hooks.example.com/1')).ok, false);
    assert.equal((await validateWebhookUrlSafety('https://localhost/hook')).ok, false);
    assert.equal((await validateWebhookUrlSafety('https://127.0.0.1/hook')).ok, false);
    assert.equal((await validateWebhookUrlSafety('https://169.254.169.254/latest')).ok, false);
    assert.equal((await validateWebhookUrlSafety('https://192.168.1.10/hook')).ok, false);

    // Valid HTTPS endpoint saves masked and toggles cleanly
    const saved = await updateNotificationSettings(
      {
        webhookEnabled: true,
        webhookUrl: 'https://hooks.example.com/services/secret-token-xyz',
      },
      settingsFile
    );
    assert.equal(saved.ok, true);
    assert.equal(saved.status?.configured, true);
    assert.equal(saved.status?.source, 'panel');
    assert.equal(saved.status?.maskedUrl, 'https://hooks.example.com/••••');
    assert.equal(maskWebhookUrl('https://hooks.example.com/abc/123?k=secret'), 'https://hooks.example.com/••••');

    const cleared = await updateNotificationSettings({ clearWebhook: true }, settingsFile);
    assert.equal(cleared.ok, true);
    assert.equal(cleared.status?.configured, false);
    assert.equal(cleared.status?.source, 'none');
    assert.equal(cleared.status?.maskedUrl, null);
  } finally {
    if (prevEnvWebhook !== undefined) {
      process.env.WEBHOOK_NOTIFICATION_URL = prevEnvWebhook;
    }
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});

test('damped cursor lerp is frame-rate independent and reduces latency cleanly', () => {
  const dt60 = 1 / 60;
  const dt120 = 1 / 120;

  // One 60Hz step from (0,0) -> (100,0)
  const p60 = lerpPoint({ x: 0, y: 0 }, { x: 100, y: 0 }, computeDampedAlpha(28, dt60));

  // Two 120Hz steps from (0,0) -> (100,0) must match one 60Hz step mathematically
  const alpha120 = computeDampedAlpha(28, dt120);
  const p120Step1 = lerpPoint({ x: 0, y: 0 }, { x: 100, y: 0 }, alpha120);
  const p120Step2 = lerpPoint(p120Step1, { x: 100, y: 0 }, alpha120);

  assert.ok(Math.abs(p60.x - p120Step2.x) < 1e-9);
  assert.ok(p60.x > 35, 'high damping alpha should cover >35% distance on first 60Hz frame');
  assert.equal(hasPointerSettled({ x: 99.97, y: 0.02 }, { x: 100, y: 0 }, 0.05), true);
  assert.equal(hasPointerSettled({ x: 99.5, y: 0 }, { x: 100, y: 0 }, 0.05), false);
});

test('magnetic navbar-monogram targeting pulls subtly toward emblem anchor and respects max offset', () => {
  const bounds = { left: 40, top: 20, width: 120, height: 40 };
  const pointer = { x: 150, y: 40 };
  const pulled = computeMagneticTarget(pointer, bounds, 0.28, 0.22, 0.5, 14);

  // Anchor x is 40 + 120*0.22 = 66.4, so cursor pulls left toward anchor but clamped to 14px max
  assert.ok(pulled.x < pointer.x);
  assert.ok(Math.abs(pulled.x - pointer.x) <= 14.0001);
  assert.equal(pulled.y, 40);

  // Null bounds falls back directly to pointer coordinates
  assert.deepEqual(computeMagneticTarget(pointer, null), pointer);
});

