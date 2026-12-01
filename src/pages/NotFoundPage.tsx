import { ArrowLeft, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MagneticButton } from '../components/MagneticButton';
import { usePortfolio } from '../hooks/usePortfolioContext';

export function NotFoundPage() {
  const { t, openSearch } = usePortfolio();

  return (
    <section className="min-h-[70vh] flex items-center justify-center px-4 py-20">
      <div className="max-w-lg w-full text-center space-y-6 rounded-3xl glass-panel p-8 sm:p-10">
        <div className="text-xs font-mono-tech gradient-text-accent font-semibold">
          {t.notFound.code}
        </div>
        <h1 className="text-section-display font-display font-bold gradient-text-primary">
          {t.notFound.title}
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)]">
          {t.notFound.description}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <MagneticButton
            to="/"
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#090D16] to-[#1E293B] text-[#F5F7FA] dark:from-[#BCFF60] dark:to-[#86EFAC] dark:text-[#06080D] text-xs font-semibold gap-2 shadow-[0_8px_24px_rgba(188,255,96,0.2)]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.notFound.backHome}</span>
          </MagneticButton>

          <button
            type="button"
            onClick={openSearch}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] border border-[var(--border-strong)] text-xs font-medium text-[var(--text-primary)] hover:bg-black/[0.08] dark:hover:bg-white/[0.1] transition-colors"
          >
            <Search className="w-4 h-4" />
            <span>{t.notFound.openSearch}</span>
          </button>
        </div>

        <div className="pt-4">
          <Link
            to="/projetos/shark-store"
            className="text-xs font-mono-tech text-[var(--text-muted)] hover:text-[var(--text-primary)] underline underline-offset-4"
          >
            Shark Store · Shark Control Center
          </Link>
        </div>
      </div>
    </section>
  );
}
