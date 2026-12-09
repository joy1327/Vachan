import React, { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const LanguageSelector = ({ variant = 'dropdown', className = '' }) => {
  const { language, setLanguage, supportedLanguages, currentLangConfig } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  if (variant === 'segmented') {
    return (
      <div className={`flex items-center bg-slate-100 dark:bg-darkBg p-1 rounded-xl border border-slate-200 dark:border-darkBg-border shadow-xs ${className}`}>
        {supportedLanguages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => setLanguage(lang.code)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              language === lang.code
                ? 'bg-forest text-gold-light dark:bg-forest-light dark:text-ivory shadow-soft font-bold'
                : 'text-vachanText-body dark:text-gray-400 hover:text-forest dark:hover:text-gold'
            }`}
          >
            <span>{lang.flag}</span>
            <span>{lang.name}</span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-xl text-vachanText-main dark:text-gray-200 bg-white/70 dark:bg-darkBg-card hover:border-gold hover:text-forest dark:hover:text-gold transition-all text-xs font-semibold border border-slate-200/80 dark:border-darkBg-border shadow-card focus-visible:ring-2 focus-visible:ring-gold"
        aria-label="Select Language"
        title="ભાષા પસંદ કરો (Select Language)"
      >
        <Globe className="w-3.5 h-3.5 text-gold flex-shrink-0" />
        <span className="font-sans font-bold">{currentLangConfig.name}</span>
        <ChevronDown className={`w-3.5 h-3.5 transition-transform text-vachanText-muted ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-white dark:bg-darkBg-card border border-slate-200 dark:border-darkBg-border shadow-soft-lg p-1.5 z-50 animate-fade-in font-gujarati">
          <div className="text-[10px] uppercase font-sans font-extrabold tracking-wider text-vachanText-muted px-2.5 py-1">
            ભાષા પસંદ કરો / Select Language
          </div>
          {supportedLanguages.map((lang) => {
            const isSelected = language === lang.code;
            return (
              <button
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
                  <span className="text-base">{lang.flag}</span>
                  <div>
                    <div className="font-bold leading-tight">{lang.name}</div>
                    <div className={`text-[10px] font-sans ${isSelected ? 'text-gold-light' : 'text-vachanText-muted'}`}>
                      {lang.englishName}
                    </div>
                  </div>
                </div>
                {isSelected && <Check className="w-4 h-4 text-gold stroke-[2.5]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
