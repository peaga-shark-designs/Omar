import { SpotlightCard } from '../components/SpotlightCard';
import { SKILL_PILLARS } from '../data/portfolioData';
import { usePortfolio } from '../hooks/usePortfolioContext';

export function SkillsSection() {
  const { lang, t } = usePortfolio();

  return (
    <section
      id="competencias"
      className="relative py-20 sm:py-28 border-t border-[var(--border-hairline)] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 left-[-6%] w-[460px] h-[460px] rounded-full bg-[#BCFF60]/10 dark:bg-[#BCFF60]/8 blur-[135px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <span className="text-xs font-mono-tech gradient-text-accent font-semibold">
            {t.skills.sectionIndex} {t.nav.skills}
          </span>
          <h2 className="text-section-display font-display font-bold gradient-text-primary">
            {t.skills.title}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {t.skills.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_PILLARS.map((pillar, idx) => (
            <SpotlightCard
              key={pillar.id}
              className="rounded-2xl glass-panel p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/35 dark:via-white/20 to-transparent pointer-events-none"
              />

              <div className="relative z-10 space-y-2">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-mono-tech gradient-text-accent font-semibold">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl text-[var(--text-primary)]">
                  {pillar.title[lang]}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {pillar.subtitle[lang]}
                </p>
              </div>

              <div className="relative z-10 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
                {pillar.items.map((item) => (
                  <div
                    key={item.id}
                    className="py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5"
                  >
                    <div>
                      <div className="text-sm font-medium text-[var(--text-primary)]">
                        {item.name[lang]}
                      </div>
                      <div className="text-xs text-[var(--text-muted)] mt-0.5">
                        {item.context[lang]}
                      </div>
                    </div>
                    <span
                      className={`text-[11px] font-mono-tech shrink-0 ${
                        item.maturity === 'developing'
                          ? 'text-[var(--text-muted)]'
                          : 'text-[#3E6B00] dark:text-[#BCFF60]'
                      }`}
                    >
                      {t.skills.maturityLabels[item.maturity]}
                    </span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
