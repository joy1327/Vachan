import gu from '../translations/gu.json';
import en from '../translations/en.json';
import { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE_CODE } from '../data/languagesConfig';

export const LANG_STORAGE_KEY = 'vachan_language_code_v1';

const DICTIONARIES = {
  guj: gu,
  eng: en,
};

export function isValidLanguageCode(code) {
  return SUPPORTED_LANGUAGES.some((l) => l.code === code);
}

export function getStoredLanguage() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return DEFAULT_LANGUAGE_CODE;
  }
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved && isValidLanguageCode(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage read errors
  }
  return DEFAULT_LANGUAGE_CODE;
}

export function getLocale(lang = DEFAULT_LANGUAGE_CODE) {
  return lang === 'eng' ? 'en-IN' : 'gu-IN';
}

function resolveKeyPath(dict, key) {
  if (!dict || !key) return undefined;
  if (Object.prototype.hasOwnProperty.call(dict, key)) {
    return dict[key];
  }
  const parts = key.split('.');
  let current = dict;
  for (const part of parts) {
    if (current && typeof current === 'object' && Object.prototype.hasOwnProperty.call(current, part)) {
      current = current[part];
    } else {
      return undefined;
    }
  }
  return current;
}

function interpolate(value, params = {}) {
  if (typeof value !== 'string' || !params) return value;
  return value.replace(/\{\{(\w+)\}\}/g, (_, token) => {
    return Object.prototype.hasOwnProperty.call(params, token) ? String(params[token]) : '';
  });
}

/**
 * Centralized translation lookup supporting nested keys (e.g. 'nav.home')
 * and parameter interpolation (e.g. { count: 5 }).
 */
export function translate(key, paramsOrFallback = {}, lang = null) {
  const activeLang = isValidLanguageCode(lang) ? lang : getStoredLanguage();
  const dict = DICTIONARIES[activeLang] || DICTIONARIES[DEFAULT_LANGUAGE_CODE];
  const fallbackDict = DICTIONARIES[DEFAULT_LANGUAGE_CODE];

  const isParamsObj = paramsOrFallback && typeof paramsOrFallback === 'object' && !Array.isArray(paramsOrFallback);
  const params = isParamsObj ? paramsOrFallback : {};
  const fallbackStr = typeof paramsOrFallback === 'string' ? paramsOrFallback : '';

  let raw = resolveKeyPath(dict, key);
  if (raw === undefined) {
    raw = resolveKeyPath(fallbackDict, key);
  }
  if (raw === undefined) {
    return fallbackStr || key;
  }
  if (typeof raw === 'string') {
    return interpolate(raw, params);
  }
  return raw;
}

export function formatLocalizedDate(dateInput, lang = DEFAULT_LANGUAGE_CODE, options = {}) {
  if (!dateInput) return '';
  try {
    let dateObj;
    if (typeof dateInput === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateInput.trim())) {
      const [y, m, d] = dateInput.trim().split('-').map(Number);
      dateObj = new Date(y, m - 1, d);
    } else {
      dateObj = new Date(dateInput);
    }
    if (Number.isNaN(dateObj.getTime())) return String(dateInput);
    const locale = getLocale(lang);
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      ...options,
    }).format(dateObj);
  } catch {
    return String(dateInput);
  }
}

export function formatLocalizedNumber(value, lang = DEFAULT_LANGUAGE_CODE) {
  const num = Number(value);
  if (Number.isNaN(num)) return String(value ?? '');
  try {
    return new Intl.NumberFormat(getLocale(lang)).format(num);
  } catch {
    return String(num);
  }
}
