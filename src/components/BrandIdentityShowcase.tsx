import { useState } from 'react';
import { motion } from 'motion/react';
import { MonogramLogo } from './MonogramLogo';
import { SpotlightCard } from './SpotlightCard';
import { usePortfolio } from '../hooks/usePortfolioContext';
import { useReducedMotion } from '../hooks/useReducedMotion';

type ShowcaseTab = 'motion' | 'dark' | 'light' | 'mono' | 'reduced';

export function BrandIdentityShowcase() {
  const { t } = usePortfolio();
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('motion');
  const [replayKey, setReplayKey] = useState(0);

  const tabs: Array<{ id: ShowcaseTab; label: string }> = [
    { id: 'motion', label: t.studio.brandSystem.tabs.motion },
    { id: 'dark', label: t.studio.brandSystem.tabs.dark },
    { id: 'light', label: t.studio.brandSystem.tabs.light },
    { id: 'mono', label: t.studio.brandSystem.tabs.mono },
    { id: 'reduced', label: t.studio.brandSystem.tabs.reduced },
  ];

  const handleSelectTab = (id: ShowcaseTab) => {
    setActiveTab(id);
    if (id === 'motion') {
      setReplayKey((k) => k + 1);
    }
  };

  return (
    <SpotlightCard
      data-cursor="brand"
      accentGlow="rgba(188, 255, 96, 0.14)"
      accentBorder="rgba(188, 255, 96, 0.45)"
      className="rounded-2xl glass-panel p-6 sm:p-8 space-y-6"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/40 dark:via-white/25 to-transparent pointer-events-none"
      />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-mono-tech gradient-text-accent font-semibold">
            {t.studio.brandSystem.kicker}
          </div>
          <h3 className="font-display font-bold text-2xl sm:text-3xl text-[var(--text-primary)]">
            {t.studio.brandSystem.title}
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            {t.studio.brandSystem.subtitle}
          </p>
        </div>

        {/* Interactive variant tabs */}
        <div
          role="tablist"
          aria-label={t.studio.brandSystem.title}
          className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-black/[0.04] dark:bg-white/[0.04] border border-[var(--border-hairline)] shrink-0"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-gradient-to-r from-[#090D16] to-[#1E293B] text-[#F5F7FA] dark:from-[#BCFF60] dark:to-[#86EFAC] dark:text-[#06080D] shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage Canvas */}
      <div className="relative z-10">
        {activeTab === 'motion' && (
          <div
            key={replayKey}
            className="rounded-xl bg-[#06080D] border border-white/10 p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-35 pointer-events-none"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 25% 50%, rgba(188,255,96,0.16), transparent 55%), radial-gradient(circle at 80% 35%, rgba(56,189,248,0.14), transparent 55%)',
              }}
            />

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex items-center gap-6"
            >
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
                <MonogramLogo mode="mark" size={68} variant="dark" enable3D sequential subtleGlow />
              </div>
              <div className="space-y-1.5">
                <div className="font-display font-extrabold text-3xl sm:text-4xl tracking-[-0.035em] text-[#F5F7FA]">
                  OMAR<span className="text-[#BCFF60]">.</span>
                </div>
                <div className="text-xs font-mono-tech text-[#94A3B8]">
                  {t.studio.brandSystem.wordmarkLabel}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 grid grid-cols-3 gap-3 text-center"
            >
              <div className="px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="text-[11px] font-mono-tech text-[#94A3B8]">64px</div>
                <div className="mt-2 flex justify-center">
                  <MonogramLogo mode="mark" size={36} variant="dark" enable3D={false} sequential subtleGlow />
                </div>
              </div>
              <div className="px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="text-[11px] font-mono-tech text-[#94A3B8]">32px</div>
                <div className="mt-2 flex justify-center items-center h-9">
                  <MonogramLogo mode="mark" size={24} variant="dark" enable3D={false} sequential subtleGlow />
                </div>
              </div>
              <div className="px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="text-[11px] font-mono-tech text-[#94A3B8]">16px</div>
                <div className="mt-2 flex justify-center items-center h-9">
                  <MonogramLogo mode="mark" size={16} variant="dark" enable3D={false} sequential subtleGlow />
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {activeTab === 'dark' && (
          <div className="rounded-xl bg-[#06080D] border border-white/10 p-10 sm:p-14 flex flex-col sm:flex-row items-center justify-between gap-8">
            <MonogramLogo mode="compact" variant="dark" size="lg" showWordmark enable3D sequential={false} subtleGlow />
            <div className="flex items-center gap-4 text-xs font-mono-tech text-[#94A3B8]">
              <span>#06080D</span>
              <span aria-hidden="true">·</span>
              <span>#F5F7FA</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#BCFF60]">#BCFF60 → #38BDF8</span>
            </div>
          </div>
        )}

        {activeTab === 'light' && (
          <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-10 sm:p-14 flex flex-col sm:flex-row items-center justify-between gap-8">
            <MonogramLogo mode="compact" variant="light" size="lg" showWordmark enable3D sequential={false} subtleGlow />
            <div className="flex items-center gap-4 text-xs font-mono-tech text-slate-600">
              <span>#F8FAFC</span>
              <span aria-hidden="true">·</span>
              <span>#090D16</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#3E6B00]">#4D7C0F → #2563EB</span>
            </div>
          </div>
        )}

        {activeTab === 'mono' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl bg-[#090D16] text-white border border-white/10 p-8 sm:p-10 flex items-center justify-between">
              <MonogramLogo mode="compact" variant="mono" size="lg" showWordmark enable3D sequential={false} subtleGlow={false} />
              <span className="text-xs font-mono-tech text-white/60">Mono Dark</span>
            </div>
            <div className="rounded-xl bg-white text-[#090D16] border border-slate-200 p-8 sm:p-10 flex items-center justify-between">
              <MonogramLogo mode="compact" variant="mono" size="lg" showWordmark enable3D sequential={false} subtleGlow={false} />
              <span className="text-xs font-mono-tech text-slate-500">Mono Light</span>
            </div>
          </div>
        )}

        {activeTab === 'reduced' && (
          <div className="rounded-xl bg-[#0B0F18] border border-white/10 p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-8">
            <div className="space-y-1">
              <div className="text-sm font-semibold text-[#F5F7FA]">
                {t.studio.brandSystem.reducedLabel}
              </div>
              <div className="text-xs font-mono-tech text-[#94A3B8]">
                Favicon · App Icon · Navigation Mark
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-2xl bg-[#06080D] border border-white/15 flex items-center justify-center shadow-lg">
                  <MonogramLogo mode="mark" size={44} variant="dark" enable3D={false} sequential={false} subtleGlow={false} />
                </div>
                <span className="text-[11px] font-mono-tech text-[#94A3B8]">64px</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-[#06080D] border border-white/15 flex items-center justify-center shadow-md">
                  <MonogramLogo mode="mark" size={26} variant="dark" enable3D={false} sequential={false} subtleGlow={false} />
                </div>
                <span className="text-[11px] font-mono-tech text-[#94A3B8]">32px</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-[#06080D] border border-white/15 flex items-center justify-center">
                  <MonogramLogo mode="mark" size={16} variant="dark" enable3D={false} sequential={false} subtleGlow={false} />
                </div>
                <span className="text-[11px] font-mono-tech text-[#94A3B8]">16px</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </SpotlightCard>
  );
}
