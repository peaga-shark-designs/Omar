import { ScrollHighlightParagraph } from '../components/KineticText';
import { SpotlightCard } from '../components/SpotlightCard';
import { usePortfolio } from '../hooks/usePortfolioContext';

export function AboutSection() {
  const { t } = usePortfolio();

  return (
    <section
      id="sobre"
      className="relative py-20 sm:py-28 border-t border-[var(--border-hairline)] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-[-5%] w-[420px] h-[420px] rounded-full bg-violet-500/10 blur-[130px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left editorial title column */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-mono-tech gradient-text-accent font-semibold">
              {t.about.sectionIndex} {t.nav.about}
            </span>
            <h2 className="text-section-display font-display font-bold gradient-text-primary">
              {t.about.title}
            </h2>
            <p className="text-base sm:text-lg font-medium text-[var(--text-primary)] leading-snug pt-2">
              {t.about.lead}
            </p>
          </div>

          {/* Right frosted glass narrative panel + pillars */}
          <div className="lg:col-span-7 space-y-6">
            <SpotlightCard className="rounded-2xl glass-panel p-6 sm:p-8 space-y-5 text-base text-[var(--text-secondary)] leading-relaxed">
              <div
                aria-hidden="true"
                className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/35 dark:via-white/20 to-transparent pointer-events-none"
              />
              {t.about.paragraphs.map((paragraph, idx) => (
                <ScrollHighlightParagraph key={idx} text={paragraph} className="relative z-10" />
              ))}
            </SpotlightCard>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {t.about.pillars.map((pillar) => (
                <div
                  key={pillar.label}
                  className="rounded-xl glass-panel p-4 sm:p-5 space-y-1"
                >
                  <div className="text-xs font-mono-tech text-[var(--text-muted)]">
                    {pillar.label}
                  </div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">
                    {pillar.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
