import { SpotlightCard } from '../components/SpotlightCard';
import { TechLogo } from '../components/TechLogo';
import { TECH_STACK } from '../data/portfolioData';
import { usePortfolio } from '../hooks/usePortfolioContext';

export function TechStackSection() {
  const { lang, t } = usePortfolio();

  return (
    <section
      id="tecnologias"
      className="relative py-20 sm:py-28 border-t border-[var(--border-hairline)] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-[10%] w-[460px] h-[340px] rounded-full bg-sky-500/10 blur-[130px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-mono-tech gradient-text-accent font-semibold">
              {t.tech.sectionIndex} {t.tech.title}
            </span>
            <h2 className="text-section-display font-display font-bold gradient-text-primary">
              {t.tech.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {t.tech.subtitle}
            </p>
          </div>
          <p className="text-xs font-mono-tech text-[var(--text-muted)] max-w-xs">
            {t.tech.note}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TECH_STACK.map((tool) => (
            <SpotlightCard
              key={tool.id}
              className="rounded-xl glass-panel p-5 flex flex-col justify-between gap-4 hover:border-[var(--border-strong)] transition-colors"
            >
              <div className="relative z-10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-lg bg-black/[0.04] dark:bg-white/[0.06] border border-[var(--border-hairline)] flex items-center justify-center text-[var(--text-primary)] shrink-0">
                    <TechLogo id={tool.id} />
                  </span>
                  <h3 className="font-display font-semibold text-base text-[var(--text-primary)] truncate">
                    {tool.name}
                  </h3>
                </div>
              </div>
              <div className="relative z-10 space-y-1">
                <div className="text-[11px] font-mono-tech text-[#3E6B00] dark:text-[#BCFF60]">
                  {tool.category[lang]}
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {tool.usage[lang]}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
