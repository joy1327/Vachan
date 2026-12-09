/**
 * Scalable Multi-Language Bible Service for Vachan (વચન)
 * 
 * Supports complete Gujarati (IRV) and complete English (KJV) Bible texts.
 * Architecture supports adding more languages seamlessly in the future.
 */

import { BIBLE_BOOKS, SAMPLE_VERSES, DAILY_VERSES, POPULAR_PASSAGES } from '../data/sampleBibleData';
import { getLanguageConfig } from '../data/languagesConfig';

// In-memory cache by language: { guj: { GEN: {...} }, eng: { GEN: {...} } }
const bookCache = {
  guj: {},
  eng: {},
};

export const bibleService = {
  /**
   * Get list of books, optionally filtered by testament ('OT', 'NT', or 'ALL')
   */
  getBooks(testament = 'ALL', lang = 'guj') {
    let list = BIBLE_BOOKS;
    if (testament && testament !== 'ALL') {
      list = list.filter((b) => b.testament === testament);
    }
    return list;
  },

  /**
   * Find book by its ID or name
   */
  getBookById(bookId) {
    if (!bookId) return null;
    const clean = bookId.toUpperCase().trim();
    return (
      BIBLE_BOOKS.find(
        (b) =>
          b.id === clean ||
          b.name === bookId ||
          b.englishName.toLowerCase() === bookId.toLowerCase()
      ) || null
    );
  },

  /**
   * Get chapter list array for a book [1, 2, ..., N]
   */
  getChapters(bookId) {
    const book = this.getBookById(bookId);
    if (!book) return [];
    return Array.from({ length: book.chapters }, (_, i) => i + 1);
  },

  /**
   * Load entire book JSON from /data/bible/${lang}/${bookId}.json
   */
  async loadBook(bookId, lang = 'guj') {
    const book = this.getBookById(bookId);
    if (!book) return null;

    if (!bookCache[lang]) {
      bookCache[lang] = {};
    }

    if (bookCache[lang][book.id]) {
      return bookCache[lang][book.id];
    }

    try {
      // Primary language path: /data/bible/${lang}/${bookId}.json
      const res = await fetch(`/data/bible/${lang}/${book.id}.json`);
      if (res.ok) {
        const data = await res.json();
        bookCache[lang][book.id] = data;
        return data;
      }
    } catch (e) {
      console.warn(`Failed to fetch /data/bible/${lang}/${book.id}.json:`, e);
    }

    // Fallback path: /data/bible/${bookId}.json (for default Gujarati)
    if (lang === 'guj') {
      try {
        const res = await fetch(`/data/bible/${book.id}.json`);
        if (res.ok) {
          const data = await res.json();
          bookCache[lang][book.id] = data;
          return data;
        }
      } catch {}
    }

    return null;
  },

  /**
   * Get verses for a specific book, chapter, and language.
   * Completely authentic Scripture text in Gujarati or English.
   */
  async getVerses(bookId, chapter, lang = 'guj') {
    const book = this.getBookById(bookId);
    if (!book) {
      return {
        book: null,
        chapter,
        verses: [],
        error: lang === 'eng' ? 'Book not found' : 'પુસ્તક મળ્યું નથી',
      };
    }

    const chapNum = parseInt(chapter, 10) || 1;
    const bookData = await this.loadBook(book.id, lang);
    const langConfig = getLanguageConfig(lang);

    if (bookData && bookData[chapNum]) {
      const verses = bookData[chapNum];
      return {
        book,
        chapter: chapNum,
        verses,
        totalVerses: verses.length,
        translation: langConfig.bibleVersion.name,
        license: langConfig.bibleVersion.license,
        isVerified: true,
      };
    }

    // Secondary fallback for Gujarati sample database
    if (lang === 'guj') {
      const key = `${book.id}_${chapNum}`;
      const sample = SAMPLE_VERSES[key];
      if (sample && sample.length > 0) {
        return {
          book,
          chapter: chapNum,
          verses: sample,
          totalVerses: sample.length,
          translation: langConfig.bibleVersion.name,
          license: langConfig.bibleVersion.license,
          isVerified: true,
        };
      }
    }

    return {
      book,
      chapter: chapNum,
      verses: [],
      error:
        lang === 'eng'
          ? `Verses for ${book.englishName} chapter ${chapNum} could not be loaded.`
          : `${book.name} અધ્યાય ${chapNum} માટે કલમો ઉપલબ્ધ થઈ શકી નથી.`,
      isVerified: false,
    };
  },

  /**
   * Search verses in current language
   */
  async searchVerses(query, filter = { testament: 'ALL', bookId: null }, lang = 'guj') {
    if (!query || query.trim().length === 0) {
      return { results: [], total: 0 };
    }

    const q = query.trim().toLowerCase();
    const isEng = lang === 'eng';

    // 1. Reference format search: "John 3:16" or "યોહાન 3:16" or "Psalm 23"
    const refMatch = q.match(/^([a-zA-Z\u0A80-\u0AFF\s]+)\s+(\d+)(?::(\d+))?$/);
    if (refMatch) {
      const bookQuery = refMatch[1].trim();
      const chapNum = parseInt(refMatch[2], 10);
      const verseNum = refMatch[3] ? parseInt(refMatch[3], 10) : null;

      const matchedBook = BIBLE_BOOKS.find(
        (b) =>
          b.name.toLowerCase().includes(bookQuery) ||
          b.englishName.toLowerCase().includes(bookQuery)
      );

      if (matchedBook) {
        const bookData = await this.loadBook(matchedBook.id, lang);
        const verses = bookData?.[chapNum] || (lang === 'guj' ? SAMPLE_VERSES[`${matchedBook.id}_${chapNum}`] : []) || [];
        const filtered = verseNum ? verses.filter((v) => v.verse === verseNum) : verses;

        if (filtered.length > 0) {
          return {
            results: filtered.map((v) => ({
              bookId: matchedBook.id,
              bookName: isEng ? matchedBook.englishName : matchedBook.name,
              englishName: matchedBook.englishName,
              chapter: chapNum,
              verse: v.verse,
              text: v.text,
              reference: isEng
                ? `${matchedBook.englishName} ${chapNum}:${v.verse}`
                : `${matchedBook.name} ${chapNum}:${v.verse}`,
            })),
            total: filtered.length,
            isReferenceSearch: true,
          };
        }
      }
    }

    // 2. Keyword Search across major books
    const targetBookIds = filter.bookId
      ? [filter.bookId]
      : ['JHN', 'MAT', 'PSA', 'PRO', 'ROM', '1CO', 'GEN', 'PHP', 'MRK', 'LUK', 'ACT', 'EPH', 'HEB', 'REV'];

    const results = [];

    for (const bId of targetBookIds) {
      const book = BIBLE_BOOKS.find((b) => b.id === bId);
      if (!book) continue;

      if (filter.testament && filter.testament !== 'ALL' && book.testament !== filter.testament) {
        continue;
      }

      const bookData = await this.loadBook(book.id, lang);
      if (!bookData) continue;

      for (const [chapStr, verses] of Object.entries(bookData)) {
        for (const v of verses) {
          if (
            v.text.toLowerCase().includes(q) ||
            book.name.toLowerCase().includes(q) ||
            book.englishName.toLowerCase().includes(q)
          ) {
            results.push({
              bookId: book.id,
              bookName: isEng ? book.englishName : book.name,
              englishName: book.englishName,
              chapter: parseInt(chapStr, 10),
              verse: v.verse,
              text: v.text,
              reference: isEng
                ? `${book.englishName} ${chapStr}:${v.verse}`
                : `${book.name} ${chapStr}:${v.verse}`,
            });
            if (results.length >= 60) break;
          }
        }
        if (results.length >= 60) break;
      }
      if (results.length >= 60) break;
    }

    return { results, total: results.length, isReferenceSearch: false };
  },

  /**
   * Get Verse of the Day (supports English and Gujarati)
   */
  getDailyVerse(date, lang = 'guj') {
    if (!DAILY_VERSES || DAILY_VERSES.length === 0) return null;
    const today = date ? new Date(date) : new Date();
    const dayOfYear = Math.floor(
      (today - new Date(today.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24
    );
    const index = dayOfYear % DAILY_VERSES.length;
    const entry = DAILY_VERSES[index] || DAILY_VERSES[0];

    if (lang === 'eng') {
      const engBook = BIBLE_BOOKS.find((b) => b.id === entry.bookId);
      const engTexts = {
        'JHN_3_16': 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.',
        'PSA_23_1': 'The LORD is my shepherd; I shall not want.',
        'PSA_119_105': 'Thy word is a lamp unto my feet, and a light unto my path.',
        'PHP_4_13': 'I can do all things through Christ which strengtheneth me.',
      };
      const key = `${entry.bookId}_${entry.chapter}_${entry.verse}`;
      return {
        ...entry,
        bookName: engBook?.englishName || entry.bookName,
        reference: `${engBook?.englishName || entry.bookName} ${entry.chapter}:${entry.verse}`,
        text: engTexts[key] || entry.text,
        devotional: 'God’s love is unconditional and eternal. Trust in His Word today and let His presence fill your heart with peace.',
        lesson: 'Rely on the Lord in all circumstances and do not lean on your own understanding.',
        prayer: 'Heavenly Father, thank You for Your love and truth. Guide my steps today. Amen.',
      };
    }

    return entry;
  },

  getAllDailyVerses(lang = 'guj') {
    return DAILY_VERSES.map((d) => this.getDailyVerse(d.date, lang));
  },

  getPopularPassages() {
    return POPULAR_PASSAGES;
  },
};
