import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { BrandIdentityShowcase } from '../components/BrandIdentityShowcase';
import { LightboxModal } from '../components/LightboxModal';
import { MotionFramePreview } from '../components/MotionFramePreview';
import { SpotlightCard } from '../components/SpotlightCard';
import { STUDIO_WORKS } from '../data/portfolioData';
import { usePortfolio } from '../hooks/usePortfolioContext';

export function CreativeStudioSection() {
  const { lang, t } = usePortfolio();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section
      id="studio"
      className="relative py-20 sm:py-28 border-t border-[var(--border-hairline)] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-[-6%] w-[460px] h-[460px] rounded-full bg-violet-500/10 blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <span className="text-xs font-mono-tech gradient-text-accent font-semibold">
            {t.studio.sectionIndex} {t.nav.studio}
          </span>
          <h2 className="text-section-display font-display font-bold gradient-text-primary">
            {t.studio.title}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {t.studio.subtitle}
          </p>
        </div>

        {/* OMAR. Brand Identity & Motion Logo System */}
        <BrandIdentityShowcase />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STUDIO_WORKS.map((work, index) => (
            <SpotlightCard
              key={work.id}
              accentBorder={`${work.accentColor}77`}
              accentGlow={`${work.accentColor}24`}
              className="rounded-2xl glass-panel overflow-hidden flex flex-col justify-between group"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/35 dark:via-white/20 to-transparent z-20 pointer-events-none"
              />

              <div
                role="button"
                tabIndex={0}
                onClick={(e) => {
                  if ((e.target as HTMLElement).closest('button')) return;
                  setLightboxIndex(index);
                }}
                onKeyDown={(e) => {
                  if ((e.target as HTMLElement).closest('button')) return;
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxIndex(index);
                  }
                }}
                aria-label={`${t.studio.enlarge}: ${work.title[lang]}`}
                data-cursor="media"
                data-cursor-accent={work.accentColor}
                className="relative z-10 p-3 pb-0 text-left focus-visible:outline-none"
              >
                {work.kind === 'image' && work.imageSrc ? (
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#0A0D14] border border-white/10">
                    <img
                      src={work.imageSrc}
                      alt={work.title[lang]}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                ) : work.conceptId ? (
                  <MotionFramePreview conceptId={work.conceptId} compact />
                ) : null}
              </div>

              <div className="relative z-10 p-5 sm:p-6 flex flex-col justify-between flex-1 gap-4">
                <div className="space-y-1.5">
                  <div className="text-xs font-mono-tech text-[var(--text-muted)]">
                    {work.projectName} · {work.medium[lang]}
                  </div>
                  <h3 className="font-display font-semibold text-base sm:text-lg text-[var(--text-primary)]">
                    {work.title[lang]}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {work.description[lang]}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/[0.04] dark:bg-white/[0.06] border border-[var(--border-hairline)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-all"
                  >
                    <Maximize2 className="w-3.5 h-3.5" style={{ color: work.accentColor }} />
                    <span>{t.studio.enlarge}</span>
                  </button>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>

      <LightboxModal
        items={STUDIO_WORKS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </section>
  );
}
