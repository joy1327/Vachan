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
  Settings,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { LanguageSelector } from '../common/LanguageSelector';

export const MobileBottomNav = () => {
  const { isEnglish } = useLanguage();
  const { theme, toggleTheme } = useTheme();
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
      label: isEnglish ? 'Home' : 'મુખ્ય',
      icon: Home,
    },
    {
      to: '/read',
      label: isEnglish ? 'Read' : 'બાઇબલ',
      icon: BookOpen,
    },
    {
      to: '/songs',
      label: isEnglish ? 'Bhajans' : 'ભજન',
      icon: Music,
    },
    {
      to: '/daily-verse',
      label: isEnglish ? 'Verse' : 'વચન',
      icon: Sun,
    },
  ];

  const secondaryLinks = [
    { to: '/songs', label: isEnglish ? 'Bhajan Sangrah' : 'ભજન સંગ્રહ (Bhajan Sangrah)', icon: Music },
    { to: '/plans', label: isEnglish ? 'Reading Plans' : 'વાંચન યોજના (Plans)', icon: Calendar },
    { to: '/study', label: isEnglish ? 'Bible Study' : 'અભ્યાસ (Bible Study)', icon: Compass },
    { to: '/prayer', label: isEnglish ? 'Prayer' : 'પ્રાર્થના (Prayer)', icon: Heart },
    { to: '/community', label: isEnglish ? 'Community' : 'સંગત (Community)', icon: Users },
    { to: '/dashboard', label: isEnglish ? 'My Dashboard' : 'મારું ડેશબોર્ડ (Bookmarks & Notes)', icon: User },
    { to: '/search', label: isEnglish ? 'Search Scripture' : 'શાસ્ત્ર શોધો (Search)', icon: Search },
    { to: '/about', label: isEnglish ? 'About Platform' : 'પરિચય (About Us)', icon: Info },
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
            className="bg-white dark:bg-darkBg-card border-t border-slate-200/90 dark:border-darkBg-border rounded-t-3xl max-h-[85dvh] overflow-y-auto p-5 pb-24 pb-safe shadow-2xl space-y-4 animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-darkBg-border">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-forest text-gold flex items-center justify-center font-bold text-sm shadow-sm">
                  વ
                </div>
                <div>
                  <h3 className="font-bold text-forest-deep dark:text-ivory text-base leading-tight">
                    {isEnglish ? 'More Navigation' : 'વધુ સેવાઓ અને સુવિધાઓ'}
                  </h3>
                  <p className="text-[11px] text-vachanText-secondary dark:text-gray-400 font-sans">
                    Vachan — Holy Bible & Devotion
                  </p>
                </div>
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                className="p-1.5 rounded-xl text-vachanText-muted hover:text-forest dark:hover:text-gold hover:bg-slate-100 dark:hover:bg-darkBg transition-colors"
                aria-label="Close Menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Language & Theme Controls Row */}
            <div className="flex items-center justify-between p-3 bg-ivory dark:bg-darkBg rounded-2xl border border-slate-200/70 dark:border-darkBg-border">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-gold" />
                <span className="text-xs font-bold text-forest-deep dark:text-ivory">
                  {isEnglish ? 'Language' : 'ભાષા પસંદગી'}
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
                    className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-forest text-ivory dark:bg-forest-light dark:text-ivory shadow-soft font-bold'
                        : 'text-vachanText-body dark:text-gray-200 hover:bg-slate-100 dark:hover:bg-darkBg/60 border border-slate-100 dark:border-darkBg-border/50'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-gold flex-shrink-0" />
                    <span>{link.label}</span>
                  </NavLink>
                );
              })}
            </div>

            {/* Quick Actions Footer */}
            <div className="pt-2 border-t border-slate-100 dark:border-darkBg-border flex items-center justify-between">
              <button
                onClick={toggleTheme}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-vachanText-body dark:text-gold bg-slate-50 dark:bg-darkBg border border-slate-200/80 dark:border-darkBg-border"
              >
                <Moon className="w-3.5 h-3.5 text-gold" />
                <span>{theme === 'dark' ? 'લાઈટ મોડ (Light)' : 'ડાર્ક મોડ (Dark)'}</span>
              </button>

              <button
                onClick={() => {
                  setDrawerOpen(false);
                  navigate('/search');
                }}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-forest-deep dark:text-ivory bg-slate-50 dark:bg-darkBg border border-slate-200/80 dark:border-darkBg-border"
              >
                <Search className="w-3.5 h-3.5 text-gold" />
                <span>{isEnglish ? 'Search Scripture' : 'શોધો'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Persistent Bottom Bar on Mobile/Tablet */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-darkBg-card/95 backdrop-blur-xl border-t border-slate-200/90 dark:border-darkBg-border shadow-[0_-4px_20px_rgba(0,0,0,0.06)] font-gujarati pb-safe"
        aria-label="Mobile Bottom Navigation"
      >
        <div className="max-w-md mx-auto grid grid-cols-5 h-16 px-1">
          {mainTabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <NavLink
                key={tab.to}
                to={tab.to}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-1 transition-all ${
                    isActive
                      ? 'text-forest dark:text-gold font-bold scale-105'
                      : 'text-vachanText-muted dark:text-gray-400 hover:text-forest-deep dark:hover:text-ivory'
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
                      <Icon className="w-5 h-5 stroke-[2]" />
                    </div>
                    <span className="text-[10px] tracking-tight leading-none">
                      {tab.label}
                    </span>
                  </>
                )}
              </NavLink>
            );
          })}

          {/* More Menu Trigger */}
          <button
            onClick={() => setDrawerOpen(true)}
            className={`flex flex-col items-center justify-center gap-1 transition-all ${
              drawerOpen
                ? 'text-forest dark:text-gold font-bold'
                : 'text-vachanText-muted dark:text-gray-400 hover:text-forest-deep dark:hover:text-ivory'
            }`}
            aria-label="Open More Menu"
          >
            <div
              className={`p-1 rounded-xl transition-colors ${
                drawerOpen ? 'bg-forest/10 dark:bg-gold/15 text-forest dark:text-gold' : ''
              }`}
            >
              <Menu className="w-5 h-5 stroke-[2]" />
            </div>
            <span className="text-[10px] tracking-tight leading-none">
              {isEnglish ? 'More' : 'વધુ'}
            </span>
          </button>
        </div>
      </nav>
    </>
  );
};
