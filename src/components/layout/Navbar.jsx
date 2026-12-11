import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BookOpen, Search, Moon, Sun, Menu, X, User, Download } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { usePWA } from '../../context/PWAContext';
import { LanguageSelector } from '../common/LanguageSelector';

export const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const { canInstall, isInstalled, promptInstall } = usePWA();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/read', label: t('nav.bible') },
    { to: '/songs', label: t('nav.songs') },
    { to: '/daily-verse', label: t('nav.dailyVerse') },
    { to: '/study', label: t('nav.study') },
    { to: '/plans', label: t('nav.plans') },
    { to: '/prayer', label: t('nav.prayer') },
    { to: '/community', label: t('nav.community') },
    { to: '/about', label: t('nav.about') },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/90 dark:bg-darkBg/95 backdrop-blur-md border-b border-stone-200/80 dark:border-darkBg-border transition-colors">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 h-16">
          {/* Logo & Brand Identity */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group rounded-xl p-1 flex-shrink-0"
            aria-label={t('nav.homeAria')}
          >
            <div className="w-9 h-9 rounded-xl bg-forest-deep text-gold flex items-center justify-center shadow-sm group-hover:scale-105 transition-all duration-300 border border-gold/30">
              <BookOpen className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 leading-none">
                <span className="font-gujarati text-xl font-bold tracking-tight text-forest-deep dark:text-ivory group-hover:text-forest transition-colors">
                  {t('meta.brand')}
                </span>
              </div>
              <span className="text-[11px] font-sans text-vachanText-secondary dark:text-darkBg-muted mt-0.5 hidden xl:inline">
                {t('meta.brandSubtitle')}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links (Editorial Minimalist) */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label={t('nav.mainNavigation')}>
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-2 xl:px-3 py-2 rounded-lg text-[11.5px] xl:text-xs font-semibold whitespace-nowrap transition-all font-gujarati ${
                    isActive
                      ? 'bg-forest text-ivory dark:bg-forest-light dark:text-ivory shadow-xs font-bold ring-1 ring-gold/40'
                      : 'text-vachanText-body dark:text-darkBg-muted hover:text-forest-deep dark:hover:text-gold hover:bg-stone-100 dark:hover:bg-darkBg-card'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Action Tools */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            {/* Language Selector Dropdown */}
            <LanguageSelector variant="dropdown" className="hidden sm:block" />

            {/* Install App Button (only when installable & not yet installed) */}
            {canInstall && !isInstalled && (
              <button
                type="button"
                onClick={promptInstall}
                className="w-10 h-10 rounded-xl text-forest-deep dark:text-gold bg-gold/20 dark:bg-gold/15 border border-gold/50 hover:bg-gold/30 transition-all shadow-xs flex items-center justify-center"
                title={t('pwa.installTooltip')}
                aria-label={t('pwa.installApp')}
              >
                <Download className="w-4 h-4" aria-hidden="true" />
              </button>
            )}

            {/* Search Button */}
            <button
              type="button"
              onClick={() => navigate('/search')}
              className="w-10 h-10 rounded-xl text-vachanText-body dark:text-gray-200 bg-stone-50 dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border hover:border-gold hover:text-forest dark:hover:text-gold transition-all shadow-xs flex items-center justify-center"
              title={t('nav.search')}
              aria-label={t('nav.search')}
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>

            {/* Dashboard / Bookmarks Button */}
            <Link
              to="/dashboard"
              className="w-10 h-10 rounded-xl text-vachanText-body dark:text-gray-200 bg-stone-50 dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border hover:border-gold hover:text-forest dark:hover:text-gold transition-all shadow-xs flex items-center justify-center"
              title={t('nav.dashboardFull')}
              aria-label={t('nav.dashboard')}
            >
              <User className="w-4 h-4" aria-hidden="true" />
            </Link>

            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className="w-10 h-10 rounded-xl text-vachanText-body dark:text-gold bg-stone-50 dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border hover:border-gold transition-all shadow-xs flex items-center justify-center"
              title={theme === 'dark' ? t('theme.lightMode') : t('theme.darkMode')}
              aria-label={theme === 'dark' ? t('theme.switchToLight') : t('theme.switchToDark')}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-gold" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-forest" aria-hidden="true" />
              )}
            </button>

            {/* Mobile Menu Button (opens mobile drawer) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden w-10 h-10 rounded-xl text-vachanText-main dark:text-gray-200 bg-stone-50 dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border hover:border-gold transition-all shadow-xs flex items-center justify-center"
              aria-label={mobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
              title={mobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            >
              {mobileMenuOpen ? <X className="w-4 h-4 text-forest dark:text-gold" aria-hidden="true" /> : <Menu className="w-4 h-4" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Dropdown + Backdrop */}
      {mobileMenuOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 top-16 bg-black/45 backdrop-blur-[2px] z-40"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div
            id="mobile-nav-drawer"
            className="lg:hidden relative z-50 border-t border-stone-200/80 dark:border-darkBg-border bg-white dark:bg-darkBg-surface px-4 pt-3 pb-24 max-h-[calc(100dvh-4rem)] overflow-y-auto space-y-2.5 shadow-2xl animate-fade-in font-gujarati"
          >
            {/* Mobile Language Selector Row */}
            <div className="flex items-center justify-between p-3 mb-2 bg-ivory dark:bg-darkBg rounded-2xl border border-stone-200/70 dark:border-darkBg-border shadow-xs">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gold" aria-hidden="true" />
                <span className="text-xs font-bold text-forest-deep dark:text-ivory">
                  {t('language.select')}
                </span>
              </div>
              <LanguageSelector variant="segmented" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-4 py-3 min-h-[44px] rounded-xl text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-forest text-ivory dark:bg-forest-light dark:text-ivory shadow-xs font-bold'
                        : 'text-vachanText-body dark:text-gray-200 hover:bg-stone-100 dark:hover:bg-darkBg-card'
                    }`
                  }
                >
                  <span>{link.label}</span>
                  <span className="text-xs opacity-70" aria-hidden="true">→</span>
                </NavLink>
              ))}
            </div>

            <div className="pt-2 border-t border-stone-200/70 dark:border-darkBg-border mt-2 space-y-2">
              {canInstall && !isInstalled && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    promptInstall();
                  }}
                  className="w-full flex items-center justify-between px-4 py-3 min-h-[44px] rounded-xl text-xs sm:text-sm font-bold text-ivory bg-forest-deep hover:bg-forest border border-gold/40 transition-colors shadow-xs"
                >
                  <div className="flex items-center gap-2">
                    <Download className="w-4 h-4 text-gold" aria-hidden="true" />
                    <span>{t('pwa.installApp')}</span>
                  </div>
                  <span className="text-xs text-gold" aria-hidden="true">→</span>
                </button>
              )}
              <Link
                to="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-4 py-3 min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold text-forest dark:text-gold bg-stone-50 dark:bg-darkBg border border-stone-200/70 dark:border-darkBg-border hover:border-gold transition-colors shadow-xs"
              >
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-gold" aria-hidden="true" />
                  <span>{t('nav.dashboardFull')}</span>
                </div>
                <span className="text-xs opacity-70" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </>
      )}
    </header>
  );
};
