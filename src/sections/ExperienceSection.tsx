import { SpotlightCard } from '../components/SpotlightCard';
import { EXPERIENCE_RECORDS } from '../data/portfolioData';
import { usePortfolio } from '../hooks/usePortfolioContext';

export function ExperienceSection() {
  const { lang, t } = usePortfolio();

  return (
    <section id="experiencia" className="py-20 sm:py-28 border-t border-[var(--border-hairline)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <span className="text-xs font-mono-tech gradient-text-accent font-semibold">
            {t.experience.sectionIndex} {t.nav.experience}
          </span>
          <h2 className="text-section-display font-display font-bold gradient-text-primary">
            {t.experience.title}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {t.experience.subtitle}
          </p>
        </div>

        <div className="space-y-5">
          {EXPERIENCE_RECORDS.map((record, idx) => (
            <SpotlightCard
              key={record.id}
              className="rounded-2xl glass-panel p-6 sm:p-8"
            >
              <article className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
                <div className="lg:col-span-4 space-y-1.5">
                  <div className="text-xs font-mono-tech gradient-text-accent font-semibold">
                    0{idx + 1} · {record.period[lang]}
                  </div>
                  <h3 className="font-display font-bold text-xl text-[var(--text-primary)]">
                    {record.organization[lang]}
                  </h3>
                  <p className="text-sm font-medium text-[var(--text-secondary)]">
                    {record.role[lang]}
                  </p>
                </div>

                <div className="lg:col-span-8 space-y-5">
                  <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                    {record.scope[lang]}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-[var(--border-hairline)]">
                    <div className="space-y-2 pt-2">
                      <div className="text-xs font-mono-tech text-[var(--text-muted)]">
                        {t.experience.responsibilitiesLabel}
                      </div>
                      <ul className="space-y-1.5 text-sm text-[var(--text-secondary)]">
                        {record.responsibilities.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 mt-2 rounded-xs bg-[#3E6B00] dark:bg-[#BCFF60] shrink-0" />
                            <span>{item[lang]}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2 pt-2">
                      <div className="text-xs font-mono-tech text-[var(--text-muted)]">
                        {t.experience.contributionsLabel}
                      </div>
                      <ul className="space-y-1.5 text-sm text-[var(--text-secondary)]">
                        {record.contributions.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 mt-2 rounded-xs bg-sky-500/80 shrink-0" />
                            <span>{item[lang]}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
