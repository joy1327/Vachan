import React, { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const LanguageSelector = ({ variant = 'dropdown', className = '' }) => {
  const { language, setLanguage, supportedLanguages, currentLangConfig, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close on outside click or Escape key
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  if (variant === 'segmented') {
    return (
      <div
        role="group"
        aria-label={t('language.select')}
        className={`flex items-center bg-slate-100 dark:bg-darkBg p-1 rounded-xl border border-slate-200 dark:border-darkBg-border shadow-xs ${className}`}
      >
        {supportedLanguages.map((lang) => (
          <button
            type="button"
            key={lang.code}
            onClick={() => setLanguage(lang.code)}
            aria-pressed={language === lang.code}
            className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              language === lang.code
                ? 'bg-forest text-gold-light dark:bg-forest-light dark:text-ivory shadow-soft font-bold'
                : 'text-vachanText-body dark:text-darkBg-muted hover:text-forest dark:hover:text-gold'
            }`}
          >
            <span aria-hidden="true">{lang.flag}</span>
            <span>{lang.name}</span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className="flex items-center gap-2 px-3 py-2 min-h-[40px] rounded-xl text-vachanText-main dark:text-gray-200 bg-white/75 dark:bg-darkBg-card hover:border-gold hover:text-forest dark:hover:text-gold transition-all text-xs font-semibold border border-slate-200/80 dark:border-darkBg-border shadow-card"
        aria-label={t('language.select')}
        title={t('language.select')}
      >
        <Globe className="w-3.5 h-3.5 text-gold flex-shrink-0" aria-hidden="true" />
        <span className="font-sans font-bold">{currentLangConfig.name}</span>
        <ChevronDown className={`w-3.5 h-3.5 transition-transform text-vachanText-muted ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label={t('language.select')}
          className="absolute right-0 mt-2 w-52 rounded-2xl bg-white dark:bg-darkBg-card border border-slate-200 dark:border-darkBg-border shadow-soft-lg p-1.5 z-50 animate-fade-in font-gujarati"
        >
          <div className="text-[10px] uppercase font-sans font-extrabold tracking-wider text-vachanText-muted px-2.5 py-1">
            {t('language.select')}
          </div>
          {supportedLanguages.map((lang) => {
            const isSelected = language === lang.code;
            return (
              <button
                type="button"
                role="option"
                aria-selected={isSelected}
                key={lang.code}
                onClick={() => {
                  setLanguage(lang.code);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-medium transition-all flex items-center justify-between ${
                  isSelected
                    ? 'bg-forest text-ivory dark:bg-forest-light shadow-xs'
                    : 'text-vachanText-main dark:text-gray-200 hover:bg-slate-50 dark:hover:bg-darkBg'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-base" aria-hidden="true">{lang.flag}</span>
                  <div>
                    <div className="font-bold leading-tight">{lang.name}</div>
                    <div className={`text-[10px] font-sans ${isSelected ? 'text-gold-light' : 'text-vachanText-muted'}`}>
                      {lang.code === 'guj' ? t('language.gujarati') : t('language.english')}
                    </div>
                  </div>
                </div>
                {isSelected && <Check className="w-4 h-4 text-gold stroke-[2.5]" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
