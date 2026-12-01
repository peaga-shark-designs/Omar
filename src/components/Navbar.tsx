import { useEffect, useState } from 'react';
import { ArrowUpRight, Globe, Menu, Moon, Search, Sparkles, Sun, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MonogramLogo } from './MonogramLogo';
import { HireMagneticButton } from './HireMagneticButton';
import { usePortfolio } from '../hooks/usePortfolioContext';
import { useScrollSpy } from '../hooks/useScrollSpy';

const HOME_SECTIONS = ['inicio', 'projetos', 'sobre', 'competencias', 'experiencia', 'studio', 'contacto'];

export function Navbar() {
  const { theme, toggleTheme, lang, toggleLang, t, openSearch } = usePortfolio();
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const isContactPage = location.pathname === '/contact';

  const activeSection = useScrollSpy(HOME_SECTIONS, isHome);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const scrollToSection = (sectionId: string) => {
    setMobileOpen(false);
    if (!isHome) {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    const el = document.getElementById(sectionId);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const navLinks = [
    { id: 'inicio', label: t.nav.home },
    { id: 'sobre', label: t.nav.about },
    { id: 'projetos', label: t.nav.projects },
    { id: 'competencias', label: t.nav.skills },
    { id: 'experiencia', label: t.nav.experience },
    { id: 'studio', label: t.nav.studio },
  ];

  return (
    <header className="sticky top-0 z-50 pt-3 px-4 sm:px-6 lg:px-8 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-7xl mx-auto rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'glass-nav'
            : 'bg-white/45 dark:bg-white/[0.03] backdrop-blur-xl border border-black/[0.06] dark:border-white/[0.08] shadow-[0_8px_30px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.35)]'
        }`}
      >
        <div className="px-3.5 sm:px-5 h-14 sm:h-15 flex items-center justify-between gap-3 xl:gap-6">
          {/* Zone 1: Compact geometric Brand Lockup */}
          <Link
            to="/"
            data-cursor="navbar-monogram"
            data-cursor-accent="#BCFF60"
            aria-label={t.brand}
            onClick={() => isHome && scrollToSection('inicio')}
            className="inline-flex items-center whitespace-nowrap shrink-0"
          >
            <MonogramLogo mode="navbar" showWordmark enable3D sequential subtleGlow />
          </Link>

          {/* Zone 2: Clean single-line text navigation links */}
          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-[13px] xl:text-sm font-medium text-[var(--text-secondary)]"
          >
            {navLinks.map((item) => {
              const isActive = isHome && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[var(--text-primary)] ${
                    isActive ? 'text-[var(--text-primary)]' : ''
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#BCFF60] via-[#5EEAD4] to-[#60A5FA] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}

            <Link
              to="/contact"
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[var(--text-primary)] ${
                isContactPage ? 'text-[var(--text-primary)]' : ''
              }`}
            >
              <span>{t.nav.contact}</span>
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#BCFF60] via-[#5EEAD4] to-[#60A5FA] transition-transform duration-200 origin-left ${
                  isContactPage ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </Link>
          </nav>

          {/* Zone 3: Compact glass utility & highlighted Contratar OMAR CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={openSearch}
              aria-label={t.nav.searchLabel}
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-black/[0.04] dark:bg-white/[0.05] backdrop-blur-md border border-black/[0.08] dark:border-white/[0.10] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-black/20 dark:hover:border-white/25 transition-all whitespace-nowrap shrink-0"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">{t.nav.searchShort}</span>
              <kbd className="hidden 2xl:inline font-mono-tech text-[10px] opacity-70">Ctrl K</kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t.nav.themeToLight : t.nav.themeToDark}
              className="w-9 h-9 rounded-xl bg-black/[0.04] dark:bg-white/[0.05] backdrop-blur-md border border-black/[0.08] dark:border-white/[0.10] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-black/20 dark:hover:border-white/25 transition-all shrink-0"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={toggleLang}
              aria-label={t.nav.langSwitchLabel}
              className="inline-flex items-center gap-1.5 h-9 px-2.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.05] backdrop-blur-md border border-black/[0.08] dark:border-white/[0.10] text-xs font-mono-tech font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-black/20 dark:hover:border-white/25 transition-all whitespace-nowrap shrink-0"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang.toUpperCase()}</span>
            </button>

            <div className="hidden sm:block shrink-0">
              <HireMagneticButton
                to="/hire"
                ariaLabel={t.nav.hire}
                className="px-3.5 py-2 text-xs"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#BCFF60]" />
                <span>{t.nav.hire}</span>
              </HireMagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
              aria-expanded={mobileOpen}
              className="lg:hidden w-9 h-9 rounded-xl bg-black/[0.04] dark:bg-white/[0.05] border border-black/[0.08] dark:border-white/[0.10] flex items-center justify-center text-[var(--text-primary)] shrink-0"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Glass Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[var(--border-hairline)] px-4 py-3 space-y-1">
            {navLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-[var(--text-primary)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors"
              >
                {item.label}
              </button>
            ))}

            <div className="pt-2 mt-2 border-t border-[var(--border-hairline)] space-y-2">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-[var(--text-primary)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors"
              >
                <span>{t.nav.contact}</span>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)]" />
              </Link>

              <Link
                to="/hire"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl hire-cta-gradient text-[#06080D] text-sm font-bold shadow-[0_8px_24px_rgba(188,255,96,0.2)]"
              >
                <Sparkles className="w-4 h-4" />
                <span>{t.nav.hire}</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
