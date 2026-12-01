import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Compass, FolderKanban, Layers, Search, Sparkles, Terminal, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { usePortfolio } from '../hooks/usePortfolioContext';
import type { SearchEntry } from '../types/portfolio';
import { buildSearchEntries, searchPortfolioEntries } from '../utils/portfolioLogic';

export function CommandPalette() {
  const { isSearchOpen, closeSearch, lang, t } = usePortfolio();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const entries = useMemo(() => buildSearchEntries(lang), [lang]);
  const results = useMemo(() => searchPortfolioEntries(entries, query), [entries, query]);

  useEffect(() => {
    if (isSearchOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const executeEntry = (entry: SearchEntry) => {
    closeSearch();
    if (entry.to) {
      navigate(entry.to);
      return;
    }
    if (entry.href) {
      window.open(entry.href, '_blank', 'noopener,noreferrer');
      return;
    }
    if (entry.sectionId) {
      if (location.pathname !== '/') {
        navigate(`/#${entry.sectionId}`);
        setTimeout(() => {
          document.getElementById(entry.sectionId!)?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        document.getElementById(entry.sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  useEffect(() => {
    if (!isSearchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeSearch();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length > 0 ? (prev - 1 + results.length) % results.length : 0
        );
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        executeEntry(results[activeIndex]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, results, activeIndex, closeSearch]);

  if (!isSearchOpen) return null;

  const getKindIcon = (kind: SearchEntry['kind']) => {
    switch (kind) {
      case 'project':
        return <FolderKanban className="w-4 h-4 text-[#3E6B00] dark:text-[#BCFF60]" />;
      case 'page':
        return <Sparkles className="w-4 h-4 text-[#38BDF8]" />;
      case 'skill':
        return <Sparkles className="w-4 h-4 text-[var(--text-secondary)]" />;
      case 'tech':
        return <Terminal className="w-4 h-4 text-[var(--text-secondary)]" />;
      case 'link':
        return <ArrowUpRight className="w-4 h-4 text-[#3E6B00] dark:text-[#BCFF60]" />;
      default:
        return <Compass className="w-4 h-4 text-[var(--text-secondary)]" />;
    }
  };

  const getKindLabel = (kind: SearchEntry['kind']) => {
    if (kind === 'project') return t.commandPalette.groups.project;
    if (kind === 'page') return t.commandPalette.groups.page;
    if (kind === 'skill') return t.commandPalette.groups.skill;
    if (kind === 'tech') return t.commandPalette.groups.tech;
    if (kind === 'link') return t.commandPalette.groups.link;
    return t.commandPalette.groups.section;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.searchLabel}
      className="fixed inset-0 z-[90] flex items-start justify-center pt-[12vh] px-4 bg-[#06080D]/72 backdrop-blur-md"
      onClick={closeSearch}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl glass-panel-elevated text-[var(--text-primary)] overflow-hidden shadow-[0_28px_90px_rgba(0,0,0,0.65)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top specular hairline */}
        <div
          aria-hidden="true"
          className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent pointer-events-none"
        />

        <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--border-hairline)]">
          <Search className="w-4 h-4 text-[#3E6B00] dark:text-[#BCFF60] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.commandPalette.placeholder}
            aria-label={t.nav.searchLabel}
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label={t.studio.closeLightbox}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-12 px-4 text-center text-sm text-[var(--text-muted)]">
              <Layers className="w-6 h-6 mx-auto mb-2 opacity-60" />
              <p>{t.commandPalette.empty}</p>
            </div>
          ) : (
            <ul role="listbox" className="space-y-1">
              {results.slice(0, 14).map((entry, idx) => {
                const selected = idx === activeIndex;
                return (
                  <li key={entry.id} role="option" aria-selected={selected}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => executeEntry(entry)}
                      className={`w-full flex items-center justify-between gap-4 px-3.5 py-2.5 rounded-xl text-left transition-all ${
                        selected
                          ? 'bg-black/[0.06] dark:bg-white/[0.09] border border-black/[0.06] dark:border-white/[0.12] text-[var(--text-primary)]'
                          : 'border border-transparent text-[var(--text-secondary)] hover:bg-black/[0.04] dark:hover:bg-white/[0.05]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="shrink-0">{getKindIcon(entry.kind)}</span>
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-[var(--text-primary)] truncate">
                            {entry.title}
                          </div>
                          <div className="text-xs text-[var(--text-muted)] truncate">
                            {entry.subtitle}
                          </div>
                        </div>
                      </div>
                      <span className="text-[11px] font-mono-tech text-[var(--text-muted)] shrink-0">
                        {getKindLabel(entry.kind)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="px-5 py-3 border-t border-[var(--border-hairline)] text-[11px] font-mono-tech text-[var(--text-muted)] flex items-center justify-between bg-black/[0.02] dark:bg-white/[0.02]">
          <span>{t.commandPalette.hint}</span>
          <span>{results.length}</span>
        </div>
      </div>
    </div>
  );
}
