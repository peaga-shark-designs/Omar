import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, Github, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HireMagneticButton } from '../components/HireMagneticButton';
import { MagneticButton } from '../components/MagneticButton';
import { SpotlightCard } from '../components/SpotlightCard';
import { CONFIRMED_CONTACT } from '../data/portfolioData';
import { usePortfolio } from '../hooks/usePortfolioContext';

export function ContactSection() {
  const { lang, t } = usePortfolio();
  const [copied, setCopied] = useState(false);

  const handleCopyGithub = async () => {
    try {
      await navigator.clipboard.writeText(CONFIRMED_CONTACT.githubUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contacto"
      className="relative py-20 sm:py-28 border-t border-[var(--border-hairline)] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[15%] w-[520px] h-[320px] rounded-full bg-[#BCFF60]/12 dark:bg-[#BCFF60]/10 blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-mono-tech gradient-text-accent font-semibold">
              {t.contact.sectionIndex} {t.nav.contact}
            </span>
            <h2 className="text-section-display font-display font-bold gradient-text-primary">
              {t.contact.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-lg">
              {t.contact.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <HireMagneticButton to="/hire" className="px-5 py-3 text-xs sm:text-sm">
                <Sparkles className="w-4 h-4 text-[#BCFF60]" />
                <span>{t.contact.ctaSendProposal}</span>
              </HireMagneticButton>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-panel text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-all"
              >
                <span>{t.contact.ctaContactOmar}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <p className="text-xs font-mono-tech text-[var(--text-muted)] pt-2">
              {t.contact.confirmedChannelsNote}
            </p>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <SpotlightCard className="rounded-2xl glass-panel p-6 sm:p-8 space-y-6">
              <div
                aria-hidden="true"
                className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/35 dark:via-white/20 to-transparent pointer-events-none"
              />

              <div className="relative z-10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-black/[0.05] dark:bg-white/[0.06] border border-[var(--border-hairline)] flex items-center justify-center text-[var(--text-primary)]">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono-tech text-[var(--text-muted)]">
                      {t.contact.githubTitle}
                    </div>
                    <div className="font-display font-bold text-lg text-[var(--text-primary)]">
                      @{CONFIRMED_CONTACT.githubHandle}
                    </div>
                  </div>
                </div>

                <span className="text-xs font-mono-tech text-[var(--text-muted)]">
                  {CONFIRMED_CONTACT.location[lang]}
                </span>
              </div>

              <div className="relative z-10 flex flex-wrap items-center gap-3">
                <MagneticButton
                  href={CONFIRMED_CONTACT.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#090D16] to-[#1E293B] text-[#F5F7FA] dark:from-[#BCFF60] dark:to-[#86EFAC] dark:text-[#06080D] text-xs font-semibold gap-2 shadow-[0_8px_24px_rgba(188,255,96,0.2)] hover:brightness-105 transition-all"
                >
                  <span>{t.contact.githubAction}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>

                <button
                  type="button"
                  onClick={handleCopyGithub}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-black/[0.04] dark:bg-white/[0.05] border border-[var(--border-hairline)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-all"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#3E6B00] dark:text-[#BCFF60]" />
                      <span>{t.contact.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{t.contact.copyUrl}</span>
                    </>
                  )}
                </button>
              </div>
            </SpotlightCard>

            <div className="rounded-2xl glass-panel p-6 space-y-2">
              <div className="text-xs font-mono-tech text-[var(--text-muted)]">
                {t.contact.availabilityTitle}
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {t.contact.availabilityText}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
