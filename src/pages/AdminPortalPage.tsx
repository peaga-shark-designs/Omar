import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Archive,
  Bell,
  BellOff,
  Check,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  Search,
  Send,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { SpotlightCard } from '../components/SpotlightCard';
import { usePortfolio } from '../hooks/usePortfolioContext';
import {
  BUDGET_OPTIONS,
  CONTACT_REASON_OPTIONS,
  HIRE_COLLABORATION_AREAS,
  SUBMISSION_STATUS_OPTIONS,
  TIMELINE_OPTIONS,
  type StoredSubmission,
  type SubmissionCategory,
  type SubmissionStatus,
} from '../utils/submissionSchema';

interface AuthStatusResponse {
  emailAccountConfigured: boolean;
  accessKeyConfigured: boolean;
  configured: boolean;
}

interface NotificationStatusResponse {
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

function formatPayloadField(
  key: string,
  value: unknown,
  lang: 'pt' | 'en'
): { label: string; display: string } {
  const labels: Record<string, { pt: string; en: string }> = {
    reason: { pt: 'Motivo do contacto', en: 'Contact reason' },
    message: { pt: 'Mensagem', en: 'Message' },
    selectedAreas: { pt: 'Áreas de colaboração', en: 'Collaboration areas' },
    selectedCapabilities: { pt: 'Tópicos selecionados', en: 'Selected topics' },
    projectDescription: { pt: 'Descrição do projeto', en: 'Project description' },
    projectObjectives: { pt: 'Objetivos', en: 'Objectives' },
    desiredFeatures: { pt: 'Funcionalidades pretendidas', en: 'Desired features' },
    referencesLinks: { pt: 'Referências', en: 'References' },
    budget: { pt: 'Investimento indicativo', en: 'Indicative investment' },
    timeline: { pt: 'Prazo pretendido', en: 'Target timeline' },
    website: { pt: 'Website', en: 'Website' },
    additionalNotes: { pt: 'Informação adicional', en: 'Additional notes' },
  };

  const label = labels[key]?.[lang] ?? key;

  if (key === 'selectedAreas' && Array.isArray(value)) {
    const formatted = value
      .map((id) => HIRE_COLLABORATION_AREAS.find((a) => a.id === id)?.title[lang] ?? String(id))
      .join(' · ');
    return { label, display: formatted };
  }

  if (key === 'selectedCapabilities' && Array.isArray(value)) {
    const allCaps = HIRE_COLLABORATION_AREAS.flatMap((a) => a.capabilities);
    const formatted = value
      .map((cid) => allCaps.find((c) => c.id === cid)?.label[lang] ?? String(cid))
      .join(' · ');
    return { label, display: formatted };
  }

  if (key === 'budget' && typeof value === 'string') {
    return { label, display: BUDGET_OPTIONS.find((b) => b.value === value)?.[lang] ?? value };
  }

  if (key === 'timeline' && typeof value === 'string') {
    return { label, display: TIMELINE_OPTIONS.find((tl) => tl.value === value)?.[lang] ?? value };
  }

  if (key === 'reason' && typeof value === 'string') {
    return { label, display: CONTACT_REASON_OPTIONS.find((r) => r.value === value)?.[lang] ?? value };
  }

  return {
    label,
    display: Array.isArray(value) ? value.join(', ') : String(value),
  };
}

export function AdminPortalPage() {
  const { lang } = usePortfolio();

  const [authStatus, setAuthStatus] = useState<AuthStatusResponse | null>(null);
  const [loginMethod, setLoginMethod] = useState<'password' | 'access_key'>('password');

  // Bearer session token stays strictly in React memory (never persisted in localStorage/sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [sessionEmail, setSessionEmail] = useState<string>('');
  const [sessionAuthMethod, setSessionAuthMethod] = useState<'password' | 'access_key'>('password');

  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [accessKeyInput, setAccessKeyInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  // Active workspace tab
  const [activeTab, setActiveTab] = useState<'requests' | 'notifications' | 'account'>('requests');

  // Requests state
  const [items, setItems] = useState<StoredSubmission[]>([]);
  const [loadingItems, setLoadingItems] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<SubmissionCategory | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<SubmissionStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draftStatus, setDraftStatus] = useState<SubmissionStatus>('new');
  const [draftNotes, setDraftNotes] = useState('');
  const [savingUpdate, setSavingUpdate] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  // Notification settings state
  const [notifStatus, setNotifStatus] = useState<NotificationStatusResponse | null>(null);
  const [webhookEnabledDraft, setWebhookEnabledDraft] = useState(true);
  const [webhookUrlDraft, setWebhookUrlDraft] = useState('');
  const [notifBusy, setNotifBusy] = useState(false);
  const [notifFeedback, setNotifFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  // Password change state
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmNewPw, setConfirmNewPw] = useState('');
  const [pwBusy, setPwBusy] = useState(false);
  const [pwFeedback, setPwFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'OMAR Opportunities Center';
  }, [lang]);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/auth-status')
      .then((res) => res.json())
      .then((data: AuthStatusResponse) => {
        if (active && typeof data?.emailAccountConfigured === 'boolean') {
          setAuthStatus(data);
        }
      })
      .catch(() => {
        if (active) {
          setAuthStatus({
            emailAccountConfigured: true,
            accessKeyConfigured: false,
            configured: true,
          });
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const loadWorkspaceData = async (activeToken: string) => {
    setLoadingItems(true);
    try {
      const [reqRes, notifRes] = await Promise.all([
        fetch('/api/admin/requests', {
          headers: { Authorization: `Bearer ${activeToken}` },
        }),
        fetch('/api/admin/notifications', {
          headers: { Authorization: `Bearer ${activeToken}` },
        }),
      ]);

      if (reqRes.status === 401 || notifRes.status === 401) {
        setToken(null);
        return;
      }

      const reqData = await reqRes.json();
      if (reqData?.ok && Array.isArray(reqData.items)) {
        setItems(reqData.items);
        if (reqData.items.length > 0 && !selectedId) {
          setSelectedId(reqData.items[0].id);
        }
      }

      const notifData = await notifRes.json();
      if (notifData?.ok && notifData.status) {
        setNotifStatus(notifData.status);
        setWebhookEnabledDraft(Boolean(notifData.status.webhookEnabled));
      }
    } finally {
      setLoadingItems(false);
    }
  };

  useEffect(() => {
    if (token) {
      loadWorkspaceData(token);
    }
  }, [token]);

  const handleRegisterInitial = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailInput.trim())) {
      setAuthError(
        lang === 'pt' ? 'Indica um endereço de email válido.' : 'Please enter a valid email address.'
      );
      return;
    }
    if (passwordInput.trim().length < 10) {
      setAuthError(
        lang === 'pt'
          ? 'Define uma palavra-passe com pelo menos 10 caracteres.'
          : 'Please choose a password of at least 10 characters.'
      );
      return;
    }
    if (passwordInput !== confirmPasswordInput) {
      setAuthError(
        lang === 'pt' ? 'As palavras-passe não coincidem.' : 'Passwords do not match.'
      );
      return;
    }

    setAuthBusy(true);
    try {
      const res = await fetch('/api/admin/register-initial', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: emailInput.trim(),
          password: passwordInput,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.token) {
        setAuthError(
          res.status === 429
            ? lang === 'pt'
              ? 'Demasiadas tentativas. Aguarda antes de tentar novamente.'
              : 'Too many attempts. Please wait before retrying.'
            : lang === 'pt'
            ? 'Não foi possível criar a conta inicial de administração.'
            : 'Could not complete initial admin registration.'
        );
        return;
      }
      setPasswordInput('');
      setConfirmPasswordInput('');
      setAuthStatus((prev) => ({
        emailAccountConfigured: true,
        accessKeyConfigured: Boolean(prev?.accessKeyConfigured),
        configured: true,
      }));
      setSessionEmail(data.email ?? emailInput.trim().toLowerCase());
      setSessionAuthMethod('password');
      setToken(data.token);
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthBusy(true);
    try {
      const payload =
        loginMethod === 'access_key'
          ? { accessKey: accessKeyInput }
          : { email: emailInput.trim(), password: passwordInput };

      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.token) {
        setAuthError(
          res.status === 429
            ? lang === 'pt'
              ? 'Demasiadas tentativas. Aguarda antes de tentar novamente.'
              : 'Too many login attempts. Please wait before retrying.'
            : lang === 'pt'
            ? 'Credenciais inválidas.'
            : 'Invalid credentials.'
        );
        return;
      }
      setPasswordInput('');
      setAccessKeyInput('');
      setSessionEmail(data.email ?? emailInput.trim().toLowerCase());
      setSessionAuthMethod(data.authMethod === 'access_key' ? 'access_key' : 'password');
      setToken(data.token);
    } finally {
      setAuthBusy(false);
    }
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (q) {
        const hay = [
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
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, categoryFilter, statusFilter, searchQuery]);

  const activeItem = useMemo(
    () => items.find((i) => i.id === selectedId) ?? filteredItems[0] ?? null,
    [items, selectedId, filteredItems]
  );

  useEffect(() => {
    if (activeItem) {
      setDraftStatus(activeItem.status);
      setDraftNotes(activeItem.privateNotes);
      setSaveMessage(null);
    }
  }, [activeItem?.id]);

  const handleSaveUpdate = async (overrideStatus?: SubmissionStatus) => {
    if (!token || !activeItem) return;
    setSavingUpdate(true);
    setSaveMessage(null);
    const nextStatus = overrideStatus ?? draftStatus;

    try {
      const res = await fetch(`/api/admin/requests/${encodeURIComponent(activeItem.id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status: nextStatus,
          privateNotes: draftNotes,
        }),
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      const data = await res.json();
      if (data?.ok && data.item) {
        setItems((prev) => prev.map((it) => (it.id === data.item.id ? data.item : it)));
        setDraftStatus(data.item.status);
        setSaveMessage(lang === 'pt' ? 'Alterações guardadas' : 'Changes saved');
      }
    } finally {
      setSavingUpdate(false);
    }
  };

  const handleSaveNotifications = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setNotifFeedback(null);

    const candidate = webhookUrlDraft.trim();
    if (candidate) {
      try {
        const parsed = new URL(candidate);
        if (parsed.protocol !== 'https:') {
          setNotifFeedback({
            ok: false,
            text:
              lang === 'pt'
                ? 'O webhook deve utilizar um endereço HTTPS válido.'
                : 'Webhook URL must use a valid HTTPS address.',
          });
          return;
        }
      } catch {
        setNotifFeedback({
          ok: false,
          text: lang === 'pt' ? 'Endereço de webhook inválido.' : 'Invalid webhook URL.',
        });
        return;
      }
    }

    setNotifBusy(true);
    try {
      const res = await fetch('/api/admin/notifications', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          webhookEnabled: webhookEnabledDraft,
          webhookUrl: webhookUrlDraft.trim() || undefined,
        }),
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setNotifFeedback({
          ok: false,
          text:
            data?.error === 'https_required'
              ? lang === 'pt'
                ? 'O webhook deve utilizar um endereço HTTPS válido.'
                : 'Webhook URL must use a valid HTTPS address.'
              : data?.error === 'private_host_disallowed'
              ? lang === 'pt'
                ? 'Endereços locais ou privados não são permitidos por segurança.'
                : 'Local or private network addresses are disallowed.'
              : lang === 'pt'
              ? 'Endereço de webhook inválido.'
              : 'Invalid webhook URL.',
        });
        return;
      }
      setNotifStatus(data.status);
      setWebhookEnabledDraft(Boolean(data.status.webhookEnabled));
      setWebhookUrlDraft('');
      setNotifFeedback({
        ok: true,
        text:
          lang === 'pt'
            ? 'Configuração de notificações guardada no servidor.'
            : 'Notification settings saved on server.',
      });
    } finally {
      setNotifBusy(false);
    }
  };

  const handleClearWebhook = async () => {
    if (!token) return;
    setNotifBusy(true);
    setNotifFeedback(null);
    try {
      const res = await fetch('/api/admin/notifications', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          clearWebhook: true,
          webhookEnabled: webhookEnabledDraft,
        }),
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      const data = await res.json().catch(() => null);
      if (res.ok && data?.ok) {
        setNotifStatus(data.status);
        setWebhookUrlDraft('');
        setNotifFeedback({
          ok: true,
          text:
            lang === 'pt'
              ? 'Webhook removido do painel. O sistema continua a operar normalmente sem webhook.'
              : 'Panel webhook removed. The system continues to run normally without a webhook.',
        });
      }
    } finally {
      setNotifBusy(false);
    }
  };

  const handleTestWebhook = async () => {
    if (!token) return;
    setNotifFeedback(null);
    if (!notifStatus?.configured) {
      setNotifFeedback({
        ok: false,
        text:
          lang === 'pt'
            ? 'Nenhum webhook ativo configurado. Configura um URL HTTPS antes de testar.'
            : 'No active webhook is configured. Set an HTTPS URL before testing.',
      });
      return;
    }
    setNotifBusy(true);
    try {
      const res = await fetch('/api/admin/notifications/test', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      const data = await res.json().catch(() => null);
      if (data?.status) {
        setNotifStatus(data.status);
      }
      if (!res.ok || !data?.ok) {
        setNotifFeedback({
          ok: false,
          text:
            data?.error === 'webhook_not_configured'
              ? lang === 'pt'
                ? 'Nenhum webhook ativo configurado. Configura um URL HTTPS antes de testar.'
                : 'No active webhook is configured. Set an HTTPS URL before testing.'
              : lang === 'pt'
              ? `O envio real de teste falhou (${data?.delivery?.error ?? 'sem resposta'}).`
              : `Real test delivery failed (${data?.delivery?.error ?? 'no response'}).`,
        });
        return;
      }
      setNotifFeedback({
        ok: true,
        text:
          lang === 'pt'
            ? `Notificação de teste entregue com sucesso (HTTP ${data.delivery?.statusCode ?? 200}).`
            : `Test notification delivered successfully (HTTP ${data.delivery?.statusCode ?? 200}).`,
      });
    } finally {
      setNotifBusy(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setPwFeedback(null);
    if (newPw.trim().length < 10) {
      setPwFeedback({
        ok: false,
        text:
          lang === 'pt'
            ? 'A nova palavra-passe deve ter pelo menos 10 caracteres.'
            : 'New password must be at least 10 characters.',
      });
      return;
    }
    if (newPw !== confirmNewPw) {
      setPwFeedback({
        ok: false,
        text: lang === 'pt' ? 'As palavras-passe não coincidem.' : 'Passwords do not match.',
      });
      return;
    }
    setPwBusy(true);
    try {
      const res = await fetch('/api/admin/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ currentPassword: currentPw, newPassword: newPw }),
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setPwFeedback({
          ok: false,
          text:
            data?.error === 'invalid_current_password'
              ? lang === 'pt'
                ? 'A palavra-passe atual está incorreta.'
                : 'Current password is incorrect.'
              : lang === 'pt'
              ? 'Não foi possível atualizar a palavra-passe.'
              : 'Could not update password.',
        });
        return;
      }
      setCurrentPw('');
      setNewPw('');
      setConfirmNewPw('');
      setPwFeedback({
        ok: true,
        text:
          lang === 'pt' ? 'Palavra-passe atualizada no servidor.' : 'Password updated on server.',
      });
    } finally {
      setPwBusy(false);
    }
  };

  const categoryLabels: Record<SubmissionCategory, { pt: string; en: string }> = {
    contact_message: { pt: 'Mensagens de contacto', en: 'Contact messages' },
    project_proposal: { pt: 'Propostas de contratação', en: 'Hiring proposals' },
    collaboration_request: { pt: 'Pedidos de parceria', en: 'Partnership requests' },
    professional_opportunity: { pt: 'Oportunidades profissionais', en: 'Professional opportunities' },
  };

  const singleCategoryLabels: Record<SubmissionCategory, { pt: string; en: string }> = {
    contact_message: { pt: 'Mensagem de contacto', en: 'Contact message' },
    project_proposal: { pt: 'Proposta de contratação', en: 'Hiring proposal' },
    collaboration_request: { pt: 'Pedido de parceria', en: 'Partnership request' },
    professional_opportunity: { pt: 'Oportunidade profissional', en: 'Professional opportunity' },
  };

  const counts = useMemo(() => {
    return {
      total: items.length,
      contact_message: items.filter((i) => i.category === 'contact_message').length,
      project_proposal: items.filter((i) => i.category === 'project_proposal').length,
      collaboration_request: items.filter((i) => i.category === 'collaboration_request').length,
      professional_opportunity: items.filter((i) => i.category === 'professional_opportunity').length,
    };
  }, [items]);

  if (!token) {
    const showFirstRunSetup =
      authStatus !== null && !authStatus.emailAccountConfigured && loginMethod === 'password';

    return (
      <div className="relative overflow-hidden py-16 sm:py-24">
        <div className="max-w-md mx-auto px-4 relative z-10">
          <SpotlightCard className="rounded-3xl glass-panel p-7 sm:p-9 space-y-6">
            <div className="relative z-10 space-y-2">
              <div className="w-11 h-11 rounded-xl bg-black/[0.05] dark:bg-white/[0.06] border border-[var(--border-hairline)] flex items-center justify-center text-[#3E6B00] dark:text-[#BCFF60]">
                {showFirstRunSetup ? (
                  <KeyRound className="w-5 h-5" />
                ) : (
                  <Lock className="w-5 h-5" />
                )}
              </div>
              <div className="text-xs font-mono-tech text-[var(--text-muted)] pt-2">
                {lang === 'pt' ? 'Área Privada · OMAR.' : 'Private Area · OMAR.'}
              </div>
              <h1 className="font-display font-bold text-2xl text-[var(--text-primary)]">
                OMAR Opportunities Center
              </h1>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {showFirstRunSetup
                  ? lang === 'pt'
                    ? 'Configura a conta administrativa principal com email e palavra-passe para consultar e gerir contactos, propostas e oportunidades.'
                    : 'Create the primary administrator account with email and password to manage contacts, proposals, and opportunities.'
                  : lang === 'pt'
                  ? 'Autentica-te com o teu email e palavra-passe de administrador.'
                  : 'Sign in with your administrator email and password.'}
              </p>
            </div>

            {authStatus !== null && (
              <form
                onSubmit={showFirstRunSetup ? handleRegisterInitial : handleLogin}
                className="relative z-10 space-y-4"
              >
                {loginMethod === 'password' ? (
                  <>
                    <div className="space-y-1.5">
                      <label htmlFor="admin-email" className="block text-xs font-semibold text-[var(--text-primary)]">
                        {lang === 'pt' ? 'Email de administrador' : 'Administrator email'}
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="admin-email"
                          type="email"
                          required
                          autoComplete="email"
                          value={emailInput}
                          onChange={(e) => setEmailInput(e.target.value)}
                          placeholder="nome@exemplo.com"
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#3E6B00] dark:focus:border-[#BCFF60]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="admin-password" className="block text-xs font-semibold text-[var(--text-primary)]">
                        {lang === 'pt' ? 'Palavra-passe' : 'Password'}
                      </label>
                      <input
                        id="admin-password"
                        type="password"
                        required
                        autoComplete={showFirstRunSetup ? 'new-password' : 'current-password'}
                        value={passwordInput}
                        onChange={(e) => setPasswordInput(e.target.value)}
                        placeholder="••••••••••••"
                        className="w-full px-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#3E6B00] dark:focus:border-[#BCFF60]"
                      />
                    </div>

                    {showFirstRunSetup && (
                      <div className="space-y-1.5">
                        <label htmlFor="admin-password-confirm" className="block text-xs font-semibold text-[var(--text-primary)]">
                          {lang === 'pt' ? 'Confirmar palavra-passe' : 'Confirm password'}
                        </label>
                        <input
                          id="admin-password-confirm"
                          type="password"
                          required
                          autoComplete="new-password"
                          value={confirmPasswordInput}
                          onChange={(e) => setConfirmPasswordInput(e.target.value)}
                          placeholder="••••••••••••"
                          className="w-full px-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#3E6B00] dark:focus:border-[#BCFF60]"
                        />
                      </div>
                    )}
                  </>
                ) : (
                  <div className="space-y-1.5">
                    <label htmlFor="admin-access-key" className="block text-xs font-semibold text-[var(--text-primary)]">
                      {lang === 'pt' ? 'Chave secundária do servidor' : 'Server fallback access key'}
                    </label>
                    <input
                      id="admin-access-key"
                      type="password"
                      required
                      value={accessKeyInput}
                      onChange={(e) => setAccessKeyInput(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full px-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#3E6B00] dark:focus:border-[#BCFF60]"
                    />
                  </div>
                )}

                {authError && (
                  <div role="alert" className="flex items-start gap-2 text-xs text-rose-500">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{authError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#090D16] to-[#1E293B] text-[#F5F7FA] dark:from-[#BCFF60] dark:to-[#86EFAC] dark:text-[#06080D] text-sm font-semibold hover:brightness-105 transition-all"
                >
                  {authBusy
                    ? lang === 'pt'
                      ? 'A validar...'
                      : 'Verifying...'
                    : showFirstRunSetup
                    ? lang === 'pt'
                      ? 'Criar conta e entrar'
                      : 'Create account & enter'
                    : lang === 'pt'
                    ? 'Entrar no Opportunities Center'
                    : 'Sign in to Opportunities Center'}
                </button>

                {authStatus.accessKeyConfigured && (
                  <div className="pt-2 text-center">
                    <button
                      type="button"
                      onClick={() => {
                        setAuthError(null);
                        setLoginMethod((m) => (m === 'password' ? 'access_key' : 'password'));
                      }}
                      className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] underline underline-offset-4 transition-colors"
                    >
                      {loginMethod === 'password'
                        ? lang === 'pt'
                          ? 'Usar chave alternativa do servidor'
                          : 'Use server fallback access key'
                        : lang === 'pt'
                        ? 'Voltar a email e palavra-passe'
                        : 'Use email and password instead'}
                    </button>
                  </div>
                )}
              </form>
            )}
          </SpotlightCard>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#3E6B00] dark:text-[#BCFF60]">
              <ShieldCheck className="w-4 h-4" />
              <span>
                {lang === 'pt'
                  ? `Sessão Autenticada · ${sessionEmail}`
                  : `Authenticated Session · ${sessionEmail}`}
              </span>
            </div>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-[var(--text-primary)]">
              OMAR Opportunities Center
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setActiveTab('requests')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all tabular-nums ${
                activeTab === 'requests'
                  ? 'bg-gradient-to-r from-[#090D16] to-[#1E293B] text-[#F5F7FA] dark:from-[#BCFF60] dark:to-[#86EFAC] dark:text-[#06080D] border-transparent'
                  : 'glass-panel text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {lang === 'pt' ? `Oportunidades (${counts.total})` : `Opportunities (${counts.total})`}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('notifications')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                activeTab === 'notifications'
                  ? 'bg-gradient-to-r from-[#090D16] to-[#1E293B] text-[#F5F7FA] dark:from-[#BCFF60] dark:to-[#86EFAC] dark:text-[#06080D] border-transparent'
                  : 'glass-panel text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Bell className="w-3.5 h-3.5" />
              <span>{lang === 'pt' ? 'Notificações' : 'Notifications'}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('account')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                activeTab === 'account'
                  ? 'bg-gradient-to-r from-[#090D16] to-[#1E293B] text-[#F5F7FA] dark:from-[#BCFF60] dark:to-[#86EFAC] dark:text-[#06080D] border-transparent'
                  : 'glass-panel text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>{lang === 'pt' ? 'Conta' : 'Account'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setToken(null);
                setItems([]);
                setNotifStatus(null);
                setActiveTab('requests');
                setNotifFeedback(null);
                setPwFeedback(null);
                setSaveMessage(null);
                setSelectedId(null);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl glass-panel text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-all"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{lang === 'pt' ? 'Sair' : 'Sign out'}</span>
            </button>
          </div>
        </div>

        {activeTab === 'requests' && (
          <>
            {/* Interactive Category Summary Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {(
                [
                  'contact_message',
                  'project_proposal',
                  'collaboration_request',
                  'professional_opportunity',
                ] as SubmissionCategory[]
              ).map((cat) => {
                const isActive = categoryFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter((prev) => (prev === cat ? 'all' : cat))}
                    aria-pressed={isActive}
                    className={`rounded-2xl glass-panel p-5 text-left space-y-1 transition-all ${
                      isActive ? 'ring-1 ring-[#3E6B00] dark:ring-[#BCFF60]' : 'hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="text-xs text-[var(--text-muted)]">{categoryLabels[cat][lang]}</div>
                    <div className="font-display font-bold text-2xl text-[var(--text-primary)] tabular-nums">
                      {counts[cat]}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Filter & Search Bar */}
            <div className="rounded-2xl glass-panel p-4 flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    lang === 'pt'
                      ? 'Pesquisar por referência, nome, email ou assunto...'
                      : 'Search by reference, name, email, or subject...'
                  }
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#3E6B00] dark:focus:border-[#BCFF60]"
                />
              </div>

              <select
                aria-label={lang === 'pt' ? 'Filtrar por categoria' : 'Filter by category'}
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value as SubmissionCategory | 'all')}
                className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0D121D] border border-[var(--border-hairline)] text-xs font-medium text-[var(--text-primary)]"
              >
                <option value="all">{lang === 'pt' ? 'Todas as categorias' : 'All categories'}</option>
                {Object.entries(categoryLabels).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label[lang]}
                  </option>
                ))}
              </select>

              <select
                aria-label={lang === 'pt' ? 'Filtrar por estado' : 'Filter by status'}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as SubmissionStatus | 'all')}
                className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0D121D] border border-[var(--border-hairline)] text-xs font-medium text-[var(--text-primary)]"
              >
                <option value="all">{lang === 'pt' ? 'Todos os estados' : 'All statuses'}</option>
                {SUBMISSION_STATUS_OPTIONS.map((st) => (
                  <option key={st.value} value={st.value}>
                    {st[lang]}
                  </option>
                ))}
              </select>
            </div>

            {/* Master-Detail List & Inspector */}
            {loadingItems ? (
              <div className="rounded-2xl glass-panel p-12 text-center text-sm text-[var(--text-muted)]">
                {lang === 'pt' ? 'A carregar pedidos...' : 'Loading requests...'}
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="rounded-2xl glass-panel p-12 text-center text-sm text-[var(--text-muted)]">
                {lang === 'pt'
                  ? 'Nenhum registo encontrado para os filtros selecionados.'
                  : 'No submissions match the selected filters.'}
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 rounded-2xl glass-panel divide-y divide-[var(--border-hairline)] overflow-hidden">
                  {filteredItems.map((item) => {
                    const selected = activeItem?.id === item.id;
                    const statusLabel =
                      SUBMISSION_STATUS_OPTIONS.find((s) => s.value === item.status)?.[lang] ??
                      item.status;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        className={`w-full text-left p-4 sm:p-5 transition-colors space-y-1.5 ${
                          selected
                            ? 'bg-black/[0.06] dark:bg-white/[0.08]'
                            : 'hover:bg-black/[0.03] dark:hover:bg-white/[0.04]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tech text-[var(--text-muted)]">
                          <span>{item.referenceCode}</span>
                          <span className="text-[#3E6B00] dark:text-[#BCFF60]">{statusLabel}</span>
                        </div>
                        <div className="font-display font-semibold text-sm text-[var(--text-primary)] truncate">
                          {item.summaryTitle}
                        </div>
                        <div className="text-xs text-[var(--text-secondary)] truncate">
                          {item.contactName} · {singleCategoryLabels[item.category][lang]}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {activeItem && (
                  <div className="lg:col-span-7 rounded-2xl glass-panel p-6 sm:p-8 space-y-6">
                    <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[var(--border-hairline)]">
                      <div className="space-y-1">
                        <div className="text-xs font-mono-tech text-[var(--text-muted)]">
                          {activeItem.referenceCode} · {singleCategoryLabels[activeItem.category][lang]} ·{' '}
                          {new Date(activeItem.createdAt).toLocaleString()}
                        </div>
                        <h2 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)]">
                          {activeItem.summaryTitle}
                        </h2>
                        <div className="text-xs text-[var(--text-secondary)]">
                          {activeItem.contactName} ({activeItem.contactEmail})
                          {activeItem.organization ? ` · ${activeItem.organization}` : ''}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSaveUpdate('archived')}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] border border-[var(--border-hairline)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        <Archive className="w-3.5 h-3.5" />
                        <span>{lang === 'pt' ? 'Arquivar' : 'Archive'}</span>
                      </button>
                    </div>

                    <div className="rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-[var(--border-hairline)] p-4 space-y-3 text-xs sm:text-sm text-[var(--text-secondary)]">
                      {Object.entries(activeItem.payload).map(([k, v]) => {
                        if (
                          v === undefined ||
                          v === null ||
                          v === '' ||
                          (Array.isArray(v) && v.length === 0)
                        ) {
                          return null;
                        }
                        const { label, display } = formatPayloadField(k, v, lang);
                        return (
                          <div key={k} className="space-y-0.5">
                            <div className="text-[11px] font-mono-tech text-[var(--text-muted)]">
                              {label}
                            </div>
                            <div className="text-[var(--text-primary)] whitespace-pre-wrap break-words">
                              {display}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="space-y-4 pt-2 border-t border-[var(--border-hairline)]">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label htmlFor="admin-status-select" className="block text-xs font-semibold text-[var(--text-primary)]">
                            {lang === 'pt' ? 'Estado do pedido' : 'Request status'}
                          </label>
                          <select
                            id="admin-status-select"
                            value={draftStatus}
                            onChange={(e) => setDraftStatus(e.target.value as SubmissionStatus)}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0D121D] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)]"
                          >
                            {SUBMISSION_STATUS_OPTIONS.map((st) => (
                              <option key={st.value} value={st.value}>
                                {st[lang]}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="admin-private-notes" className="block text-xs font-semibold text-[var(--text-primary)]">
                          {lang === 'pt' ? 'Notas privadas internas' : 'Private internal notes'}
                        </label>
                        <textarea
                          id="admin-private-notes"
                          rows={3}
                          value={draftNotes}
                          onChange={(e) => setDraftNotes(e.target.value)}
                          placeholder={
                            lang === 'pt'
                              ? 'Regista apontamentos internos sobre este contacto ou proposta...'
                              : 'Record private internal notes on this request...'
                          }
                          className="w-full px-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)]"
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          disabled={savingUpdate}
                          onClick={() => handleSaveUpdate()}
                          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#090D16] to-[#1E293B] text-[#F5F7FA] dark:from-[#BCFF60] dark:to-[#86EFAC] dark:text-[#06080D] text-xs font-semibold"
                        >
                          {savingUpdate
                            ? lang === 'pt'
                              ? 'A guardar...'
                              : 'Saving...'
                            : lang === 'pt'
                            ? 'Guardar alterações'
                            : 'Save changes'}
                        </button>

                        {saveMessage && (
                          <span className="inline-flex items-center gap-1.5 text-xs text-[#3E6B00] dark:text-[#BCFF60]">
                            <Check className="w-3.5 h-3.5" />
                            <span>{saveMessage}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {activeTab === 'notifications' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleSaveNotifications}
              className="lg:col-span-7 rounded-2xl glass-panel p-6 sm:p-8 space-y-6"
            >
              <div className="space-y-1.5">
                <h2 className="font-display font-bold text-xl text-[var(--text-primary)]">
                  {lang === 'pt'
                    ? 'Notificações Externas por Webhook (Opcional)'
                    : 'External Webhook Notifications (Optional)'}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {lang === 'pt'
                    ? 'O OMAR Opportunities Center funciona normalmente sem webhook. Caso pretendas receber alertas externos para novas mensagens ou propostas, configura aqui um endpoint HTTPS seguro.'
                    : 'OMAR Opportunities Center works normally without a webhook. If you want external alerts on new messages or proposals, configure a secure HTTPS endpoint here.'}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-[var(--border-hairline)] p-4">
                <div className="space-y-0.5">
                  <div className="text-xs font-semibold text-[var(--text-primary)]">
                    {lang === 'pt' ? 'Ativar envio por webhook' : 'Enable webhook delivery'}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {lang === 'pt'
                      ? 'Quando desativado, nenhum pedido sai do servidor.'
                      : 'When disabled, no outbound requests are sent from the server.'}
                  </div>
                </div>
                <input
                  id="webhook-enabled-toggle"
                  type="checkbox"
                  checked={webhookEnabledDraft}
                  onChange={(e) => setWebhookEnabledDraft(e.target.checked)}
                  className="w-4 h-4 accent-[#BCFF60]"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="admin-webhook-url" className="block text-xs font-semibold text-[var(--text-primary)]">
                  {lang === 'pt'
                    ? 'Novo URL do webhook HTTPS (opcional)'
                    : 'New HTTPS webhook URL (optional)'}
                </label>
                <input
                  id="admin-webhook-url"
                  type="text"
                  inputMode="url"
                  value={webhookUrlDraft}
                  onChange={(e) => setWebhookUrlDraft(e.target.value)}
                  placeholder="https://hooks.exemplo.com/..."
                  className="w-full px-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#3E6B00] dark:focus:border-[#BCFF60]"
                />
                <p className="text-[11px] text-[var(--text-muted)]">
                  {lang === 'pt'
                    ? 'Por segurança, o URL completo nunca é reexibido no navegador após ser guardado.'
                    : 'For security, the full URL is never exposed back to the browser after saving.'}
                </p>
              </div>

              {notifFeedback && (
                <div
                  role="status"
                  className={`flex items-start gap-2 p-3.5 rounded-xl border text-xs ${
                    notifFeedback.ok
                      ? 'bg-[#BCFF60]/12 border-[#BCFF60]/35 text-[#3E6B00] dark:text-[#BCFF60]'
                      : 'bg-rose-500/10 border-rose-500/30 text-rose-500 dark:text-rose-300'
                  }`}
                >
                  {notifFeedback.ok ? (
                    <Check className="w-4 h-4 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  )}
                  <span>{notifFeedback.text}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={notifBusy}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#090D16] to-[#1E293B] text-[#F5F7FA] dark:from-[#BCFF60] dark:to-[#86EFAC] dark:text-[#06080D] text-xs font-semibold"
                >
                  {lang === 'pt' ? 'Guardar notificações' : 'Save notification settings'}
                </button>

                <button
                  type="button"
                  disabled={notifBusy}
                  onClick={handleTestWebhook}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl glass-panel text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{lang === 'pt' ? 'Testar webhook' : 'Test webhook'}</span>
                </button>

                {notifStatus?.source === 'panel' && (
                  <button
                    type="button"
                    disabled={notifBusy}
                    onClick={handleClearWebhook}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-rose-500/30 text-xs font-medium text-rose-500 dark:text-rose-300 hover:bg-rose-500/10"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{lang === 'pt' ? 'Remover webhook' : 'Clear webhook'}</span>
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-5 rounded-2xl glass-panel p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2.5 text-xs font-mono-tech text-[var(--text-muted)]">
                {notifStatus?.configured ? (
                  <Bell className="w-4 h-4 text-[#3E6B00] dark:text-[#BCFF60]" />
                ) : (
                  <BellOff className="w-4 h-4" />
                )}
                <span>{lang === 'pt' ? 'Estado Atual no Servidor' : 'Current Server Status'}</span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between gap-2 py-2 border-b border-[var(--border-hairline)]">
                  <span className="text-[var(--text-muted)]">
                    {lang === 'pt' ? 'Configuração' : 'Configuration'}
                  </span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    {notifStatus?.source === 'none'
                      ? lang === 'pt'
                        ? 'Não configurado (Opcional)'
                        : 'Not configured (Optional)'
                      : notifStatus?.configured
                      ? notifStatus.source === 'panel'
                        ? lang === 'pt'
                          ? 'Ativo (Painel)'
                          : 'Active (Panel)'
                        : lang === 'pt'
                        ? 'Ativo (Servidor)'
                        : 'Active (Server)'
                      : lang === 'pt'
                      ? 'Desativado no painel'
                      : 'Disabled in panel'}
                  </span>
                </div>

                <div className="flex justify-between gap-2 py-2 border-b border-[var(--border-hairline)]">
                  <span className="text-[var(--text-muted)]">
                    {lang === 'pt' ? 'Destino mascarado' : 'Masked endpoint'}
                  </span>
                  <span className="font-mono-tech text-[var(--text-primary)]">
                    {notifStatus?.maskedUrl ?? '—'}
                  </span>
                </div>

                <div className="flex justify-between gap-2 py-2">
                  <span className="text-[var(--text-muted)]">
                    {lang === 'pt' ? 'Último envio real' : 'Last real delivery'}
                  </span>
                  <span className="font-mono-tech text-[var(--text-primary)]">
                    {notifStatus?.lastDeliveryStatus === 'never'
                      ? lang === 'pt'
                        ? 'Sem envios'
                        : 'No deliveries'
                      : notifStatus?.lastDeliveryStatus === 'sent'
                      ? `OK (HTTP ${notifStatus.lastDeliveryCode ?? 200})`
                      : `${lang === 'pt' ? 'Falhou' : 'Failed'} (${notifStatus?.lastDeliveryError ?? 'error'})`}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'account' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 rounded-2xl glass-panel p-6 sm:p-8 space-y-4">
              <h2 className="font-display font-bold text-xl text-[var(--text-primary)]">
                {lang === 'pt' ? 'Sessão e Segurança' : 'Session & Security'}
              </h2>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between gap-2 py-2 border-b border-[var(--border-hairline)]">
                  <span className="text-[var(--text-muted)]">Email</span>
                  <span className="font-mono-tech text-[var(--text-primary)]">{sessionEmail}</span>
                </div>
                <div className="flex justify-between gap-2 py-2 border-b border-[var(--border-hairline)]">
                  <span className="text-[var(--text-muted)]">
                    {lang === 'pt' ? 'Método desta sessão' : 'Session method'}
                  </span>
                  <span className="font-mono-tech text-[var(--text-primary)]">
                    {sessionAuthMethod === 'password'
                      ? lang === 'pt'
                        ? 'Email & Palavra-passe'
                        : 'Email & Password'
                      : 'ADMIN_ACCESS_KEY'}
                  </span>
                </div>
                <div className="flex justify-between gap-2 py-2">
                  <span className="text-[var(--text-muted)]">
                    {lang === 'pt' ? 'Armazenamento de sessão' : 'Session storage'}
                  </span>
                  <span className="text-[var(--text-primary)]">
                    {lang === 'pt'
                      ? 'Token assinado em memória (sem localStorage)'
                      : 'In-memory signed Bearer token'}
                  </span>
                </div>
              </div>
            </div>

            {sessionAuthMethod === 'password' && (
              <form
                onSubmit={handleChangePassword}
                className="lg:col-span-7 rounded-2xl glass-panel p-6 sm:p-8 space-y-5"
              >
                <h2 className="font-display font-bold text-xl text-[var(--text-primary)]">
                  {lang === 'pt' ? 'Alterar palavra-passe' : 'Change password'}
                </h2>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label htmlFor="cur-pw" className="block text-xs font-semibold text-[var(--text-primary)]">
                      {lang === 'pt' ? 'Palavra-passe atual' : 'Current password'}
                    </label>
                    <input
                      id="cur-pw"
                      type="password"
                      required
                      value={currentPw}
                      onChange={(e) => setCurrentPw(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="new-pw" className="block text-xs font-semibold text-[var(--text-primary)]">
                        {lang === 'pt' ? 'Nova palavra-passe' : 'New password'}
                      </label>
                      <input
                        id="new-pw"
                        type="password"
                        required
                        value={newPw}
                        onChange={(e) => setNewPw(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="confirm-new-pw" className="block text-xs font-semibold text-[var(--text-primary)]">
                        {lang === 'pt' ? 'Confirmar nova palavra-passe' : 'Confirm new password'}
                      </label>
                      <input
                        id="confirm-new-pw"
                        type="password"
                        required
                        value={confirmNewPw}
                        onChange={(e) => setConfirmNewPw(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)]"
                      />
                    </div>
                  </div>
                </div>

                {pwFeedback && (
                  <div
                    role="status"
                    className={`flex items-start gap-2 p-3.5 rounded-xl border text-xs ${
                      pwFeedback.ok
                        ? 'bg-[#BCFF60]/12 border-[#BCFF60]/35 text-[#3E6B00] dark:text-[#BCFF60]'
                        : 'bg-rose-500/10 border-rose-500/30 text-rose-500 dark:text-rose-300'
                    }`}
                  >
                    <span>{pwFeedback.text}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={pwBusy}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#090D16] to-[#1E293B] text-[#F5F7FA] dark:from-[#BCFF60] dark:to-[#86EFAC] dark:text-[#06080D] text-xs font-semibold"
                >
                  {lang === 'pt' ? 'Atualizar palavra-passe' : 'Update password'}
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
