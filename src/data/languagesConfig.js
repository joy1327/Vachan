/**
 * Scalable Language System Configuration for Vachan (વચન)
 * 
 * Easily extensible to add new languages (Hindi, Marathi, etc.) in the future
 * without modifying the core application structure.
 */

export const SUPPORTED_LANGUAGES = [
  {
    code: 'guj',
    name: 'ગુજરાતી',
    englishName: 'Gujarati',
    flag: '🇮🇳',
    dir: 'ltr',
    voiceLang: 'gu-IN',
    voiceMatchKeywords: ['gu', 'guj', 'gujarati'],
    bibleVersion: {
      name: 'ઇન્ડિયન રિવાઇઝ્ડ વર્ઝન (IRV) ગુજરાતી',
      shortName: 'IRV (ગુજરાતી)',
      code: 'GUJ-IRV',
      source: 'Free Bibles India',
      sourceUrl: 'http://www.freebiblesindia.in',
      license: 'Creative Commons Attribution-ShareAlike 4.0 International License (CC BY-SA 4.0)',
      scope: 'સંપૂર્ણ ૬૬ પુસ્તકો, ૧,૧૮૯ અધ્યાયો, ૩૧,૧૦૪ કલમો',
    },
  },
  {
    code: 'eng',
    name: 'English',
    englishName: 'English',
    flag: '🌐',
    dir: 'ltr',
    voiceLang: 'en-US',
    voiceMatchKeywords: ['en', 'eng', 'english', 'us', 'uk', 'in'],
    bibleVersion: {
      name: 'King James Version (KJV)',
      shortName: 'KJV (English)',
      code: 'ENG-KJV',
      source: 'Public Domain Biblical Canon',
      sourceUrl: 'https://en.wikipedia.org/wiki/King_James_Version',
      license: 'Public Domain / Free Open Access',
      scope: 'Complete 66 Books, 1,189 Chapters, 31,104 Verses',
    },
  },
];

export const DEFAULT_LANGUAGE_CODE = 'guj';

export const getLanguageConfig = (code) => {
  return (
    SUPPORTED_LANGUAGES.find((lang) => lang.code === code) ||
    SUPPORTED_LANGUAGES[0]
  );
};
