import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MonogramLogo } from '../components/MonogramLogo';
import { CONFIRMED_CONTACT } from '../data/portfolioData';
import { usePortfolio } from '../hooks/usePortfolioContext';

export function Footer() {
  const { t, lang, toggleLang, theme, toggleTheme } = usePortfolio();

  return (
    <footer className="border-t border-[var(--border-hairline)] py-10 bg-white/30 dark:bg-white/[0.02] backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <Link to="/" data-cursor="brand" aria-label={t.brand} className="inline-flex items-center">
            <MonogramLogo mode="compact" size="sm" showWordmark enable3D sequential={false} subtleGlow />
          </Link>
          <p className="text-xs text-[var(--text-muted)]">
            {t.footer.rights} · {t.footer.builtWith}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 sm:gap-5 text-xs text-[var(--text-secondary)]">
          <Link to="/contact" className="hover:text-[var(--text-primary)] transition-colors">
            {t.nav.contact}
          </Link>

          <Link
            to="/hire"
            className="font-semibold text-[var(--text-primary)] hover:text-[#3E6B00] dark:hover:text-[#BCFF60] transition-colors"
          >
            {t.nav.hire}
          </Link>

          <Link to="/privacidade" className="hover:text-[var(--text-primary)] transition-colors">
            {t.nav.privacy}
          </Link>

          <Link to="/admin" className="hover:text-[var(--text-primary)] transition-colors font-mono-tech">
            {t.nav.admin}
          </Link>

          <a
            href={CONFIRMED_CONTACT.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[var(--text-primary)] transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </button>

          <button
            type="button"
            onClick={toggleLang}
            className="hover:text-[var(--text-primary)] transition-colors font-mono-tech"
          >
            {lang === 'pt' ? 'EN' : 'PT'}
          </button>
        </div>
      </div>
    </footer>
  );
}
