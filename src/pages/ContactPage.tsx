import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Lock,
  Mail,
  MessageSquare,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { HireMagneticButton } from '../components/HireMagneticButton';
import { SplitHeadline } from '../components/KineticText';
import { MagneticButton } from '../components/MagneticButton';
import { SpotlightCard } from '../components/SpotlightCard';
import { CONFIRMED_CONTACT } from '../data/portfolioData';
import { usePortfolio } from '../hooks/usePortfolioContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import {
  CONTACT_REASON_OPTIONS,
  type ContactReason,
  validateContactPayload,
} from '../utils/submissionSchema';

interface SubmitReceipt {
  referenceCode: string;
  category: string;
  createdAt: string;
  webhookConfigured: boolean;
  webhookDispatched: boolean;
}

export function ContactPage() {
  const { lang } = usePortfolio();
  const reducedMotion = useReducedMotion();

  const [formOpenedAt] = useState(() => Date.now());
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [reason, setReason] = useState<ContactReason>('general');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [websiteTrap, setWebsiteTrap] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmitReceipt | null>(null);
  const [copiedGithub, setCopiedGithub] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title =
      lang === 'pt' ? 'Contactar — OMAR.' : 'Contact — OMAR.';
  }, [lang]);

  const errorMessageFor = (code: string): string => {
    const mapPt: Record<string, string> = {
      name_invalid: 'Indica o teu nome completo (mínimo 2 caracteres).',
      email_invalid: 'Introduz um endereço de email válido.',
      reason_invalid: 'Seleciona um motivo de contacto válido.',
      subject_invalid: 'Indica o assunto da mensagem (mínimo 3 caracteres).',
      message_too_short: 'Escreve uma mensagem com pelo menos 15 caracteres.',
      privacy_required: 'É necessário aceitar a política de privacidade e tratamento de dados.',
    };
    const mapEn: Record<string, string> = {
      name_invalid: 'Please enter your name (minimum 2 characters).',
      email_invalid: 'Please provide a valid email address.',
      reason_invalid: 'Select a valid reason for contact.',
      subject_invalid: 'Please provide a subject (minimum 3 characters).',
      message_too_short: 'Please write a message of at least 15 characters.',
      privacy_required: 'Please accept the privacy and data processing notice.',
    };
    return (lang === 'pt' ? mapPt[code] : mapEn[code]) ?? code;
  };

  const handleCopyGithub = async () => {
    try {
      await navigator.clipboard.writeText(CONFIRMED_CONTACT.githubUrl);
      setCopiedGithub(true);
      setTimeout(() => setCopiedGithub(false), 2200);
    } catch {
      setCopiedGithub(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const payload = {
      name,
      email,
      organization,
      reason,
      subject,
      message,
      privacyAccepted,
      websiteTrap,
      formOpenedAt,
    };

    const check = validateContactPayload(payload);
    if (!check.ok) {
      setFieldErrors(check.errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch('/api/submissions/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const body = await res.json().catch(() => null);

      if (!res.ok || !body?.ok) {
        if (res.status === 429) {
          setServerError(
            lang === 'pt'
              ? `Demasiados pedidos seguidos. Aguarda ${body?.retryAfterSec ?? 60} segundos antes de tentar novamente.`
              : `Too many requests. Please wait ${body?.retryAfterSec ?? 60} seconds before trying again.`
          );
        } else if (body?.errors) {
          setFieldErrors(body.errors);
        } else {
          setServerError(
            lang === 'pt'
              ? 'Não foi possível registar o contacto no servidor. Verifica os dados e tenta novamente.'
              : 'Could not save your contact request on the server. Please review your details and try again.'
          );
        }
        return;
      }

      setReceipt({
        referenceCode: body.referenceCode,
        category: body.category,
        createdAt: body.createdAt,
        webhookConfigured: Boolean(body.notification?.configured),
        webhookDispatched: Boolean(body.notification?.dispatched),
      });
    } catch {
      setServerError(
        lang === 'pt'
          ? 'Falha de ligação ao servidor. O teu pedido não foi enviado.'
          : 'Server connection error. Your message was not delivered.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setOrganization('');
    setReason('general');
    setSubject('');
    setMessage('');
    setPrivacyAccepted(false);
    setFieldErrors({});
    setServerError(null);
    setReceipt(null);
  };

  return (
    <div className="relative overflow-hidden pb-24">
      {/* Atmospheric Radial Illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-[-8%] w-[520px] h-[520px] rounded-full bg-sky-500/14 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-[-8%] w-[520px] h-[520px] rounded-full bg-[#BCFF60]/14 dark:bg-[#BCFF60]/10 blur-[140px]"
      />

      {/* Editorial Header */}
      <header className="relative z-10 pt-12 pb-12 sm:pt-16 sm:pb-16 border-b border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl glass-panel text-xs font-mono-tech text-[var(--text-secondary)]">
            <span>{lang === 'pt' ? 'Contacto Direto · OMAR.' : 'Direct Contact · OMAR.'}</span>
          </div>

          <SplitHeadline
            as="h1"
            text={
              lang === 'pt'
                ? 'As grandes ideias começam com uma conversa.'
                : 'Great ideas start with a conversation.'
            }
            highlightLastWord
            className="text-hero-display font-display font-extrabold text-[var(--text-primary)] max-w-4xl"
          />

          <p className="text-base sm:text-xl text-[var(--text-secondary)] leading-relaxed max-w-2xl">
            {lang === 'pt'
              ? 'Tens uma ideia, uma questão ou uma oportunidade de colaboração? Entra em contacto comigo.'
              : 'Have an idea, a question, or a collaboration opportunity? Get in touch with me.'}
          </p>
        </div>
      </header>

      {/* Main Content Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Frosted Glass Contact Form */}
          <div className="lg:col-span-7">
            <SpotlightCard
              accentGlow="rgba(188, 255, 96, 0.14)"
              accentBorder="rgba(188, 255, 96, 0.45)"
              className="rounded-2xl glass-panel p-6 sm:p-8 lg:p-10"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/40 dark:via-white/25 to-transparent pointer-events-none"
              />

              {receipt ? (
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 space-y-6 py-4"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#BCFF60]/15 border border-[#BCFF60]/40 flex items-center justify-center text-[#3E6B00] dark:text-[#BCFF60]">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-mono-tech text-[#3E6B00] dark:text-[#BCFF60]">
                      {receipt.referenceCode}
                    </div>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl text-[var(--text-primary)]">
                      {lang === 'pt'
                        ? 'Mensagem registada com sucesso.'
                        : 'Message recorded successfully.'}
                    </h2>
                    <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                      {lang === 'pt'
                        ? 'O teu contacto foi validado e guardado no sistema de gestão do portefólio para análise.'
                        : 'Your contact request has been validated and stored in the portfolio management system for review.'}
                    </p>
                  </div>

                  <div className="rounded-xl bg-black/[0.04] dark:bg-white/[0.04] border border-[var(--border-hairline)] p-4 text-xs text-[var(--text-secondary)] space-y-1.5">
                    <div className="font-mono-tech text-[var(--text-primary)]">
                      {lang === 'pt' ? 'Registo & Notificação' : 'Storage & Notification'}
                    </div>
                    <p>
                      {receipt.webhookConfigured
                        ? receipt.webhookDispatched
                          ? lang === 'pt'
                            ? 'Registo guardado no OMAR Opportunities Center e notificação webhook entregue.'
                            : 'Saved in OMAR Opportunities Center and external webhook notification delivered.'
                          : lang === 'pt'
                          ? 'Registo guardado no OMAR Opportunities Center; o webhook externo não confirmou entrega.'
                          : 'Saved in OMAR Opportunities Center; the external webhook did not confirm delivery.'
                        : lang === 'pt'
                        ? 'Registo guardado no OMAR Opportunities Center. Nenhuma notificação webhook externa está ativa no momento.'
                        : 'Saved in OMAR Opportunities Center. No external webhook notification is currently active.'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-5 py-3 rounded-xl bg-black/[0.05] dark:bg-white/[0.07] border border-[var(--border-hairline)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-all"
                    >
                      {lang === 'pt' ? 'Enviar nova mensagem' : 'Send another message'}
                    </button>
                    <Link
                      to="/"
                      className="px-5 py-3 rounded-xl text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                    >
                      {lang === 'pt' ? 'Voltar ao portefólio' : 'Back to portfolio'}
                    </Link>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="relative z-10 space-y-6">
                  {/* Anti-spam honeypot field */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="contact-website-trap">Website</label>
                    <input
                      id="contact-website-trap"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={websiteTrap}
                      onChange={(e) => setWebsiteTrap(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-[var(--text-primary)]">
                        {lang === 'pt' ? 'Nome *' : 'Name *'}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={lang === 'pt' ? 'O teu nome' : 'Your name'}
                        className="w-full px-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#3E6B00] dark:focus:border-[#BCFF60] transition-colors"
                      />
                      {fieldErrors.name && (
                        <p className="text-xs text-rose-500">{errorMessageFor(fieldErrors.name)}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-[var(--text-primary)]">
                        {lang === 'pt' ? 'Endereço de email *' : 'Email address *'}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nome@exemplo.com"
                        className="w-full px-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#3E6B00] dark:focus:border-[#BCFF60] transition-colors"
                      />
                      {fieldErrors.email && (
                        <p className="text-xs text-rose-500">{errorMessageFor(fieldErrors.email)}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label htmlFor="contact-org" className="block text-xs font-semibold text-[var(--text-primary)]">
                        {lang === 'pt'
                          ? 'Empresa ou organização (opcional)'
                          : 'Company or organization (optional)'}
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder={lang === 'pt' ? 'Ex.: Estúdio, empresa ou projeto' : 'e.g. Studio, company, or initiative'}
                        className="w-full px-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#3E6B00] dark:focus:border-[#BCFF60] transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="contact-reason" className="block text-xs font-semibold text-[var(--text-primary)]">
                        {lang === 'pt' ? 'Motivo do contacto *' : 'Reason for contact *'}
                      </label>
                      <select
                        id="contact-reason"
                        value={reason}
                        onChange={(e) => setReason(e.target.value as ContactReason)}
                        className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0D121D] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#3E6B00] dark:focus:border-[#BCFF60] transition-colors"
                      >
                        {CONTACT_REASON_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt[lang]}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-subject" className="block text-xs font-semibold text-[var(--text-primary)]">
                      {lang === 'pt' ? 'Assunto *' : 'Subject *'}
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder={
                        lang === 'pt'
                          ? 'Resumo breve do motivo da tua mensagem'
                          : 'Brief summary of your message'
                      }
                      className="w-full px-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#3E6B00] dark:focus:border-[#BCFF60] transition-colors"
                    />
                    {fieldErrors.subject && (
                      <p className="text-xs text-rose-500">{errorMessageFor(fieldErrors.subject)}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label htmlFor="contact-message" className="block text-xs font-semibold text-[var(--text-primary)]">
                        {lang === 'pt' ? 'Mensagem *' : 'Message *'}
                      </label>
                      <span className="text-[11px] font-mono-tech text-[var(--text-muted)]">
                        {message.length}/4000
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      maxLength={4000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        lang === 'pt'
                          ? 'Partilha o contexto, ideia ou questão com o detalhe que considerares relevante...'
                          : 'Share your context, idea, or question with any relevant details...'
                      }
                      className="w-full px-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#3E6B00] dark:focus:border-[#BCFF60] transition-colors resize-y"
                    />
                    {fieldErrors.message && (
                      <p className="text-xs text-rose-500">{errorMessageFor(fieldErrors.message)}</p>
                    )}
                  </div>

                  {/* Privacy Consent */}
                  <div className="space-y-2 pt-1">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={privacyAccepted}
                        onChange={(e) => setPrivacyAccepted(e.target.checked)}
                        className="mt-1 w-4 h-4 rounded accent-[#BCFF60]"
                      />
                      <span className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        {lang === 'pt' ? (
                          <>
                            Li e concordo com o tratamento dos meus dados apenas para responder a este contacto, nos termos da{' '}
                            <Link to="/privacidade" className="underline text-[var(--text-primary)] hover:text-[#3E6B00] dark:hover:text-[#BCFF60]">
                              Política de Privacidade
                            </Link>
                            .
                          </>
                        ) : (
                          <>
                            I agree to the processing of my details solely to respond to this inquiry, under the{' '}
                            <Link to="/privacidade" className="underline text-[var(--text-primary)] hover:text-[#3E6B00] dark:hover:text-[#BCFF60]">
                              Privacy Policy
                            </Link>
                            .
                          </>
                        )}
                      </span>
                    </label>
                    {fieldErrors.privacyAccepted && (
                      <p className="text-xs text-rose-500">
                        {errorMessageFor(fieldErrors.privacyAccepted)}
                      </p>
                    )}
                  </div>

                  {serverError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-500 dark:text-rose-300"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{serverError}</span>
                    </div>
                  )}

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <MagneticButton
                      type="submit"
                      className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#090D16] to-[#1E293B] text-[#F5F7FA] dark:from-[#BCFF60] dark:to-[#6EE7B7] dark:text-[#06080D] text-sm font-semibold gap-2 shadow-[0_10px_28px_rgba(188,255,96,0.22)] hover:brightness-105 transition-all"
                    >
                      <Send className="w-4 h-4" />
                      <span>
                        {submitting
                          ? lang === 'pt'
                            ? 'A enviar...'
                            : 'Sending...'
                          : lang === 'pt'
                          ? 'Enviar mensagem'
                          : 'Send message'}
                      </span>
                    </MagneticButton>

                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-tech text-[var(--text-muted)]">
                      <Lock className="w-3.5 h-3.5" />
                      <span>
                        {lang === 'pt'
                          ? 'Proteção anti-spam e validação ativa'
                          : 'Active validation & anti-spam protection'}
                      </span>
                    </span>
                  </div>
                </form>
              )}
            </SpotlightCard>
          </div>

          {/* Right: Confirmed Professional Channels & Strategic Hire CTA */}
          <div className="lg:col-span-5 space-y-6">
            <SpotlightCard
              accentGlow="rgba(56, 189, 248, 0.14)"
              accentBorder="rgba(56, 189, 248, 0.40)"
              className="rounded-2xl glass-panel p-6 sm:p-7 space-y-5"
            >
              <div className="relative z-10 space-y-1">
                <div className="text-xs font-mono-tech text-[var(--text-muted)]">
                  {lang === 'pt' ? 'Canais Profissionais' : 'Professional Channels'}
                </div>
                <h2 className="font-display font-bold text-xl text-[var(--text-primary)]">
                  {lang === 'pt' ? 'Presença Confirmada' : 'Confirmed Presence'}
                </h2>
              </div>

              <div className="relative z-10 divide-y divide-[var(--border-hairline)]">
                {/* GitHub - Confirmed */}
                <div className="py-4 first:pt-0 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-black/[0.05] dark:bg-white/[0.06] border border-[var(--border-hairline)] flex items-center justify-center shrink-0">
                      <Github className="w-4 h-4 text-[var(--text-primary)]" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[var(--text-primary)]">GitHub</div>
                      <div className="text-xs font-mono-tech text-[#3E6B00] dark:text-[#BCFF60] truncate">
                        @{CONFIRMED_CONTACT.githubHandle}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={handleCopyGithub}
                      aria-label={lang === 'pt' ? 'Copiar URL GitHub' : 'Copy GitHub URL'}
                      className="p-2 rounded-lg bg-black/[0.04] dark:bg-white/[0.06] border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                    >
                      {copiedGithub ? <Check className="w-3.5 h-3.5 text-[#BCFF60]" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                    <a
                      href={CONFIRMED_CONTACT.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-black/[0.04] dark:bg-white/[0.06] border border-[var(--border-hairline)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                    >
                      <span>{lang === 'pt' ? 'Abrir' : 'Open'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* LinkedIn - Not publicly disclosed */}
                <div className="py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-black/[0.04] dark:bg-white/[0.04] border border-[var(--border-hairline)] flex items-center justify-center shrink-0 text-[var(--text-muted)]">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[var(--text-primary)]">LinkedIn</div>
                      <div className="text-xs text-[var(--text-muted)]">
                        {lang === 'pt'
                          ? 'Ligação partilhada sob pedido'
                          : 'Shared directly upon request'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Email - Direct secure form */}
                <div className="py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-black/[0.04] dark:bg-white/[0.04] border border-[var(--border-hairline)] flex items-center justify-center shrink-0 text-[var(--text-muted)]">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[var(--text-primary)]">Email</div>
                      <div className="text-xs text-[var(--text-muted)]">
                        {lang === 'pt'
                          ? 'Contacto direto via formulário seguro nesta página'
                          : 'Direct contact via the secure form on this page'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Discord - Not publicly disclosed */}
                <div className="py-4 last:pb-0 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-black/[0.04] dark:bg-white/[0.04] border border-[var(--border-hairline)] flex items-center justify-center shrink-0 text-[var(--text-muted)]">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[var(--text-primary)]">Discord</div>
                      <div className="text-xs text-[var(--text-muted)]">
                        {lang === 'pt'
                          ? 'Identificador partilhado após contacto inicial'
                          : 'Handle shared following initial contact'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>

            {/* Strategic Pivot to Hire Me */}
            <SpotlightCard
              accentGlow="rgba(188, 255, 96, 0.16)"
              accentBorder="rgba(188, 255, 96, 0.45)"
              className="rounded-2xl glass-panel p-6 sm:p-7 space-y-4"
            >
              <div className="relative z-10 space-y-2">
                <div className="text-xs font-mono-tech gradient-text-accent font-semibold">
                  {lang === 'pt' ? 'Propostas de Projeto' : 'Project Proposals'}
                </div>
                <h3 className="font-display font-bold text-xl text-[var(--text-primary)]">
                  {lang === 'pt' ? 'Tens um projeto em mente?' : 'Have a project in mind?'}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {lang === 'pt'
                    ? 'Se pretendes estruturar um produto digital, website, sistema ou identidade de marca, utiliza o construtor interativo de propostas.'
                    : 'If you want to build a digital product, website, system, or brand identity, use the interactive proposal builder.'}
                </p>
              </div>

              <div className="relative z-10 pt-1">
                <HireMagneticButton to="/hire" className="px-5 py-3 text-xs">
                  <span>{lang === 'pt' ? 'Contratar OMAR' : 'Hire OMAR'}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#BCFF60]" />
                </HireMagneticButton>
              </div>
            </SpotlightCard>

            {/* Data Privacy Guarantee */}
            <div className="rounded-2xl glass-panel p-5 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#3E6B00] dark:text-[#BCFF60] shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs text-[var(--text-secondary)] leading-relaxed">
                <div className="font-semibold text-[var(--text-primary)]">
                  {lang === 'pt' ? 'Privacidade e Armazenamento Seguro' : 'Privacy & Secure Storage'}
                </div>
                <p>
                  {lang === 'pt'
                    ? 'Os dados enviados não são partilhados com terceiros nem utilizados para marketing. Consulta a '
                    : 'Submitted details are never shared with third parties or used for marketing. Read the '}
                  <Link to="/privacidade" className="underline text-[var(--text-primary)]">
                    {lang === 'pt' ? 'Política de Privacidade' : 'Privacy Policy'}
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
