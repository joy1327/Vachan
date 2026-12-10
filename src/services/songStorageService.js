/**
 * Song Sangrah Storage & IndexedDB Media Service for Vachan (વચન)
 * Uses a lightweight delta overlay (vachan_songs_overrides_v2) for edits,
 * custom songs, and deletions on top of the 441-song /data/songs/bhajansangrah.json,
 * keeping LocalStorage tiny and preventing quota errors.
 * Automatically removes legacy vachan_songs_catalog_v1 cache.
 */

import { SONG_CATEGORIES } from '../data/songsData';

const KEYS = {
  LEGACY_SONGS_V1: 'vachan_songs_catalog_v1',
  LEGACY_OVERRIDES_V2: 'vachan_songs_overrides_v2',
  OVERRIDES: 'vachan_songs_overrides_v3',
  CATEGORIES: 'vachan_song_categories_v1',
  FAVORITES: 'vachan_song_favorites_v1',
  FONT_SIZE: 'vachan_song_font_size_v1',
};

const DB_NAME = 'vachan_song_media_db_v1';
const DB_VERSION = 1;
const MEDIA_STORE = 'media_blobs';

const defaultOverrides = {
  customSongs: [],
  editedMap: {},
  deletedIds: [],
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

// Remove legacy v1/v2 catalog overrides if present
try {
  if (typeof localStorage !== 'undefined') {
    if (localStorage.getItem(KEYS.LEGACY_SONGS_V1)) {
      localStorage.removeItem(KEYS.LEGACY_SONGS_V1);
    }
    if (localStorage.getItem(KEYS.LEGACY_OVERRIDES_V2)) {
      localStorage.removeItem(KEYS.LEGACY_OVERRIDES_V2);
    }
  }
} catch {}

// Open IndexedDB for storing uploaded audio files & thumbnail images
const openMediaDB = () =>
  new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB not supported'));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(MEDIA_STORE)) {
        db.createObjectStore(MEDIA_STORE, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Failed to open IndexedDB'));
  });

export const songStorageService = {
  // Fetch base Bhajan Sangrah JSON catalog from public/data/songs/bhajansangrah.json
  async fetchBaseCatalog() {
    try {
      const res = await fetch('/data/songs/bhajansangrah.json');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      return Array.isArray(data) ? data : [];
    } catch (err) {
      console.error('Failed to load Bhajan Sangrah catalog JSON:', err);
      return [];
    }
  },

  // Merge base catalog + local admin overrides (customSongs, editedMap, deletedIds)
  mergeCatalog(baseSongs, overrides = defaultOverrides) {
    const deletedSet = new Set(overrides.deletedIds || []);
    const editedMap = overrides.editedMap || {};
    const customSongs = overrides.customSongs || [];

    const mergedBase = baseSongs
      .filter((s) => !deletedSet.has(s.id))
      .map((s) => (editedMap[s.id] ? { ...s, ...editedMap[s.id] } : s));

    const processedCustom = customSongs
      .filter((s) => !deletedSet.has(s.id))
      .map((s) => (editedMap[s.id] ? { ...s, ...editedMap[s.id] } : s));

    return [...processedCustom, ...mergedBase];
  },

  getOverrides() {
    const stored = safeGet(KEYS.OVERRIDES, null);
    if (!stored || typeof stored !== 'object') {
      return { ...defaultOverrides };
    }
    return {
      customSongs: Array.isArray(stored.customSongs) ? stored.customSongs : [],
      editedMap: stored.editedMap && typeof stored.editedMap === 'object' ? stored.editedMap : {},
      deletedIds: Array.isArray(stored.deletedIds) ? stored.deletedIds : [],
    };
  },

  saveOverrides(overrides) {
    safeSet(KEYS.OVERRIDES, overrides);
    return overrides;
  },

  resetSongsCatalog() {
    safeSet(KEYS.OVERRIDES, defaultOverrides);
    safeSet(KEYS.CATEGORIES, SONG_CATEGORIES);
    return { overrides: { ...defaultOverrides }, categories: SONG_CATEGORIES };
  },

  // Categories
  getCategories() {
    const stored = safeGet(KEYS.CATEGORIES, null);
    if (stored && Array.isArray(stored) && stored.length > 0) {
      return stored;
    }
    safeSet(KEYS.CATEGORIES, SONG_CATEGORIES);
    return SONG_CATEGORIES;
  },

  saveCategories(categoriesList) {
    safeSet(KEYS.CATEGORIES, categoriesList);
    return categoriesList;
  },

  // Favorites
  getFavoriteIds() {
    return safeGet(KEYS.FAVORITES, []);
  },

  saveFavoriteIds(ids) {
    safeSet(KEYS.FAVORITES, ids);
    return ids;
  },

  // Lyrics font size preference
  getSongFontSize() {
    return safeGet(KEYS.FONT_SIZE, 'base');
  },

  setSongFontSize(size) {
    safeSet(KEYS.FONT_SIZE, size);
  },

  // IndexedDB Media Blob Operations (Uploaded Audio Files & Thumbnails)
  async saveMediaFile(mediaId, file) {
    try {
      const db = await openMediaDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(MEDIA_STORE, 'readwrite');
        const store = tx.objectStore(MEDIA_STORE);
        const record = {
          id: mediaId,
          blob: file,
          name: file.name || mediaId,
          type: file.type || '',
          size: file.size || 0,
          updatedAt: Date.now(),
        };
        const req = store.put(record);
        req.onsuccess = () => resolve(record);
        req.onerror = () => reject(req.error);
      });
    } catch (err) {
      console.error('Error saving media file to IndexedDB:', err);
      throw err;
    }
  },

  async getMediaRecord(mediaId) {
    if (!mediaId) return null;
    try {
      const db = await openMediaDB();
      return new Promise((resolve) => {
        const tx = db.transaction(MEDIA_STORE, 'readonly');
        const store = tx.objectStore(MEDIA_STORE);
        const req = store.get(mediaId);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
    } catch {
      return null;
    }
  },

  async getMediaObjectUrl(mediaId) {
    const record = await this.getMediaRecord(mediaId);
    if (record && record.blob) {
      return {
        url: URL.createObjectURL(record.blob),
        name: record.name,
        type: record.type,
        size: record.size,
      };
    }
    return null;
  },

  async deleteMediaFile(mediaId) {
    if (!mediaId) return;
    try {
      const db = await openMediaDB();
      return new Promise((resolve) => {
        const tx = db.transaction(MEDIA_STORE, 'readwrite');
        const store = tx.objectStore(MEDIA_STORE);
        const req = store.delete(mediaId);
        req.onsuccess = () => resolve(true);
        req.onerror = () => resolve(false);
      });
    } catch {
      return false;
    }
  },
};
