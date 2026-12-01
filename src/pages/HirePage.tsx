import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  Code2,
  Compass,
  Edit3,
  Layers,
  Lock,
  Palette,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { SplitHeadline } from '../components/KineticText';
import { MagneticButton } from '../components/MagneticButton';
import { SpotlightCard } from '../components/SpotlightCard';
import { usePortfolio } from '../hooks/usePortfolioContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import {
  BUDGET_OPTIONS,
  HIRE_COLLABORATION_AREAS,
  TIMELINE_OPTIONS,
  type BudgetOption,
  type HireAreaId,
  type TimelineOption,
  validateHirePayload,
} from '../utils/submissionSchema';

interface HireReceipt {
  referenceCode: string;
  category: string;
  createdAt: string;
  webhookConfigured: boolean;
  webhookDispatched: boolean;
}

const TOTAL_STEPS = 6;

export function HirePage() {
  const { lang } = usePortfolio();
  const reducedMotion = useReducedMotion();

  const [formOpenedAt] = useState(() => Date.now());
  const [step, setStep] = useState<number>(1);

  // Step 1
  const [selectedAreas, setSelectedAreas] = useState<HireAreaId[]>([]);
  const [selectedCapabilities, setSelectedCapabilities] = useState<string[]>([]);

  // Step 2
  const [projectName, setProjectName] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [projectObjectives, setProjectObjectives] = useState('');
  const [desiredFeatures, setDesiredFeatures] = useState('');
  const [referencesLinks, setReferencesLinks] = useState('');

  // Step 3 & 4
  const [budget, setBudget] = useState<BudgetOption>('tbd');
  const [timeline, setTimeline] = useState<TimelineOption>('flexible');

  // Step 5
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [website, setWebsite] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [websiteTrap, setWebsiteTrap] = useState('');

  const [stepError, setStepError] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<HireReceipt | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title =
      lang === 'pt' ? 'Contratar OMAR — OMAR.' : 'Hire OMAR — OMAR.';
  }, [lang]);

  const stepLabels =
    lang === 'pt'
      ? [
          'Áreas de colaboração',
          'Sobre o projeto',
          'Investimento',
          'Prazo',
          'Contacto',
          'Revisão e envio',
        ]
      : [
          'Collaboration areas',
          'Project details',
          'Investment',
          'Timeline',
          'Contact info',
          'Review & send',
        ];

  const getAreaIcon = (id: HireAreaId) => {
    switch (id) {
      case 'software_dev':
        return <Code2 className="w-5 h-5" />;
      case 'branding_design':
        return <Palette className="w-5 h-5" />;
      case 'business_mgmt':
        return <Briefcase className="w-5 h-5" />;
      case 'uiux_experience':
        return <Layers className="w-5 h-5" />;
      case 'partnerships_collab':
        return <Compass className="w-5 h-5" />;
    }
  };

  const toggleArea = (areaId: HireAreaId) => {
    setStepError(null);
    setSelectedAreas((prev) => {
      if (prev.includes(areaId)) {
        const areaCaps = new Set(
          HIRE_COLLABORATION_AREAS.find((a) => a.id === areaId)?.capabilities.map((c) => c.id) ?? []
        );
        setSelectedCapabilities((caps) => caps.filter((c) => !areaCaps.has(c)));
        return prev.filter((id) => id !== areaId);
      }
      return [...prev, areaId];
    });
  };

  const toggleCapability = (areaId: HireAreaId, capId: string) => {
    setStepError(null);
    if (!selectedAreas.includes(areaId)) {
      setSelectedAreas((prev) => [...prev, areaId]);
    }
    setSelectedCapabilities((prev) =>
      prev.includes(capId) ? prev.filter((c) => c !== capId) : [...prev, capId]
    );
  };

  const validateCurrentStep = (targetStep: number): boolean => {
    setStepError(null);
    if (targetStep === 1) {
      if (selectedAreas.length === 0) {
        setStepError(
          lang === 'pt'
            ? 'Seleciona pelo menos uma área de colaboração para avançar.'
            : 'Please select at least one collaboration area to continue.'
        );
        return false;
      }
      return true;
    }

    if (targetStep === 2) {
      if (projectName.trim().length < 2) {
        setStepError(
          lang === 'pt'
            ? 'Indica um nome ou título para o projeto (mínimo 2 caracteres).'
            : 'Please enter a project name or title (minimum 2 characters).'
        );
        return false;
      }
      if (projectDescription.trim().length < 15) {
        setStepError(
          lang === 'pt'
            ? 'Descreve o projeto com pelo menos 15 caracteres.'
            : 'Please describe the project with at least 15 characters.'
        );
        return false;
      }
      return true;
    }

    if (targetStep === 5) {
      if (contactName.trim().length < 2) {
        setStepError(
          lang === 'pt'
            ? 'Indica o teu nome completo (mínimo 2 caracteres).'
            : 'Please enter your name (minimum 2 characters).'
        );
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contactEmail.trim())) {
        setStepError(
          lang === 'pt' ? 'Indica um endereço de email válido.' : 'Please enter a valid email address.'
        );
        return false;
      }
      if (website.trim()) {
        try {
          const parsed = new URL(website.trim());
          if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
            throw new Error('bad');
          }
        } catch {
          setStepError(
            lang === 'pt'
              ? 'O website deve começar por http:// ou https://'
              : 'Website URL must begin with http:// or https://'
          );
          return false;
        }
      }
      if (!privacyAccepted) {
        setStepError(
          lang === 'pt'
            ? 'Confirma que aceitas a política de privacidade e o caráter não vinculativo desta proposta.'
            : 'Please accept the privacy notice and non-binding nature of this proposal.'
        );
        return false;
      }
      return true;
    }

    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep(step)) return;
    setStep((s) => Math.min(TOTAL_STEPS, s + 1));
  };

  const handlePrev = () => {
    setStepError(null);
    setStep((s) => Math.max(1, s - 1));
  };

  const jumpToStep = (target: number) => {
    setStepError(null);
    if (target <= step || validateCurrentStep(step)) {
      setStep(target);
    }
  };

  const handleSubmit = async () => {
    setServerError(null);
    const payload = {
      selectedAreas,
      selectedCapabilities,
      projectName,
      projectDescription,
      projectObjectives,
      desiredFeatures,
      referencesLinks,
      budget,
      timeline,
      contactName,
      contactEmail,
      organization,
      website,
      additionalNotes,
      privacyAccepted,
      websiteTrap,
      formOpenedAt,
    };

    const check = validateHirePayload(payload);
    if (!check.ok) {
      setServerError(
        lang === 'pt'
          ? 'Existem campos por preencher ou inválidos. Revê as etapas anteriores.'
          : 'Some fields are incomplete or invalid. Please review earlier steps.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/submissions/hire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const body = await res.json().catch(() => null);
      if (!res.ok || !body?.ok) {
        if (res.status === 429) {
          setServerError(
            lang === 'pt'
              ? `Limite temporário de pedidos atingido. Aguarda ${body?.retryAfterSec ?? 60} segundos.`
              : `Rate limit reached. Please wait ${body?.retryAfterSec ?? 60} seconds.`
          );
        } else {
          setServerError(
            lang === 'pt'
              ? 'Não foi possível submeter a proposta no servidor. Tenta novamente.'
              : 'Could not submit the proposal on the server. Please try again.'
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
          ? 'Falha de ligação ao servidor. A proposta não foi enviada.'
          : 'Server connection error. Your proposal was not sent.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetProposal = () => {
    setStep(1);
    setSelectedAreas([]);
    setSelectedCapabilities([]);
    setProjectName('');
    setProjectDescription('');
    setProjectObjectives('');
    setDesiredFeatures('');
    setReferencesLinks('');
    setBudget('tbd');
    setTimeline('flexible');
    setContactName('');
    setContactEmail('');
    setOrganization('');
    setWebsite('');
    setAdditionalNotes('');
    setPrivacyAccepted(false);
    setStepError(null);
    setServerError(null);
    setReceipt(null);
  };

  const progressPct = Math.round((step / TOTAL_STEPS) * 100);

  return (
    <div className="relative overflow-hidden pb-24">
      {/* Atmospheric Multi-Gradient Field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-6%] w-[560px] h-[560px] rounded-full bg-[#BCFF60]/16 dark:bg-[#BCFF60]/12 blur-[145px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-[-8%] w-[520px] h-[520px] rounded-full bg-sky-500/14 blur-[145px]"
      />

      {/* Hero Header */}
      <header className="relative z-10 pt-12 pb-12 sm:pt-16 sm:pb-16 border-b border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl glass-panel text-xs font-mono-tech text-[var(--text-secondary)]">
            <span>
              {lang === 'pt'
                ? 'Propostas & Colaboração · Contratar OMAR'
                : 'Proposals & Collaboration · Hire OMAR'}
            </span>
          </div>

          <SplitHeadline
            as="h1"
            text={
              lang === 'pt'
                ? 'Vamos construir algo extraordinário.'
                : "Let's build something extraordinary."
            }
            highlightLastWord
            className="text-hero-display font-display font-extrabold text-[var(--text-primary)] max-w-4xl"
          />

          <p className="text-base sm:text-xl text-[var(--text-secondary)] leading-relaxed max-w-3xl">
            {lang === 'pt'
              ? 'Da primeira ideia à experiência digital. Tecnologia, criatividade e estratégia para projetos com identidade própria.'
              : 'From initial concept to digital experience. Technology, creativity, and strategy for projects with their own identity.'}
          </p>

          <p className="text-xs font-mono-tech text-[var(--text-muted)] max-w-2xl">
            {lang === 'pt'
              ? 'As áreas abaixo representam possibilidades de colaboração para enquadramento inicial — sem compromisso comercial automático.'
              : 'The areas below represent collaboration possibilities for initial scoping — without automatic commercial commitment.'}
          </p>
        </div>
      </header>

      {/* Interactive Proposal Workspace */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        {receipt ? (
          <SpotlightCard
            accentGlow="rgba(188, 255, 96, 0.18)"
            accentBorder="rgba(188, 255, 96, 0.50)"
            className="max-w-3xl mx-auto rounded-3xl glass-panel p-8 sm:p-12 space-y-6"
          >
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 space-y-6"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#BCFF60]/18 border border-[#BCFF60]/45 flex items-center justify-center text-[#3E6B00] dark:text-[#BCFF60]">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <div className="text-xs font-mono-tech text-[#3E6B00] dark:text-[#BCFF60]">
                  {receipt.referenceCode}
                </div>
                <h2 className="font-display font-bold text-3xl text-[var(--text-primary)]">
                  {lang === 'pt'
                    ? 'Proposta submetida com sucesso.'
                    : 'Proposal submitted successfully.'}
                </h2>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {lang === 'pt'
                    ? 'A tua proposta foi validada e registada para análise. O envio deste resumo não constitui contrato nem obrigação comercial.'
                    : 'Your proposal has been validated and stored for review. Submitting this brief does not constitute a contract or commercial obligation.'}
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
                        ? 'Proposta guardada no OMAR Opportunities Center e notificação webhook entregue.'
                        : 'Proposal saved in OMAR Opportunities Center and external webhook notification delivered.'
                      : lang === 'pt'
                      ? 'Proposta guardada no OMAR Opportunities Center; o webhook externo não confirmou entrega.'
                      : 'Saved in OMAR Opportunities Center; external webhook did not confirm delivery.'
                    : lang === 'pt'
                    ? 'Proposta guardada no OMAR Opportunities Center. Nenhuma notificação webhook externa está ativa no momento.'
                    : 'Saved in OMAR Opportunities Center. No external webhook notification is currently active.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={resetProposal}
                  className="px-5 py-3 rounded-xl bg-black/[0.05] dark:bg-white/[0.08] border border-[var(--border-hairline)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-all"
                >
                  {lang === 'pt' ? 'Preparar outra proposta' : 'Start another proposal'}
                </button>
                <Link
                  to="/"
                  className="px-5 py-3 rounded-xl text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  {lang === 'pt' ? 'Voltar ao portefólio' : 'Back to portfolio'}
                </Link>
              </div>
            </motion.div>
          </SpotlightCard>
        ) : (
          <div className="space-y-8">
            {/* Animated Stepper & Progress Bar */}
            <div className="rounded-2xl glass-panel p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <div className="text-xs font-mono-tech gradient-text-accent font-semibold tabular-nums">
                    {lang === 'pt'
                      ? `Etapa 0${step} de 0${TOTAL_STEPS}`
                      : `Step 0${step} of 0${TOTAL_STEPS}`}
                  </div>
                  <div className="font-display font-bold text-lg sm:text-xl text-[var(--text-primary)]">
                    {stepLabels[step - 1]}
                  </div>
                </div>
                <span className="text-xs font-mono-tech text-[var(--text-muted)] tabular-nums">
                  {progressPct}%
                </span>
              </div>

              {/* Animated gradient progress track */}
              <div className="h-1.5 w-full rounded-full bg-black/[0.06] dark:bg-white/[0.08] overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#BCFF60] via-[#5EEAD4] to-[#38BDF8]"
                  initial={false}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>

              {/* Step selector tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-1">
                {stepLabels.map((label, idx) => {
                  const num = idx + 1;
                  const active = step === num;
                  const done = num < step;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => jumpToStep(num)}
                      className={`px-3 py-2 rounded-xl text-left text-xs transition-all border ${
                        active
                          ? 'bg-gradient-to-r from-[#090D16] to-[#1E293B] text-[#F5F7FA] dark:from-[#BCFF60] dark:to-[#86EFAC] dark:text-[#06080D] border-transparent font-semibold'
                          : done
                          ? 'bg-black/[0.04] dark:bg-white/[0.06] border-[var(--border-hairline)] text-[var(--text-primary)]'
                          : 'bg-transparent border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span className="font-mono-tech mr-1.5 opacity-75">0{num}.</span>
                      <span className="truncate">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Anti-spam honeypot */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="hire-website-trap">Website</label>
              <input
                id="hire-website-trap"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={websiteTrap}
                onChange={(e) => setWebsiteTrap(e.target.value)}
              />
            </div>

            {/* Step Stage */}
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                {step === 1 && (
                  <div className="space-y-6">
                    <div className="space-y-1">
                      <h2 className="font-display font-bold text-2xl text-[var(--text-primary)]">
                        {lang === 'pt'
                          ? 'O que pretendes desenvolver?'
                          : 'What would you like to build?'}
                      </h2>
                      <p className="text-sm text-[var(--text-secondary)]">
                        {lang === 'pt'
                          ? 'Seleciona uma ou várias áreas de colaboração e, se quiseres, detalha os módulos específicos dentro de cada cartão.'
                          : 'Select one or more collaboration areas and optionally pick specific topics inside each card.'}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      {HIRE_COLLABORATION_AREAS.map((area) => {
                        const isSelected = selectedAreas.includes(area.id);
                        return (
                          <SpotlightCard
                            key={area.id}
                            enableTilt
                            tiltStrength={3}
                            accentGlow={`${area.accent}24`}
                            accentBorder={`${area.accent}88`}
                            className={`rounded-2xl glass-panel p-6 flex flex-col justify-between gap-5 transition-all ${
                              isSelected
                                ? 'ring-1 ring-[#3E6B00] dark:ring-[#BCFF60] bg-black/[0.04] dark:bg-white/[0.06]'
                                : ''
                            }`}
                          >
                            <div className="relative z-10 space-y-4">
                              <div className="flex items-start justify-between gap-3">
                                <button
                                  type="button"
                                  onClick={() => toggleArea(area.id)}
                                  aria-pressed={isSelected}
                                  className="flex items-start gap-3 text-left group w-full"
                                >
                                  <span
                                    className="w-10 h-10 rounded-xl border border-[var(--border-hairline)] bg-black/[0.05] dark:bg-white/[0.05] flex items-center justify-center shrink-0 transition-colors"
                                    style={{ color: isSelected ? area.accent : undefined }}
                                  >
                                    {getAreaIcon(area.id)}
                                  </span>
                                  <span className="flex-1">
                                    <span className="block font-display font-bold text-base text-[var(--text-primary)]">
                                      {area.title[lang]}
                                    </span>
                                    <span className="block text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                                      {area.summary[lang]}
                                    </span>
                                  </span>
                                  <span
                                    className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition-all ${
                                      isSelected
                                        ? 'bg-[#BCFF60] border-[#BCFF60] text-[#06080D]'
                                        : 'border-[var(--border-strong)] text-transparent'
                                    }`}
                                  >
                                    <Check className="w-3.5 h-3.5" />
                                  </span>
                                </button>
                              </div>

                              <div className="pt-3 border-t border-[var(--border-hairline)] flex flex-wrap gap-2">
                                {area.capabilities.map((cap) => {
                                  const capSelected = selectedCapabilities.includes(cap.id);
                                  return (
                                    <button
                                      key={cap.id}
                                      type="button"
                                      aria-pressed={capSelected}
                                      onClick={() => toggleCapability(area.id, cap.id)}
                                      className={`px-2.5 py-1.5 rounded-lg text-xs transition-all border ${
                                        capSelected
                                          ? 'border-[#3E6B00]/60 dark:border-[#BCFF60]/60 bg-[#BCFF60]/15 text-[var(--text-primary)] font-medium'
                                          : 'border-[var(--border-hairline)] bg-black/[0.02] dark:bg-white/[0.03] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                                      }`}
                                    >
                                      {cap.label[lang]}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          </SpotlightCard>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <SpotlightCard className="rounded-2xl glass-panel p-6 sm:p-8 lg:p-10 space-y-6">
                    <div className="relative z-10 space-y-1">
                      <h2 className="font-display font-bold text-2xl text-[var(--text-primary)]">
                        {lang === 'pt' ? 'Conta-me sobre o projeto' : 'Tell me about the project'}
                      </h2>
                      <p className="text-sm text-[var(--text-secondary)]">
                        {lang === 'pt'
                          ? 'Partilha a visão geral, os objetivos e o que gostarias de alcançar.'
                          : 'Share the overall vision, objectives, and what you aim to achieve.'}
                      </p>
                    </div>

                    <div className="relative z-10 grid grid-cols-1 gap-5">
                      <div className="space-y-2">
                        <label htmlFor="hire-project-name" className="block text-xs font-semibold text-[var(--text-primary)]">
                          {lang === 'pt' ? 'Nome do projeto *' : 'Project name *'}
                        </label>
                        <input
                          id="hire-project-name"
                          type="text"
                          value={projectName}
                          onChange={(e) => setProjectName(e.target.value)}
                          placeholder={lang === 'pt' ? 'Ex.: Plataforma interna, identidade de marca, portal web' : 'e.g. Internal platform, brand identity, web portal'}
                          className="w-full px-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#3E6B00] dark:focus:border-[#BCFF60]"
                        />
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="hire-project-desc" className="block text-xs font-semibold text-[var(--text-primary)]">
                          {lang === 'pt' ? 'Descrição *' : 'Description *'}
                        </label>
                        <textarea
                          id="hire-project-desc"
                          rows={4}
                          value={projectDescription}
                          onChange={(e) => setProjectDescription(e.target.value)}
                          placeholder={lang === 'pt' ? 'Descreve o contexto, o público e o que pretendes criar...' : 'Describe the context, audience, and what you want to create...'}
                          className="w-full px-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#3E6B00] dark:focus:border-[#BCFF60]"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <label htmlFor="hire-objectives" className="block text-xs font-semibold text-[var(--text-primary)]">
                            {lang === 'pt' ? 'Objetivos' : 'Objectives'}
                          </label>
                          <textarea
                            id="hire-objectives"
                            rows={3}
                            value={projectObjectives}
                            onChange={(e) => setProjectObjectives(e.target.value)}
                            placeholder={lang === 'pt' ? 'Que problema pretendes resolver ou que metas queres atingir?' : 'Which problem are you solving or goals are you targeting?'}
                            className="w-full px-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#3E6B00] dark:focus:border-[#BCFF60]"
                          />
                        </div>

                        <div className="space-y-2">
                          <label htmlFor="hire-features" className="block text-xs font-semibold text-[var(--text-primary)]">
                            {lang === 'pt' ? 'Funcionalidades pretendidas' : 'Desired features'}
                          </label>
                          <textarea
                            id="hire-features"
                            rows={3}
                            value={desiredFeatures}
                            onChange={(e) => setDesiredFeatures(e.target.value)}
                            placeholder={lang === 'pt' ? 'Ex.: área autenticada, painel de gestão, identidade visual...' : 'e.g. authenticated area, dashboard, visual identity...'}
                            className="w-full px-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#3E6B00] dark:focus:border-[#BCFF60]"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="hire-refs" className="block text-xs font-semibold text-[var(--text-primary)]">
                          {lang === 'pt'
                            ? 'Referências ou ligações relevantes (opcional)'
                            : 'Relevant references or links (optional)'}
                        </label>
                        <input
                          id="hire-refs"
                          type="text"
                          value={referencesLinks}
                          onChange={(e) => setReferencesLinks(e.target.value)}
                          placeholder="https://..."
                          className="w-full px-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#3E6B00] dark:focus:border-[#BCFF60]"
                        />
                      </div>
                    </div>
                  </SpotlightCard>
                )}

                {step === 3 && (
                  <SpotlightCard className="rounded-2xl glass-panel p-6 sm:p-8 lg:p-10 space-y-6">
                    <div className="relative z-10 space-y-2">
                      <h2 className="font-display font-bold text-2xl text-[var(--text-primary)]">
                        {lang === 'pt' ? 'Investimento indicativo' : 'Indicative investment'}
                      </h2>
                      <p className="text-sm text-[var(--text-secondary)]">
                        {lang === 'pt'
                          ? 'Estes valores servem apenas para conhecer o orçamento do potencial cliente. Não representam preços oficiais.'
                          : 'These brackets are solely to understand your indicative budget range. They do not represent official pricing.'}
                      </p>
                    </div>

                    <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {BUDGET_OPTIONS.map((opt) => {
                        const active = budget === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => setBudget(opt.value)}
                            aria-pressed={active}
                            className={`p-5 rounded-2xl border text-left transition-all flex items-center justify-between gap-3 ${
                              active
                                ? 'bg-gradient-to-r from-[#090D16] to-[#1E293B] text-[#F5F7FA] dark:from-[#BCFF60]/18 dark:to-[#38BDF8]/18 dark:text-[#F5F7FA] border-[#BCFF60] shadow-[0_8px_24px_rgba(188,255,96,0.16)]'
                                : 'bg-black/[0.02] dark:bg-white/[0.03] border-[var(--border-hairline)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                            }`}
                          >
                            <span className="font-display font-semibold text-base tabular-nums">
                              {opt[lang]}
                            </span>
                            <span
                              className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                                active
                                  ? 'bg-[#BCFF60] border-[#BCFF60] text-[#06080D]'
                                  : 'border-[var(--border-strong)] text-transparent'
                              }`}
                            >
                              <Check className="w-3 h-3" />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </SpotlightCard>
                )}

                {step === 4 && (
                  <SpotlightCard className="rounded-2xl glass-panel p-6 sm:p-8 lg:p-10 space-y-6">
                    <div className="relative z-10 space-y-2">
                      <h2 className="font-display font-bold text-2xl text-[var(--text-primary)]">
                        {lang === 'pt' ? 'Prazo pretendido' : 'Target timeline'}
                      </h2>
                      <p className="text-sm text-[var(--text-secondary)]">
                        {lang === 'pt'
                          ? 'Indica o horizonte temporal que melhor se adapta à tua disponibilidade.'
                          : 'Select the timeframe that best aligns with your planning.'}
                      </p>
                    </div>

                    <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {TIMELINE_OPTIONS.map((opt) => {
                        const active = timeline === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => setTimeline(opt.value)}
                            aria-pressed={active}
                            className={`p-5 rounded-2xl border text-left transition-all flex items-center justify-between gap-3 ${
                              active
                                ? 'bg-gradient-to-r from-[#090D16] to-[#1E293B] text-[#F5F7FA] dark:from-[#BCFF60]/18 dark:to-[#38BDF8]/18 dark:text-[#F5F7FA] border-[#BCFF60] shadow-[0_8px_24px_rgba(56,189,248,0.16)]'
                                : 'bg-black/[0.02] dark:bg-white/[0.03] border-[var(--border-hairline)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                            }`}
                          >
                            <span className="font-display font-semibold text-base">
                              {opt[lang]}
                            </span>
                            <span
                              className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                                active
                                  ? 'bg-[#BCFF60] border-[#BCFF60] text-[#06080D]'
                                  : 'border-[var(--border-strong)] text-transparent'
                              }`}
                            >
                              <Check className="w-3 h-3" />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </SpotlightCard>
                )}

                {step === 5 && (
                  <SpotlightCard className="rounded-2xl glass-panel p-6 sm:p-8 lg:p-10 space-y-6">
                    <div className="relative z-10 space-y-1">
                      <h2 className="font-display font-bold text-2xl text-[var(--text-primary)]">
                        {lang === 'pt' ? 'Informações de contacto' : 'Contact information'}
                      </h2>
                      <p className="text-sm text-[var(--text-secondary)]">
                        {lang === 'pt'
                          ? 'Indica como posso entrar em contacto contigo para dar seguimento à proposta.'
                          : 'Let me know how to reach you regarding this proposal.'}
                      </p>
                    </div>

                    <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label htmlFor="hire-contact-name" className="block text-xs font-semibold text-[var(--text-primary)]">
                          {lang === 'pt' ? 'Nome *' : 'Name *'}
                        </label>
                        <input
                          id="hire-contact-name"
                          type="text"
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder={lang === 'pt' ? 'O teu nome' : 'Your name'}
                          className="w-full px-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#3E6B00] dark:focus:border-[#BCFF60]"
                        />
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="hire-contact-email" className="block text-xs font-semibold text-[var(--text-primary)]">
                          {lang === 'pt' ? 'Email *' : 'Email *'}
                        </label>
                        <input
                          id="hire-contact-email"
                          type="email"
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="nome@exemplo.com"
                          className="w-full px-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#3E6B00] dark:focus:border-[#BCFF60]"
                        />
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="hire-org" className="block text-xs font-semibold text-[var(--text-primary)]">
                          {lang === 'pt'
                            ? 'Empresa ou organização (opcional)'
                            : 'Company or organization (optional)'}
                        </label>
                        <input
                          id="hire-org"
                          type="text"
                          value={organization}
                          onChange={(e) => setOrganization(e.target.value)}
                          placeholder={lang === 'pt' ? 'Empresa, marca ou equipa' : 'Company, brand, or team'}
                          className="w-full px-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#3E6B00] dark:focus:border-[#BCFF60]"
                        />
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="hire-website" className="block text-xs font-semibold text-[var(--text-primary)]">
                          {lang === 'pt' ? 'Website (opcional)' : 'Website (optional)'}
                        </label>
                        <input
                          id="hire-website"
                          type="url"
                          value={website}
                          onChange={(e) => setWebsite(e.target.value)}
                          placeholder="https://..."
                          className="w-full px-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#3E6B00] dark:focus:border-[#BCFF60]"
                        />
                      </div>
                    </div>

                    <div className="relative z-10 space-y-2">
                      <label htmlFor="hire-notes" className="block text-xs font-semibold text-[var(--text-primary)]">
                        {lang === 'pt' ? 'Informação adicional (opcional)' : 'Additional notes (optional)'}
                      </label>
                      <textarea
                        id="hire-notes"
                        rows={3}
                        value={additionalNotes}
                        onChange={(e) => setAdditionalNotes(e.target.value)}
                        placeholder={lang === 'pt' ? 'Notas complementares, disponibilidade para reunião, contexto extra...' : 'Extra notes, meeting availability, additional context...'}
                        className="w-full px-4 py-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#3E6B00] dark:focus:border-[#BCFF60]"
                      />
                    </div>

                    <div className="relative z-10 pt-2">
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
                              Concordo com a{' '}
                              <Link to="/privacidade" className="underline text-[var(--text-primary)]">
                                Política de Privacidade
                              </Link>{' '}
                              e compreendo que o envio desta proposta não constitui um contrato, aceitação comercial ou obrigação de pagamento.
                            </>
                          ) : (
                            <>
                              I agree to the{' '}
                              <Link to="/privacidade" className="underline text-[var(--text-primary)]">
                                Privacy Policy
                              </Link>{' '}
                              and understand that submitting this proposal does not constitute a contract, commercial acceptance, or payment obligation.
                            </>
                          )}
                        </span>
                      </label>
                    </div>
                  </SpotlightCard>
                )}

                {step === 6 && (
                  <SpotlightCard className="rounded-2xl glass-panel p-6 sm:p-8 lg:p-10 space-y-6">
                    <div className="relative z-10 space-y-1">
                      <h2 className="font-display font-bold text-2xl text-[var(--text-primary)]">
                        {lang === 'pt' ? 'Revisão e envio da proposta' : 'Review and submit proposal'}
                      </h2>
                      <p className="text-sm text-[var(--text-secondary)]">
                        {lang === 'pt'
                          ? 'Confirma os detalhes antes de submeter. Podes editar qualquer etapa sem perder os dados introduzidos.'
                          : 'Confirm all details before sending. You can edit any step without losing entered information.'}
                      </p>
                    </div>

                    <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Summary 1: Areas */}
                      <div className="rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-[var(--border-hairline)] p-5 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono-tech text-[var(--text-muted)]">
                            01 · {stepLabels[0]}
                          </span>
                          <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="inline-flex items-center gap-1 text-xs text-[#3E6B00] dark:text-[#BCFF60] hover:underline"
                          >
                            <Edit3 className="w-3 h-3" />
                            <span>{lang === 'pt' ? 'Editar' : 'Edit'}</span>
                          </button>
                        </div>
                        <div className="text-sm font-semibold text-[var(--text-primary)]">
                          {selectedAreas
                            .map((id) => HIRE_COLLABORATION_AREAS.find((a) => a.id === id)?.title[lang])
                            .filter(Boolean)
                            .join(' · ')}
                        </div>
                        {selectedCapabilities.length > 0 && (
                          <div className="text-xs text-[var(--text-secondary)]">
                            {selectedCapabilities
                              .map((cid) =>
                                HIRE_COLLABORATION_AREAS.flatMap((a) => a.capabilities).find(
                                  (c) => c.id === cid
                                )?.label[lang]
                              )
                              .filter(Boolean)
                              .join(' · ')}
                          </div>
                        )}
                      </div>

                      {/* Summary 2: Budget & Timeline */}
                      <div className="rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-[var(--border-hairline)] p-5 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono-tech text-[var(--text-muted)]">
                            03–04 · {stepLabels[2]} & {stepLabels[3]}
                          </span>
                          <button
                            type="button"
                            onClick={() => setStep(3)}
                            className="inline-flex items-center gap-1 text-xs text-[#3E6B00] dark:text-[#BCFF60] hover:underline"
                          >
                            <Edit3 className="w-3 h-3" />
                            <span>{lang === 'pt' ? 'Editar' : 'Edit'}</span>
                          </button>
                        </div>
                        <div className="text-sm font-semibold text-[var(--text-primary)]">
                          {BUDGET_OPTIONS.find((b) => b.value === budget)?.[lang]}
                        </div>
                        <div className="text-xs text-[var(--text-secondary)]">
                          {TIMELINE_OPTIONS.find((t) => t.value === timeline)?.[lang]}
                        </div>
                      </div>

                      {/* Summary 3: Project Details */}
                      <div className="rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-[var(--border-hairline)] p-5 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono-tech text-[var(--text-muted)]">
                            02 · {stepLabels[1]}
                          </span>
                          <button
                            type="button"
                            onClick={() => setStep(2)}
                            className="inline-flex items-center gap-1 text-xs text-[#3E6B00] dark:text-[#BCFF60] hover:underline"
                          >
                            <Edit3 className="w-3 h-3" />
                            <span>{lang === 'pt' ? 'Editar' : 'Edit'}</span>
                          </button>
                        </div>
                        <div className="text-sm font-semibold text-[var(--text-primary)]">
                          {projectName}
                        </div>
                        <p className="text-xs text-[var(--text-secondary)] line-clamp-3">
                          {projectDescription}
                        </p>
                      </div>

                      {/* Summary 4: Contact */}
                      <div className="rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-[var(--border-hairline)] p-5 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono-tech text-[var(--text-muted)]">
                            05 · {stepLabels[4]}
                          </span>
                          <button
                            type="button"
                            onClick={() => setStep(5)}
                            className="inline-flex items-center gap-1 text-xs text-[#3E6B00] dark:text-[#BCFF60] hover:underline"
                          >
                            <Edit3 className="w-3 h-3" />
                            <span>{lang === 'pt' ? 'Editar' : 'Edit'}</span>
                          </button>
                        </div>
                        <div className="text-sm font-semibold text-[var(--text-primary)]">
                          {contactName}
                        </div>
                        <div className="text-xs font-mono-tech text-[var(--text-secondary)]">
                          {contactEmail}
                          {organization ? ` · ${organization}` : ''}
                        </div>
                      </div>
                    </div>

                    <div className="relative z-10 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-[var(--border-hairline)] p-4 flex items-start gap-3 text-xs text-[var(--text-secondary)]">
                      <ShieldCheck className="w-4 h-4 text-[#3E6B00] dark:text-[#BCFF60] shrink-0 mt-0.5" />
                      <span>
                        {lang === 'pt'
                          ? 'O envio desta proposta não constitui um contrato, aceitação comercial ou obrigação de pagamento. Todos os dados são armazenados de forma privada para avaliação inicial.'
                          : 'Submitting this proposal does not constitute a contract, commercial acceptance, or payment obligation. All details are privately stored for initial review.'}
                      </span>
                    </div>
                  </SpotlightCard>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Validation / Server Feedback */}
            {(stepError || serverError) && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-500 dark:text-rose-300"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{stepError ?? serverError}</span>
              </div>
            )}

            {/* Step Navigation Footer */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div>
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-panel text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-all"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>{lang === 'pt' ? 'Etapa anterior' : 'Previous step'}</span>
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[var(--text-muted)]">
                    <Lock className="w-3.5 h-3.5" />
                    <span>
                      {lang === 'pt'
                        ? 'Proposta protegida por validação e anti-spam'
                        : 'Protected by server validation & anti-spam'}
                    </span>
                  </span>
                )}
              </div>

              <div>
                {step < TOTAL_STEPS ? (
                  <MagneticButton
                    onClick={handleNext}
                    className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#090D16] to-[#1E293B] text-[#F5F7FA] dark:from-[#BCFF60] dark:to-[#6EE7B7] dark:text-[#06080D] text-sm font-semibold gap-2 shadow-[0_10px_28px_rgba(188,255,96,0.22)] hover:brightness-105 transition-all"
                  >
                    <span>{lang === 'pt' ? 'Continuar' : 'Continue'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </MagneticButton>
                ) : (
                  <MagneticButton
                    onClick={handleSubmit}
                    className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#090D16] to-[#1E293B] text-[#F5F7FA] dark:from-[#BCFF60] dark:to-[#6EE7B7] dark:text-[#06080D] text-sm font-semibold gap-2 shadow-[0_10px_30px_rgba(188,255,96,0.28)] hover:brightness-105 transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {submitting
                        ? lang === 'pt'
                          ? 'A submeter proposta...'
                          : 'Submitting proposal...'
                        : lang === 'pt'
                        ? 'Submeter proposta'
                        : 'Submit proposal'}
                    </span>
                  </MagneticButton>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
