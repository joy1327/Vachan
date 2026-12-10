import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BookOpen, Search, Moon, Sun, Menu, X, User, Sparkles } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { LanguageSelector } from '../common/LanguageSelector';

export const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const { isEnglish } = useLanguage();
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
    { to: '/', label: isEnglish ? 'Home' : 'મુખ્ય પૃષ્ઠ' },
    { to: '/read', label: isEnglish ? 'Bible' : 'બાઇબલ' },
    { to: '/songs', label: isEnglish ? 'Bhajan Sangrah' : 'ભજન સંગ્રહ' },
    { to: '/daily-verse', label: isEnglish ? 'Daily Verse' : 'આજનું વચન' },
    { to: '/study', label: isEnglish ? 'Study' : 'અભ્યાસ' },
    { to: '/plans', label: isEnglish ? 'Plans' : 'યોજના' },
    { to: '/prayer', label: isEnglish ? 'Prayer' : 'પ્રાર્થના' },
    { to: '/community', label: isEnglish ? 'Community' : 'સંગત' },
    { to: '/about', label: isEnglish ? 'About' : 'પરિચય' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/85 dark:bg-darkBg/90 backdrop-blur-md border-b border-stone-200/70 dark:border-darkBg-border transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand Identity */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-xl p-1"
            aria-label="Vachan Home"
          >
            <div className="w-9 h-9 rounded-xl bg-forest-deep text-gold flex items-center justify-center shadow-sm group-hover:scale-105 transition-all duration-300 border border-gold/30">
              <BookOpen className="w-4 h-4 stroke-[2.2]" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 leading-none">
                <span className="font-gujarati text-xl font-bold tracking-tight text-forest-deep dark:text-ivory group-hover:text-forest transition-colors">
                  વચન
                </span>
                <span className="text-[9px] uppercase font-sans font-extrabold tracking-wider px-1.5 py-0.5 rounded bg-gold/15 text-gold-dark dark:text-gold border border-gold/30">
                  VACHAN
                </span>
              </div>
              <span className="text-[10px] font-sans text-vachanText-muted dark:text-gray-400 mt-0.5 hidden xs:inline">
                {isEnglish ? 'Gujarati & English Bible' : 'પવિત્ર બાઇબલ અને આત્મિક વિકાસ'}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links (Editorial Minimalist) */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-lg text-xs font-semibold transition-all font-gujarati ${
                    isActive
                      ? 'bg-forest text-ivory dark:bg-forest-light dark:text-ivory shadow-xs font-bold'
                      : 'text-vachanText-body dark:text-gray-300 hover:text-forest-deep dark:hover:text-gold hover:bg-stone-100 dark:hover:bg-darkBg-card'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Action Tools */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Language Selector Dropdown */}
            <LanguageSelector variant="dropdown" className="hidden sm:block" />

            {/* Search Button */}
            <button
              onClick={() => navigate('/search')}
              className="w-9 h-9 rounded-xl text-vachanText-body dark:text-gray-200 bg-stone-50 dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border hover:border-gold hover:text-forest dark:hover:text-gold transition-all shadow-xs flex items-center justify-center focus-visible:ring-2 focus-visible:ring-gold"
              title={isEnglish ? 'Search Scripture' : 'શાસ્ત્ર શોધો (Search)'}
              aria-label="Search Bible"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Dashboard / Bookmarks Button */}
            <Link
              to="/dashboard"
              className="w-9 h-9 rounded-xl text-vachanText-body dark:text-gray-200 bg-stone-50 dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border hover:border-gold hover:text-forest dark:hover:text-gold transition-all shadow-xs flex items-center justify-center focus-visible:ring-2 focus-visible:ring-gold"
              title={isEnglish ? 'My Dashboard & Bookmarks' : 'મારું ડેશબોર્ડ (બુકમાર્ક્સ)'}
              aria-label="My Dashboard"
            >
              <User className="w-4 h-4" />
            </Link>

            {/* Dark / Light Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-xl text-vachanText-body dark:text-gold bg-stone-50 dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border hover:border-gold transition-all shadow-xs flex items-center justify-center focus-visible:ring-2 focus-visible:ring-gold"
              title={theme === 'dark' ? (isEnglish ? 'Light Mode' : 'પ્રકાશ મોડ') : (isEnglish ? 'Dark Mode' : 'અંધકાર મોડ')}
              aria-label="Toggle Reading Theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-gold" />
              ) : (
                <Moon className="w-4 h-4 text-forest" />
              )}
            </button>

            {/* Mobile Menu Button (opens mobile drawer) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-9 h-9 rounded-xl text-vachanText-main dark:text-gray-200 bg-stone-50 dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border hover:border-gold transition-all shadow-xs flex items-center justify-center focus-visible:ring-2 focus-visible:ring-gold"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4 text-forest dark:text-gold" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200/80 dark:border-darkBg-border bg-white/98 dark:bg-darkBg-surface/98 backdrop-blur-xl px-4 pt-3 pb-24 max-h-[calc(100dvh-4rem)] overflow-y-auto space-y-2.5 shadow-2xl animate-fade-in font-gujarati">
          {/* Mobile Language Selector Row */}
          <div className="flex items-center justify-between p-3 mb-2 bg-ivory dark:bg-darkBg rounded-2xl border border-stone-200/70 dark:border-darkBg-border shadow-xs">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gold" />
              <span className="text-xs font-bold text-forest-deep dark:text-ivory">
                {isEnglish ? 'Select Language' : 'ભાષા પસંદ કરો'}
              </span>
            </div>
            <LanguageSelector variant="segmented" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-forest text-ivory dark:bg-forest-light dark:text-ivory shadow-xs font-bold'
                      : 'text-vachanText-body dark:text-gray-200 hover:bg-stone-100 dark:hover:bg-darkBg-card'
                  }`
                }
              >
                <span>{link.label}</span>
                <span className="text-xs text-vachanText-muted">→</span>
              </NavLink>
            ))}
          </div>

          <div className="pt-2 border-t border-stone-200/70 dark:border-darkBg-border mt-2">
            <Link
              to="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-semibold text-forest dark:text-gold bg-stone-50 dark:bg-darkBg border border-stone-200/70 dark:border-darkBg-border hover:border-gold transition-colors shadow-xs"
            >
              <div className="flex items-center gap-2">
                <User className="w-3.5 h-3.5 text-gold" />
                <span>{isEnglish ? 'My Dashboard & Bookmarks' : 'મારું ડેશબોર્ડ (બુકમાર્ક્સ અને નોંધો)'}</span>
              </div>
              <span className="text-xs text-vachanText-muted">→</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
