import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Home,
  BookOpen,
  Sun,
  Calendar,
  Menu,
  X,
  Search,
  User,
  Heart,
  Users,
  Compass,
  Info,
  Moon,
  Sparkles,
  Music,
  Download,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { usePWA } from '../../context/PWAContext';
import { LanguageSelector } from '../common/LanguageSelector';

export const MobileBottomNav = () => {
  const { t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { canInstall, isInstalled, promptInstall } = usePWA();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const mainTabs = [
    {
      to: '/',
      label: t('nav.homeShort'),
      icon: Home,
    },
    {
      to: '/read',
      label: t('nav.bible'),
      icon: BookOpen,
    },
    {
      to: '/songs',
      label: t('nav.songsShort'),
      icon: Music,
    },
    {
      to: '/daily-verse',
      label: t('nav.dailyVerseShort'),
      icon: Sun,
    },
  ];

  const secondaryLinks = [
    { to: '/plans', label: t('nav.plans'), icon: Calendar },
    { to: '/study', label: t('nav.study'), icon: Compass },
    { to: '/prayer', label: t('nav.prayer'), icon: Heart },
    { to: '/community', label: t('nav.community'), icon: Users },
    { to: '/dashboard', label: t('nav.dashboardFull'), icon: User },
    { to: '/search', label: t('nav.search'), icon: Search },
    { to: '/about', label: t('nav.about'), icon: Info },
  ];

  return (
    <>
      {/* Mobile Drawer Menu Modal */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-black/60 backdrop-blur-sm animate-fade-in flex flex-col justify-end font-gujarati"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t('nav.moreNavigation')}
            className="bg-white dark:bg-darkBg-card border-t border-slate-200/90 dark:border-darkBg-border rounded-t-3xl max-h-[85dvh] overflow-y-auto p-5 pb-24 pb-safe shadow-2xl space-y-4 animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-darkBg-border">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-forest text-gold flex items-center justify-center font-bold text-sm shadow-sm">
                  {t('meta.brand').charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-forest-deep dark:text-ivory text-base leading-tight">
                    {t('nav.moreNavigation')}
                  </h3>
                  <p className="text-[11px] text-vachanText-secondary dark:text-darkBg-muted font-sans">
                    {t('nav.moreSubtitle')}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-xl text-vachanText-secondary hover:text-forest dark:hover:text-gold hover:bg-slate-100 dark:hover:bg-darkBg transition-colors"
                aria-label={t('nav.closeMenu')}
                title={t('nav.closeMenu')}
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Language & Theme Controls Row */}
            <div className="flex items-center justify-between p-3 bg-ivory dark:bg-darkBg rounded-2xl border border-slate-200/70 dark:border-darkBg-border">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-gold" aria-hidden="true" />
                <span className="text-xs font-bold text-forest-deep dark:text-ivory">
                  {t('language.menuLabel')}
                </span>
              </div>
              <LanguageSelector variant="segmented" />
            </div>

            {/* Secondary Navigation Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {secondaryLinks.map((link) => {
                const Icon = link.icon;
                const isActive = location.pathname === link.to;
                return (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setDrawerOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 min-h-[44px] rounded-2xl text-xs sm:text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-forest text-ivory dark:bg-forest-light dark:text-ivory shadow-soft font-bold'
                        : 'text-vachanText-body dark:text-gray-200 hover:bg-slate-100 dark:hover:bg-darkBg/60 border border-slate-100 dark:border-darkBg-border/50'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-gold flex-shrink-0" aria-hidden="true" />
                    <span>{link.label}</span>
                  </NavLink>
                );
              })}
            </div>

            {/* Quick Actions Footer */}
            <div className="pt-2 border-t border-slate-100 dark:border-darkBg-border space-y-2">
              {canInstall && !isInstalled && (
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    promptInstall();
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-xl text-xs sm:text-sm font-bold text-ivory bg-forest-deep hover:bg-forest border border-gold/40 shadow-xs transition-colors"
                >
                  <Download className="w-4 h-4 text-gold" aria-hidden="true" />
                  <span>{t('pwa.installApp')}</span>
                </button>
              )}
              <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? t('theme.switchToLight') : t('theme.switchToDark')}
                className="flex items-center gap-2 px-3.5 py-2.5 min-h-[44px] rounded-xl text-xs font-semibold text-vachanText-body dark:text-gold bg-slate-50 dark:bg-darkBg border border-slate-200/80 dark:border-darkBg-border"
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-gold" aria-hidden="true" />
                ) : (
                  <Moon className="w-4 h-4 text-forest" aria-hidden="true" />
                )}
                <span>
                  {theme === 'dark' ? t('theme.lightMode') : t('theme.darkMode')}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  navigate('/search');
                }}
                className="flex items-center gap-2 px-3.5 py-2.5 min-h-[44px] rounded-xl text-xs font-semibold text-forest-deep dark:text-ivory bg-slate-50 dark:bg-darkBg border border-slate-200/80 dark:border-darkBg-border"
              >
                <Search className="w-4 h-4 text-gold" aria-hidden="true" />
                <span>{t('common.search')}</span>
              </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Persistent Bottom Bar on Mobile/Tablet */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-darkBg-card/95 backdrop-blur-xl border-t border-slate-200/90 dark:border-darkBg-border shadow-[0_-4px_20px_rgba(0,0,0,0.06)] font-gujarati pb-safe"
        aria-label={t('nav.mobileBottomNavigation')}
      >
        <div className="max-w-md mx-auto grid grid-cols-5 h-16 px-1">
          {mainTabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <NavLink
                key={tab.to}
                to={tab.to}
                end={tab.to === '/'}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-1 transition-all ${
                    isActive
                      ? 'text-forest dark:text-gold font-bold'
                      : 'text-vachanText-secondary dark:text-darkBg-muted hover:text-forest-deep dark:hover:text-ivory'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div
                      className={`p-1 rounded-xl transition-colors ${
                        isActive ? 'bg-forest/10 dark:bg-gold/15 text-forest dark:text-gold' : ''
                      }`}
                    >
                      <Icon className="w-5 h-5 stroke-[2]" aria-hidden="true" />
                    </div>
                    <span className="text-[11px] tracking-tight leading-none">
                      {tab.label}
                    </span>
                  </>
                )}
              </NavLink>
            );
          })}

          {/* More Menu Trigger */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-expanded={drawerOpen}
            className={`flex flex-col items-center justify-center gap-1 transition-all ${
              drawerOpen
                ? 'text-forest dark:text-gold font-bold'
                : 'text-vachanText-secondary dark:text-darkBg-muted hover:text-forest-deep dark:hover:text-ivory'
            }`}
            aria-label={t('nav.openMoreMenu')}
          >
            <div
              className={`p-1 rounded-xl transition-colors ${
                drawerOpen ? 'bg-forest/10 dark:bg-gold/15 text-forest dark:text-gold' : ''
              }`}
            >
              <Menu className="w-5 h-5 stroke-[2]" aria-hidden="true" />
            </div>
            <span className="text-[11px] tracking-tight leading-none">
              {t('nav.more')}
            </span>
          </button>
        </div>
      </nav>
    </>
  );
};
