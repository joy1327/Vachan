import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { songStorageService } from '../services/songStorageService';
import { useToast } from './ToastContext';
import { useLanguage } from './LanguageContext';

const SongContext = createContext();

export const SongProvider = ({ children }) => {
  const { addToast } = useToast();
  const { t } = useLanguage();

  const [baseSongs, setBaseSongs] = useState([]);
  const [overrides, setOverrides] = useState(() => songStorageService.getOverrides());
  const [songs, setSongs] = useState([]);
  const [isLoadingSongs, setIsLoadingSongs] = useState(true);

  const [categories, setCategories] = useState(() => songStorageService.getCategories());
  const [favoriteIds, setFavoriteIds] = useState(() => songStorageService.getFavoriteIds());
  const favoriteIdsRef = useRef(favoriteIds);
  const [songFontSize, setSongFontSizeState] = useState(() => songStorageService.getSongFontSize());

  useEffect(() => {
    favoriteIdsRef.current = favoriteIds;
  }, [favoriteIds]);

  // Object URL cache for IndexedDB media blobs: { mediaId: objectUrl }
  const [mediaUrls, setMediaUrls] = useState({});
  const mediaUrlsRef = useRef({});

  useEffect(() => {
    mediaUrlsRef.current = mediaUrls;
  }, [mediaUrls]);

  // Load 441-song Bhajan Sangrah JSON catalog on mount
  useEffect(() => {
    let active = true;
    setIsLoadingSongs(true);
    songStorageService.fetchBaseCatalog().then((data) => {
      if (!active) return;
      setBaseSongs(data);
      setSongs(songStorageService.mergeCatalog(data, overrides));
      setIsLoadingSongs(false);
    });
    return () => {
      active = false;
    };
  }, []);

  // Re-merge whenever baseSongs or overrides change
  useEffect(() => {
    if (baseSongs.length > 0 || overrides.customSongs.length > 0) {
      setSongs(songStorageService.mergeCatalog(baseSongs, overrides));
    }
  }, [baseSongs, overrides]);

  // Hydrate thumbnail Object URLs from IndexedDB when needed
  useEffect(() => {
    let active = true;
    const loadMissingThumbnails = async () => {
      const neededIds = songs
        .map((s) => s.thumbnailMediaId)
        .filter((id) => id && !mediaUrlsRef.current[id]);

      if (neededIds.length === 0) return;

      const updates = {};
      for (const id of neededIds) {
        const res = await songStorageService.getMediaObjectUrl(id);
        if (res?.url) updates[id] = res.url;
      }

      if (active && Object.keys(updates).length > 0) {
        setMediaUrls((prev) => ({ ...prev, ...updates }));
      }
    };
    loadMissingThumbnails();
    return () => {
      active = false;
    };
  }, [songs]);

  const getMediaUrl = useCallback(async (mediaId) => {
    if (!mediaId) return null;
    if (mediaUrlsRef.current[mediaId]) {
      return mediaUrlsRef.current[mediaId];
    }
    const res = await songStorageService.getMediaObjectUrl(mediaId);
    if (res?.url) {
      setMediaUrls((prev) => ({ ...prev, [mediaId]: res.url }));
      return res.url;
    }
    return null;
  }, []);

  const getThumbnailSrc = useCallback(
    (song) => {
      if (!song) return null;
      if (song.thumbnailMediaId && mediaUrls[song.thumbnailMediaId]) {
        return mediaUrls[song.thumbnailMediaId];
      }
      return song.thumbnailUrl || null;
    },
    [mediaUrls]
  );

  // Favorites management
  const isFavorite = useCallback(
    (songId) => favoriteIds.includes(songId),
    [favoriteIds]
  );

  const toggleFavorite = useCallback(
    (songId) => {
      const currentFavs = favoriteIdsRef.current;
      const exists = currentFavs.includes(songId);
      const updated = exists
        ? currentFavs.filter((id) => id !== songId)
        : [songId, ...currentFavs];

      favoriteIdsRef.current = updated;
      songStorageService.saveFavoriteIds(updated);
      setFavoriteIds(updated);

      addToast(
        exists ? t('toasts.songRemovedFav') : t('toasts.songAddedFav'),
        exists ? 'info' : 'success'
      );
    },
    [addToast, t]
  );

  const setSongFontSize = (size) => {
    setSongFontSizeState(size);
    songStorageService.setSongFontSize(size);
  };

  // Admin CRUD: Add Song
  const addSong = async ({ songData, audioFile, thumbnailFile }) => {
    const newId = `song_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    let audioMediaId = null;
    let thumbnailMediaId = null;

    if (audioFile) {
      audioMediaId = `audio_${newId}`;
      await songStorageService.saveMediaFile(audioMediaId, audioFile);
      const url = URL.createObjectURL(audioFile);
      setMediaUrls((prev) => ({ ...prev, [audioMediaId]: url }));
    }

    if (thumbnailFile) {
      thumbnailMediaId = `thumb_${newId}`;
      await songStorageService.saveMediaFile(thumbnailMediaId, thumbnailFile);
      const url = URL.createObjectURL(thumbnailFile);
      setMediaUrls((prev) => ({ ...prev, [thumbnailMediaId]: url }));
    }

    const maxNum = songs.reduce((max, s) => Math.max(max, Number(s.songNumber) || 0), 0);
    const newSong = {
      ...songData,
      id: newId,
      songNumber: Number(songData.songNumber) || maxNum + 1,
      audioMediaId,
      thumbnailMediaId,
      isBuiltIn: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const nextOverrides = {
      ...overrides,
      customSongs: [newSong, ...overrides.customSongs],
    };
    songStorageService.saveOverrides(nextOverrides);
    setOverrides(nextOverrides);
    addToast(t('toasts.songCreated'), 'success');
    return newSong;
  };

  // Admin CRUD: Update Song
  const updateSong = async (
    songId,
    { songData, audioFile, thumbnailFile, removeAudio = false, removeThumbnail = false }
  ) => {
    const existing = songs.find((s) => s.id === songId);
    if (!existing) return null;

    let audioMediaId = existing.audioMediaId || null;
    let thumbnailMediaId = existing.thumbnailMediaId || null;

    if (removeAudio && audioMediaId) {
      await songStorageService.deleteMediaFile(audioMediaId);
      audioMediaId = null;
    }

    if (audioFile) {
      if (audioMediaId) await songStorageService.deleteMediaFile(audioMediaId);
      audioMediaId = `audio_${songId}_${Date.now()}`;
      await songStorageService.saveMediaFile(audioMediaId, audioFile);
      const url = URL.createObjectURL(audioFile);
      setMediaUrls((prev) => ({ ...prev, [audioMediaId]: url }));
    }

    if (removeThumbnail && thumbnailMediaId) {
      await songStorageService.deleteMediaFile(thumbnailMediaId);
      thumbnailMediaId = null;
    }

    if (thumbnailFile) {
      if (thumbnailMediaId) await songStorageService.deleteMediaFile(thumbnailMediaId);
      thumbnailMediaId = `thumb_${songId}_${Date.now()}`;
      await songStorageService.saveMediaFile(thumbnailMediaId, thumbnailFile);
      const url = URL.createObjectURL(thumbnailFile);
      setMediaUrls((prev) => ({ ...prev, [thumbnailMediaId]: url }));
    }

    const updatedPatch = {
      ...existing,
      ...songData,
      songNumber: Number(songData.songNumber) || existing.songNumber,
      audioMediaId,
      thumbnailMediaId,
      audioUrl: removeAudio ? null : songData.audioUrl ?? existing.audioUrl,
      thumbnailUrl: removeThumbnail ? null : songData.thumbnailUrl ?? existing.thumbnailUrl,
      updatedAt: new Date().toISOString(),
    };

    const nextOverrides = {
      ...overrides,
      editedMap: {
        ...overrides.editedMap,
        [songId]: updatedPatch,
      },
    };
    songStorageService.saveOverrides(nextOverrides);
    setOverrides(nextOverrides);
    addToast(t('toasts.songUpdated'), 'success');
    return updatedPatch;
  };

  // Admin CRUD: Delete Song
  const deleteSong = async (songId) => {
    const target = songs.find((s) => s.id === songId);
    if (target?.audioMediaId) await songStorageService.deleteMediaFile(target.audioMediaId);
    if (target?.thumbnailMediaId) await songStorageService.deleteMediaFile(target.thumbnailMediaId);

    const isCustom = overrides.customSongs.some((s) => s.id === songId);
    const nextEditedMap = { ...overrides.editedMap };
    delete nextEditedMap[songId];

    const nextOverrides = {
      customSongs: isCustom ? overrides.customSongs.filter((s) => s.id !== songId) : overrides.customSongs,
      editedMap: nextEditedMap,
      deletedIds: isCustom
        ? overrides.deletedIds
        : [...new Set([...overrides.deletedIds, songId])],
    };

    songStorageService.saveOverrides(nextOverrides);
    setOverrides(nextOverrides);

    if (favoriteIds.includes(songId)) {
      const nextFavs = favoriteIds.filter((id) => id !== songId);
      songStorageService.saveFavoriteIds(nextFavs);
      setFavoriteIds(nextFavs);
    }

    addToast(t('toasts.songDeleted'), 'info');
  };

  // Admin Category CRUD
  const addCategory = (catObj) => {
    const id = `cat_${Date.now()}`;
    const newCat = {
      id,
      name: catObj.name.trim(),
      englishName: catObj.englishName?.trim() || '',
      description: catObj.description?.trim() || '',
      accentColor: catObj.accentColor || '#173D32',
      isCustom: true,
    };
    const updated = [...categories, newCat];
    songStorageService.saveCategories(updated);
    setCategories(updated);
    addToast(t('toasts.categoryAdded'), 'success');
    return newCat;
  };

  const updateCategory = (catId, patch) => {
    const updated = categories.map((c) => (c.id === catId ? { ...c, ...patch } : c));
    songStorageService.saveCategories(updated);
    setCategories(updated);
    addToast(t('toasts.categoryUpdated'), 'success');
  };

  const deleteCategory = (catId) => {
    const inUse = songs.some((s) => s.category === catId);
    if (inUse) {
      addToast(t('toasts.categoryInUse'), 'error');
      return false;
    }
    const updated = categories.filter((c) => c.id !== catId);
    songStorageService.saveCategories(updated);
    setCategories(updated);
    addToast(t('toasts.categoryDeleted'), 'info');
    return true;
  };

  const resetCatalogToDefault = () => {
    const { overrides: cleanOverrides, categories: defCats } = songStorageService.resetSongsCatalog();
    setOverrides(cleanOverrides);
    setCategories(defCats);
    addToast(t('toasts.catalogRestored'), 'success');
  };

  const getCategoryById = useCallback(
    (catId) => categories.find((c) => c.id === catId) || categories[0],
    [categories]
  );

  return (
    <SongContext.Provider
      value={{
        songs,
        isLoadingSongs,
        categories,
        favoriteIds,
        songFontSize,
        setSongFontSize,
        isFavorite,
        toggleFavorite,
        getCategoryById,
        getMediaUrl,
        getThumbnailSrc,
        addSong,
        updateSong,
        deleteSong,
        addCategory,
        updateCategory,
        deleteCategory,
        resetCatalogToDefault,
      }}
    >
      {children}
    </SongContext.Provider>
  );
};

export const useSongs = () => {
  const ctx = useContext(SongContext);
  if (!ctx) {
    throw new Error('useSongs must be used within a SongProvider');
  }
  return ctx;
};
