/**
 * Storage Service for Vachan (વચન)
 * Handles client-side LocalStorage persistence with defensive fallback,
 * JSON validation, and error tolerance.
 */

import { translate, getStoredLanguage } from './i18nService';

const STORAGE_KEYS = {
  SETTINGS: 'vachan_settings_v1',
  LAST_READ: 'vachan_last_read_v1',
  BOOKMARKS: 'vachan_bookmarks_v1',
  NOTES: 'vachan_notes_v1',
  HIGHLIGHTS: 'vachan_highlights_v1',
  PLAN_PROGRESS: 'vachan_plan_progress_v1',
  PRAYER_JOURNAL: 'vachan_prayer_journal_v1',
  COMMUNITY_PRAYERS: 'vachan_community_prayers_v1',
};

const defaultSettings = {
  theme: 'light',
  fontSize: 'base', // sm, base, lg, xl
  lineSpacing: 'normal',
};

const safeGet = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.warn(`Error reading ${key} from localStorage:`, err);
    return fallback;
  }
};

const safeSet = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.warn(`Error writing ${key} to localStorage:`, err);
    return false;
  }
};

export const storageService = {
  // Settings
  getSettings() {
    return safeGet(STORAGE_KEYS.SETTINGS, defaultSettings);
  },
  saveSettings(settings) {
    return safeSet(STORAGE_KEYS.SETTINGS, { ...defaultSettings, ...settings });
  },

  // Last read position
  getLastRead() {
    const lang = getStoredLanguage();
    return safeGet(STORAGE_KEYS.LAST_READ, {
      bookId: 'JHN',
      bookName: lang === 'eng' ? 'John' : 'યોહાનની સુવાર્તા',
      chapter: 1,
      timestamp: Date.now(),
    });
  },
  setLastRead(readingPosition) {
    return safeSet(STORAGE_KEYS.LAST_READ, {
      ...readingPosition,
      timestamp: Date.now(),
    });
  },

  // Bookmarks
  getBookmarks() {
    return safeGet(STORAGE_KEYS.BOOKMARKS, []);
  },
  addBookmark(verseObj) {
    const bookmarks = this.getBookmarks();
    const id = `${verseObj.bookId}_${verseObj.chapter}_${verseObj.verse}`;
    if (!bookmarks.some((b) => b.id === id)) {
      const updated = [
        {
          id,
          bookId: verseObj.bookId,
          bookName: verseObj.bookName,
          chapter: verseObj.chapter,
          verse: verseObj.verse,
          text: verseObj.text,
          createdAt: new Date().toISOString(),
        },
        ...bookmarks,
      ];
      safeSet(STORAGE_KEYS.BOOKMARKS, updated);
      return { success: true, updated };
    }
    return { success: false, message: translate('toasts.bookmarked'), updated: bookmarks };
  },
  removeBookmark(bookmarkId) {
    const bookmarks = this.getBookmarks().filter((b) => b.id !== bookmarkId);
    safeSet(STORAGE_KEYS.BOOKMARKS, bookmarks);
    return bookmarks;
  },
  isBookmarked(bookId, chapter, verse) {
    const id = `${bookId}_${chapter}_${verse}`;
    return this.getBookmarks().some((b) => b.id === id);
  },

  // Notes
  getNotes() {
    return safeGet(STORAGE_KEYS.NOTES, []);
  },
  saveNote(noteObj) {
    const notes = this.getNotes();
    const id = noteObj.id || `${noteObj.bookId}_${noteObj.chapter}_${noteObj.verse}`;
    const existingIndex = notes.findIndex((n) => n.id === id);

    let updated;
    if (existingIndex >= 0) {
      updated = [...notes];
      updated[existingIndex] = {
        ...updated[existingIndex],
        ...noteObj,
        updatedAt: new Date().toISOString(),
      };
    } else {
      updated = [
        {
          id,
          ...noteObj,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        ...notes,
      ];
    }
    safeSet(STORAGE_KEYS.NOTES, updated);
    return updated;
  },
  deleteNote(noteId) {
    const notes = this.getNotes().filter((n) => n.id !== noteId);
    safeSet(STORAGE_KEYS.NOTES, notes);
    return notes;
  },
  getNoteForVerse(bookId, chapter, verse) {
    const id = `${bookId}_${chapter}_${verse}`;
    return this.getNotes().find((n) => n.id === id) || null;
  },

  // Highlights
  getHighlights() {
    return safeGet(STORAGE_KEYS.HIGHLIGHTS, {});
  },
  setHighlight(bookId, chapter, verse, color) {
    const highlights = this.getHighlights();
    const key = `${bookId}_${chapter}_${verse}`;
    if (!color) {
      delete highlights[key];
    } else {
      highlights[key] = {
        color,
        bookId,
        chapter,
        verse,
        updatedAt: new Date().toISOString(),
      };
    }
    safeSet(STORAGE_KEYS.HIGHLIGHTS, highlights);
    return highlights;
  },

  // Reading Plans
  getPlanProgress() {
    return safeGet(STORAGE_KEYS.PLAN_PROGRESS, {});
  },
  togglePlanDay(planId, dayNumber) {
    const progress = this.getPlanProgress();
    const currentDays = progress[planId] || [];
    let updatedDays;
    if (currentDays.includes(dayNumber)) {
      updatedDays = currentDays.filter((d) => d !== dayNumber);
    } else {
      updatedDays = [...currentDays, dayNumber];
    }
    progress[planId] = updatedDays;
    safeSet(STORAGE_KEYS.PLAN_PROGRESS, progress);
    return progress;
  },
  resetPlanProgress(planId) {
    const progress = this.getPlanProgress();
    delete progress[planId];
    safeSet(STORAGE_KEYS.PLAN_PROGRESS, progress);
    return progress;
  },

  // Prayer Journal
  getPrayerJournal() {
    return safeGet(STORAGE_KEYS.PRAYER_JOURNAL, []);
  },
  savePrayer(prayerItem) {
    const prayers = this.getPrayerJournal();
    let updated;
    if (prayerItem.id) {
      updated = prayers.map((p) =>
        p.id === prayerItem.id
          ? { ...p, ...prayerItem, updatedAt: new Date().toISOString() }
          : p
      );
    } else {
      const newPrayer = {
        id: `prayer_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
        ...prayerItem,
        isAnswered: false,
        createdAt: new Date().toISOString(),
      };
      updated = [newPrayer, ...prayers];
    }
    safeSet(STORAGE_KEYS.PRAYER_JOURNAL, updated);
    return updated;
  },
  deletePrayer(prayerId) {
    const prayers = this.getPrayerJournal().filter((p) => p.id !== prayerId);
    safeSet(STORAGE_KEYS.PRAYER_JOURNAL, prayers);
    return prayers;
  },
  togglePrayerAnswered(prayerId) {
    const prayers = this.getPrayerJournal();
    const updated = prayers.map((p) => {
      if (p.id === prayerId) {
        const isAnswered = !p.isAnswered;
        return {
          ...p,
          isAnswered,
          answeredAt: isAnswered ? new Date().toISOString() : null,
        };
      }
      return p;
    });
    safeSet(STORAGE_KEYS.PRAYER_JOURNAL, updated);
    return updated;
  },

  // Community Prayers (Local demo queue)
  getCommunityPrayers() {
    return safeGet(STORAGE_KEYS.COMMUNITY_PRAYERS, []);
  },
  addCommunityPrayer(request) {
    const existing = this.getCommunityPrayers();
    const newReq = {
      id: `comm_${Date.now()}`,
      ...request,
      supportCount: 1,
      createdAt: new Date().toISOString(),
      isDemoLocal: true,
    };
    const updated = [newReq, ...existing];
    safeSet(STORAGE_KEYS.COMMUNITY_PRAYERS, updated);
    return updated;
  },

  // Wipe All Data
  clearAllUserData() {
    Object.values(STORAGE_KEYS).forEach((key) => {
      try {
        localStorage.removeItem(key);
      } catch (e) {
        // ignore
      }
    });
    return true;
  },
};
