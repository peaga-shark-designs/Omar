import { usePortfolio } from '../hooks/usePortfolioContext';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function KineticTextPlaceholder() {
  const { t } = usePortfolio();
  const reducedMotion = useReducedMotion();

  return (
    <div
      className="hidden md:block overflow-hidden max-w-lg text-xs font-mono-tech text-[var(--text-muted)]"
      style={{
        maskImage: 'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
      }}
    >
      <div className={`flex gap-6 whitespace-nowrap ${reducedMotion ? '' : 'animate-marquee'}`}>
        <span>{t.marquee}</span>
        <span>{t.marquee}</span>
      </div>
    </div>
  );
}
