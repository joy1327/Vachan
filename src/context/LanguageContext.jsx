import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE_CODE, getLanguageConfig } from '../data/languagesConfig';
import {
  LANG_STORAGE_KEY,
  isValidLanguageCode,
  getStoredLanguage,
  getLocale,
  translate,
  formatLocalizedDate,
  formatLocalizedNumber,
} from '../services/i18nService';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(() => getStoredLanguage());

  const currentLangConfig = getLanguageConfig(language);
  const locale = getLocale(language);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage write errors
    }
    document.documentElement.lang = language === 'guj' ? 'gu' : 'en';
    document.title = translate('meta.title', {}, language);
  }, [language]);

  const setLanguage = useCallback((code) => {
    if (isValidLanguageCode(code)) {
      setLanguageState(code);
    }
  }, []);

  const t = useCallback(
    (key, paramsOrFallback) => translate(key, paramsOrFallback, language),
    [language]
  );

  const formatDate = useCallback(
    (dateInput, options) => formatLocalizedDate(dateInput, language, options),
    [language]
  );

  const formatNumber = useCallback(
    (value) => formatLocalizedNumber(value, language),
    [language]
  );

  return (
    <LanguageContext.Provider
      value={{
        language,
        isGujarati: language === 'guj',
        isEnglish: language === 'eng',
        locale,
        currentLangConfig,
        supportedLanguages: SUPPORTED_LANGUAGES,
        setLanguage,
        t,
        formatDate,
        formatNumber,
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
