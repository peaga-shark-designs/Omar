import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { KineticTextPlaceholder } from './KineticHelper';
import { MagneticButton } from '../components/MagneticButton';
import { MonogramLogo } from '../components/MonogramLogo';
import { SplitHeadline } from '../components/KineticText';
import { usePortfolio } from '../hooks/usePortfolioContext';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function HeroSection() {
  const { t } = usePortfolio();
  const reducedMotion = useReducedMotion();

  const { scrollY } = useScroll();

  const monogramParallaxY = useTransform(scrollY, [0, 720], [0, 44]);
  const copyParallaxY = useTransform(scrollY, [0, 720], [0, 18]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="inicio"
      className="relative min-h-[calc(100vh-4.75rem)] flex flex-col justify-between overflow-hidden pt-8 pb-8 sm:pt-12 sm:pb-12"
    >
      {/* Atmospheric multi-layer volumetric backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-[-8%] w-[520px] h-[520px] rounded-full bg-sky-500/12 dark:bg-sky-500/14 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-6%] w-[580px] h-[580px] rounded-full bg-[#BCFF60]/16 dark:bg-[#BCFF60]/12 blur-[125px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-[32%] w-[440px] h-[440px] rounded-full bg-violet-500/10 dark:bg-violet-600/12 blur-[140px]"
      />

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 my-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Headline & Narrative */}
          <motion.div
            style={reducedMotion ? undefined : { y: copyParallaxY }}
            className="lg:col-span-7 space-y-6 sm:space-y-8"
          >
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-3 font-mono-tech text-xs sm:text-sm text-[var(--text-secondary)] tracking-tight"
            >
              <MonogramLogo mode="mark" size={20} enable3D={false} sequential subtleGlow />
              <span>{t.hero.kicker}</span>
            </motion.div>

            <SplitHeadline
              as="h1"
              text={t.hero.headline}
              highlightLastWord
              className="text-hero-display font-display font-extrabold text-[var(--text-primary)] max-w-2xl"
            />

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel rounded-2xl p-5 sm:p-6 max-w-xl"
            >
              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                {t.hero.description}
              </p>
            </motion.div>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <MagneticButton
                onClick={() => scrollTo('projetos')}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#090D16] via-[#1E293B] to-[#090D16] text-[#F5F7FA] dark:from-[#BCFF60] dark:via-[#A9FA66] dark:to-[#6EE7B7] dark:text-[#06080D] text-sm font-semibold gap-2.5 shadow-[0_12px_32px_rgba(188,255,96,0.22)] hover:brightness-105 transition-all"
              >
                <span>{t.hero.ctaProjects}</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollTo('sobre')}
                className="px-6 py-3.5 rounded-xl glass-panel text-[var(--text-primary)] text-sm font-medium hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-all"
              >
                <span>{t.hero.ctaAbout}</span>
              </MagneticButton>
            </motion.div>
          </motion.div>

          {/* Integrated Interactive Digital Identity Monogram */}
          <motion.div
            style={reducedMotion ? undefined : { y: monogramParallaxY }}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <MonogramLogo mode="hero" enable3D sequential subtleGlow />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator & Marquee Divider */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-8 flex items-center justify-between gap-4 border-t border-[var(--border-hairline)] mt-10">
        <button
          type="button"
          onClick={() => scrollTo('projetos')}
          className="inline-flex items-center gap-2 text-xs font-mono-tech text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
        >
          <ArrowDown className="w-3.5 h-3.5" />
          <span>{t.hero.scrollCue}</span>
        </button>

        <KineticTextPlaceholder />
      </div>
    </section>
  );
}
