import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { getCopy } from '../data/i18n';
import type { Language, Theme } from '../types/portfolio';
import { resolveInitialLanguage, resolveInitialTheme } from '../utils/portfolioLogic';

interface PortfolioContextValue {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  lang: Language;
  toggleLang: () => void;
  setLang: (lang: Language) => void;
  t: ReturnType<typeof getCopy>;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

const THEME_STORAGE_KEY = 'omar-theme';
const LANG_STORAGE_KEY = 'omar-lang';

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'dark';
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    const prefersLight = window.matchMedia?.('(prefers-color-scheme: light)').matches ?? false;
    return resolveInitialTheme(stored, prefersLight);
  });

  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'pt';
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    return resolveInitialLanguage(stored);
  });

  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [lang]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const setTheme = useCallback((next: Theme) => setThemeState(next), []);
  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const setLang = useCallback((next: Language) => setLangState(next), []);
  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'pt' ? 'en' : 'pt'));
  }, []);

  const openSearch = useCallback(() => setIsSearchOpen(true), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  const t = getCopy(lang);

  return (
    <PortfolioContext.Provider
      value={{
        theme,
        toggleTheme,
        setTheme,
        lang,
        toggleLang,
        setLang,
        t,
        isSearchOpen,
        openSearch,
        closeSearch,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used within PortfolioProvider');
  }
  return ctx;
}
