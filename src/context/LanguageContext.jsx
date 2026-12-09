import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE_CODE, getLanguageConfig } from '../data/languagesConfig';
import { TRANSLATIONS } from '../data/translations';

const LanguageContext = createContext();
const LANG_STORAGE_KEY = 'vachan_language_code_v1';

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved && SUPPORTED_LANGUAGES.some((l) => l.code === saved)) {
        return saved;
      }
    } catch {}
    return DEFAULT_LANGUAGE_CODE;
  });

  const currentLangConfig = getLanguageConfig(language);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {}
    document.documentElement.lang = language === 'guj' ? 'gu' : 'en';
  }, [language]);

  const setLanguage = useCallback((code) => {
    if (SUPPORTED_LANGUAGES.some((l) => l.code === code)) {
      setLanguageState(code);
    }
  }, []);

  const t = useCallback(
    (key, fallback = '') => {
      const dict = TRANSLATIONS[language] || TRANSLATIONS[DEFAULT_LANGUAGE_CODE];
      return dict[key] || fallback || key;
    },
    [language]
  );

  return (
    <LanguageContext.Provider
      value={{
        language,
        isGujarati: language === 'guj',
        isEnglish: language === 'eng',
        currentLangConfig,
        supportedLanguages: SUPPORTED_LANGUAGES,
        setLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
