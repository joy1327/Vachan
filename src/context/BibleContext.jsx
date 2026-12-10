import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { storageService } from '../services/storageService';
import { bibleService } from '../services/bibleService';
import { useToast } from './ToastContext';
import { useLanguage } from './LanguageContext';
import {
  subscribeVoices,
  resolveVoiceSelection,
  normalizeVerseForSpeech,
  splitSpeechIntoChunks,
} from '../utils/speechUtils';

const BibleContext = createContext();

export const BibleProvider = ({ children }) => {
  const { addToast } = useToast();
  const { language } = useLanguage();

  const [bookmarks, setBookmarks] = useState(() => storageService.getBookmarks());
  const [notes, setNotes] = useState(() => storageService.getNotes());
  const [highlights, setHighlights] = useState(() => storageService.getHighlights());
  const [lastRead, setLastReadState] = useState(() => storageService.getLastRead());
  const [planProgress, setPlanProgress] = useState(() => storageService.getPlanProgress());

  // Audio Player State
  const [audioState, setAudioState] = useState({
    isPlaying: false,
    isPaused: false,
    bookId: 'JHN',
    bookName: 'યોહાનની સુવાર્તા',
    chapter: 1,
    currentVerseIndex: 0,
    currentVerse: 1,
    totalVerses: 1,
    verses: [],
    speed: 1,
    isAudioBarVisible: false,
    activeText: '',
    currentLang: 'guj',
    voiceName: '',
    voiceMode: 'native',
    selectableVoices: [],
    selectedVoiceURI: '',
  });

  const versesRef = useRef([]);
  const speedRef = useRef(1);
  const voicesRef = useRef([]);
  const selectedVoiceURIsRef = useRef({ guj: '', eng: '' });
  const speechSessionRef = useRef(0);
  const speakTimeoutRef = useRef(null);
  const activeUtteranceRef = useRef(null);
  const pausedPositionRef = useRef({ verseIndex: 0, chunkIndex: 0 });

  // Synchronize refs
  useEffect(() => {
    versesRef.current = audioState.verses;
    speedRef.current = audioState.speed;
  }, [audioState.verses, audioState.speed]);

  const stopSpeechEngine = useCallback(() => {
    speechSessionRef.current += 1;
    if (speakTimeoutRef.current) {
      clearTimeout(speakTimeoutRef.current);
      speakTimeoutRef.current = null;
    }
    activeUtteranceRef.current = null;
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }, []);

  // Subscribe to async browser voices list & update active audio bar metadata
  useEffect(() => {
    const unsubscribe = subscribeVoices((voices) => {
      voicesRef.current = voices;
      setAudioState((prev) => {
        if (!prev.isAudioBarVisible) return prev;
        const resolved = resolveVoiceSelection(
          voices,
          prev.currentLang,
          selectedVoiceURIsRef.current[prev.currentLang]
        );
        return {
          ...prev,
          voiceName: resolved.voice?.name || '',
          voiceMode: resolved.mode,
          selectableVoices: resolved.selectableVoices.map((v) => ({
            voiceURI: v.voiceURI,
            name: v.name,
            lang: v.lang,
          })),
          selectedVoiceURI: resolved.voice?.voiceURI || '',
        };
      });
    });

    return () => {
      unsubscribe();
      stopSpeechEngine();
    };
  }, [stopSpeechEngine]);

  // Keep lastRead synchronized
  const updateLastRead = (bookId, bookName, chapter, verse = 1) => {
    const newPos = { bookId, bookName, chapter, verse };
    storageService.setLastRead(newPos);
    setLastReadState(newPos);
  };

  // Speak a specific verse chunk safely without Chromium cancel/timeout glitches
  const speakChunk = useCallback(
    (verseIndex, chunkIndex, versesList, speedRate, langCode, sessionId) => {
      if (sessionId !== speechSessionRef.current) return;

      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        addToast(
          langCode === 'eng'
            ? 'Speech synthesis not supported in this browser'
            : 'આ બ્રાઉઝરમાં ઓડિયો સ્પીચ સપોર્ટેડ નથી',
          'error'
        );
        return;
      }

      if (!versesList || versesList.length === 0 || verseIndex >= versesList.length) {
        setAudioState((prev) => ({
          ...prev,
          isPlaying: false,
          isPaused: false,
          currentVerseIndex: 0,
          currentVerse: versesList?.[0]?.verse || 1,
        }));
        pausedPositionRef.current = { verseIndex: 0, chunkIndex: 0 };
        addToast(
          langCode === 'eng' ? 'Chapter narration finished' : 'અધ્યાયનું શ્રવણ પૂર્ણ થયું',
          'success'
        );
        return;
      }

      const resolved = resolveVoiceSelection(
        voicesRef.current,
        langCode,
        selectedVoiceURIsRef.current[langCode]
      );

      if (resolved.mode === 'unavailable' || !resolved.voice) {
        setAudioState((prev) => ({
          ...prev,
          isPlaying: false,
          isPaused: true,
          voiceName: '',
          voiceMode: 'unavailable',
          selectableVoices: [],
          selectedVoiceURI: '',
        }));
        addToast(
          langCode === 'eng'
            ? 'No English speech voice found in this browser.'
            : 'આ બ્રાઉઝરમાં ગુજરાતી અવાજ ઉપલબ્ધ નથી — સ્પષ્ટ ગુજરાતી ઓડિયો માટે Microsoft Edge અથવા Gujarati Voice વાપરો.',
          'info',
          5000
        );
        return;
      }

      const current = versesList[verseIndex];
      const useHindiPhonetic = langCode === 'guj' && resolved.mode === 'hindi-phonetic';
      const normalized = normalizeVerseForSpeech(current.text, langCode, useHindiPhonetic);
      const chunks = splitSpeechIntoChunks(normalized, 140);

      pausedPositionRef.current = { verseIndex, chunkIndex };

      setAudioState((prev) => ({
        ...prev,
        isPlaying: true,
        isPaused: false,
        currentVerseIndex: verseIndex,
        currentVerse: current.verse,
        activeText: current.text,
        currentLang: langCode,
        voiceName: resolved.voice?.name || '',
        voiceMode: resolved.mode,
        selectableVoices: resolved.selectableVoices.map((v) => ({
          voiceURI: v.voiceURI,
          name: v.name,
          lang: v.lang,
        })),
        selectedVoiceURI: resolved.voice?.voiceURI || '',
      }));

      if (chunks.length === 0 || chunkIndex >= chunks.length) {
        speakTimeoutRef.current = setTimeout(() => {
          speakChunk(verseIndex + 1, 0, versesList, speedRate, langCode, sessionId);
        }, 200);
        return;
      }

      const chunkText = chunks[chunkIndex];
      const utterance = new SpeechSynthesisUtterance(chunkText);
      utterance.voice = resolved.voice;
      utterance.lang = resolved.voice.lang || (langCode === 'eng' ? 'en-US' : 'gu-IN');
      utterance.pitch = 1.0;
      utterance.volume = 1.0;

      // Gentle articulation cadence for Gujarati conjunct clarity
      const clarityMultiplier = langCode === 'guj' ? 0.92 : 1.0;
      const requestedSpeed = speedRate || speedRef.current || 1;
      utterance.rate = Math.min(2.0, Math.max(0.5, requestedSpeed * clarityMultiplier));

      activeUtteranceRef.current = utterance;
      const startedAt = Date.now();

      utterance.onend = () => {
        if (sessionId !== speechSessionRef.current) return;
        const elapsedMs = Date.now() - startedAt;

        // Guard against silent/broken voice failing instantaneously on real text
        if (elapsedMs < 35 && chunkText.length > 8) {
          setAudioState((prev) => ({ ...prev, isPlaying: false, isPaused: true }));
          addToast(
            langCode === 'eng'
              ? 'Selected voice failed to speak cleanly. Please try another voice or browser.'
              : 'પસંદ કરેલ અવાજ સ્પષ્ટ રીતે ચાલી શક્યો નથી — કૃપા કરીને અન્ય અવાજ અથવા Microsoft Edge પસંદ કરો.',
            'info',
            4500
          );
          return;
        }

        if (chunkIndex + 1 < chunks.length) {
          speakTimeoutRef.current = setTimeout(() => {
            speakChunk(verseIndex, chunkIndex + 1, versesList, speedRate, langCode, sessionId);
          }, 75);
        } else if (verseIndex + 1 < versesList.length) {
          speakTimeoutRef.current = setTimeout(() => {
            speakChunk(verseIndex + 1, 0, versesList, speedRate, langCode, sessionId);
          }, 260);
        } else {
          setAudioState((prev) => ({
            ...prev,
            isPlaying: false,
            isPaused: false,
            currentVerseIndex: 0,
            currentVerse: versesList[0]?.verse || 1,
          }));
          pausedPositionRef.current = { verseIndex: 0, chunkIndex: 0 };
          addToast(
            langCode === 'eng' ? 'Chapter narration finished' : 'અધ્યાયનું શ્રવણ પૂર્ણ થયું',
            'success'
          );
        }
      };

      utterance.onerror = (e) => {
        if (sessionId !== speechSessionRef.current) return;
        if (e.error === 'canceled' || e.error === 'interrupted') return;
        console.warn('Speech synthesis utterance error:', e.error || e);
        setAudioState((prev) => ({ ...prev, isPlaying: false, isPaused: true }));
        addToast(
          langCode === 'eng'
            ? 'Audio playback interrupted. Click Play to resume.'
            : 'ઓડિયો વાંચનમાં વિક્ષેપ આવ્યો. ફરી શરૂ કરવા Play દબાવો.',
          'error'
        );
      };

      window.speechSynthesis.speak(utterance);
    },
    [addToast]
  );

  // Schedule fresh playback cleanly after cancelling previous utterances
  const startPlaybackAt = useCallback(
    (verseIndex, chunkIndex, versesList, speedRate, langCode) => {
      stopSpeechEngine();
      const nextSession = speechSessionRef.current;
      speakTimeoutRef.current = setTimeout(() => {
        speakChunk(verseIndex, chunkIndex, versesList, speedRate, langCode, nextSession);
      }, 65);
    },
    [stopSpeechEngine, speakChunk]
  );

  // Play chapter audio
  const playChapterAudio = useCallback(
    async (bookId, bookName, chapter, startVerseNum = 1, langCode = null) => {
      const activeLang = langCode || language || 'guj';
      try {
        const res = await bibleService.getVerses(bookId, chapter, activeLang);
        const verses = res.verses || [];
        if (verses.length === 0) {
          addToast(
            activeLang === 'eng' ? 'No verses found for this chapter' : 'આ અધ્યાય માટે કલમો ઉપલબ્ધ નથી',
            'error'
          );
          return;
        }

        let startIndex = 0;
        if (startVerseNum > 1) {
          const foundIdx = verses.findIndex((v) => v.verse === startVerseNum);
          if (foundIdx >= 0) startIndex = foundIdx;
        }

        const book = bibleService.getBookById(bookId);
        const displayName =
          activeLang === 'eng' ? book?.englishName || bookName : book?.name || bookName;

        const resolved = resolveVoiceSelection(
          voicesRef.current,
          activeLang,
          selectedVoiceURIsRef.current[activeLang]
        );

        pausedPositionRef.current = { verseIndex: startIndex, chunkIndex: 0 };

        setAudioState({
          isPlaying: resolved.mode !== 'unavailable',
          isPaused: resolved.mode === 'unavailable',
          bookId,
          bookName: displayName,
          chapter: parseInt(chapter, 10),
          currentVerseIndex: startIndex,
          currentVerse: verses[startIndex]?.verse || 1,
          totalVerses: verses.length,
          verses,
          speed: speedRef.current || 1,
          isAudioBarVisible: true,
          activeText: verses[startIndex]?.text || '',
          currentLang: activeLang,
          voiceName: resolved.voice?.name || '',
          voiceMode: resolved.mode,
          selectableVoices: resolved.selectableVoices.map((v) => ({
            voiceURI: v.voiceURI,
            name: v.name,
            lang: v.lang,
          })),
          selectedVoiceURI: resolved.voice?.voiceURI || '',
        });

        startPlaybackAt(startIndex, 0, verses, speedRef.current || 1, activeLang);
        if (resolved.mode !== 'unavailable') {
          addToast(
            activeLang === 'eng'
              ? `Audio reading started: ${displayName} Chapter ${chapter}`
              : `ઓડિયો વાંચન શરૂ: ${displayName} અધ્યાય ${chapter}`,
            'success'
          );
        }
      } catch (err) {
        console.error('Error starting audio playback:', err);
        addToast(
          activeLang === 'eng' ? 'Failed to start audio' : 'ઓડિયો શરૂ કરવામાં સમસ્યા થઈ',
          'error'
        );
      }
    },
    [addToast, startPlaybackAt, language]
  );

  // Toggle Play / Pause (chunk-safe: avoids Chrome frozen speechSynthesis.pause bug)
  const toggleAudioPlay = useCallback(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    if (audioState.isPlaying && !audioState.isPaused) {
      stopSpeechEngine();
      setAudioState((prev) => ({ ...prev, isPlaying: true, isPaused: true }));
    } else {
      const targetVerseIdx =
        audioState.isPaused && pausedPositionRef.current.verseIndex === audioState.currentVerseIndex
          ? pausedPositionRef.current.verseIndex
          : audioState.currentVerseIndex;
      const targetChunkIdx =
        audioState.isPaused && pausedPositionRef.current.verseIndex === audioState.currentVerseIndex
          ? pausedPositionRef.current.chunkIndex
          : 0;
      startPlaybackAt(
        targetVerseIdx,
        targetChunkIdx,
        audioState.verses,
        audioState.speed,
        audioState.currentLang
      );
    }
  }, [audioState, stopSpeechEngine, startPlaybackAt]);

  // Jump to specific verse
  const seekToVerseIndex = useCallback(
    (index) => {
      if (index < 0 || index >= audioState.verses.length) return;
      pausedPositionRef.current = { verseIndex: index, chunkIndex: 0 };

      const resolved = resolveVoiceSelection(
        voicesRef.current,
        audioState.currentLang,
        selectedVoiceURIsRef.current[audioState.currentLang]
      );
      if (resolved.mode === 'unavailable') {
        const target = audioState.verses[index];
        setAudioState((prev) => ({
          ...prev,
          isPlaying: false,
          isPaused: true,
          currentVerseIndex: index,
          currentVerse: target.verse,
          activeText: target.text,
        }));
        return;
      }

      startPlaybackAt(index, 0, audioState.verses, audioState.speed, audioState.currentLang);
    },
    [audioState.verses, audioState.speed, audioState.currentLang, startPlaybackAt]
  );

  const nextVerse = useCallback(() => {
    seekToVerseIndex(audioState.currentVerseIndex + 1);
  }, [audioState.currentVerseIndex, seekToVerseIndex]);

  const prevVerse = useCallback(() => {
    seekToVerseIndex(Math.max(0, audioState.currentVerseIndex - 1));
  }, [audioState.currentVerseIndex, seekToVerseIndex]);

  // Next / Prev Chapter in Audio
  const nextChapterAudio = useCallback(() => {
    const book = bibleService.getBookById(audioState.bookId);
    if (!book) return;
    const isEng = audioState.currentLang === 'eng';
    if (audioState.chapter < book.chapters) {
      const name = isEng ? book.englishName : book.name;
      playChapterAudio(book.id, name, audioState.chapter + 1, 1, audioState.currentLang);
    } else {
      const allBooks = bibleService.getBooks();
      const bIdx = allBooks.findIndex((b) => b.id === book.id);
      if (bIdx < allBooks.length - 1) {
        const nextB = allBooks[bIdx + 1];
        const nextName = isEng ? nextB.englishName : nextB.name;
        playChapterAudio(nextB.id, nextName, 1, 1, audioState.currentLang);
      }
    }
  }, [audioState.bookId, audioState.chapter, audioState.currentLang, playChapterAudio]);

  const prevChapterAudio = useCallback(() => {
    const book = bibleService.getBookById(audioState.bookId);
    if (!book) return;
    const isEng = audioState.currentLang === 'eng';
    if (audioState.chapter > 1) {
      const name = isEng ? book.englishName : book.name;
      playChapterAudio(book.id, name, audioState.chapter - 1, 1, audioState.currentLang);
    } else {
      const allBooks = bibleService.getBooks();
      const bIdx = allBooks.findIndex((b) => b.id === book.id);
      if (bIdx > 0) {
        const prevB = allBooks[bIdx - 1];
        const prevName = isEng ? prevB.englishName : prevB.name;
        playChapterAudio(prevB.id, prevName, prevB.chapters, 1, audioState.currentLang);
      }
    }
  }, [audioState.bookId, audioState.chapter, audioState.currentLang, playChapterAudio]);

  // Close audio bar
  const closeAudioBar = useCallback(() => {
    stopSpeechEngine();
    pausedPositionRef.current = { verseIndex: 0, chunkIndex: 0 };
    setAudioState((prev) => ({
      ...prev,
      isPlaying: false,
      isPaused: false,
      isAudioBarVisible: false,
    }));
  }, [stopSpeechEngine]);

  // Set audio speed
  const setAudioSpeed = useCallback(
    (newSpeed) => {
      speedRef.current = newSpeed;
      setAudioState((prev) => ({ ...prev, speed: newSpeed }));
      if (audioState.isPlaying && !audioState.isPaused) {
        const { verseIndex, chunkIndex } = pausedPositionRef.current;
        startPlaybackAt(verseIndex, chunkIndex, audioState.verses, newSpeed, audioState.currentLang);
      }
    },
    [audioState.isPlaying, audioState.isPaused, audioState.verses, audioState.currentLang, startPlaybackAt]
  );

  // Switch active speech voice cleanly
  const setAudioVoice = useCallback(
    (voiceURI) => {
      const lang = audioState.currentLang || 'guj';
      selectedVoiceURIsRef.current = { ...selectedVoiceURIsRef.current, [lang]: voiceURI };
      const resolved = resolveVoiceSelection(voicesRef.current, lang, voiceURI);

      setAudioState((prev) => ({
        ...prev,
        voiceName: resolved.voice?.name || '',
        voiceMode: resolved.mode,
        selectedVoiceURI: resolved.voice?.voiceURI || voiceURI,
      }));

      if (audioState.isPlaying && !audioState.isPaused) {
        const { verseIndex, chunkIndex } = pausedPositionRef.current;
        startPlaybackAt(verseIndex, chunkIndex, audioState.verses, audioState.speed, lang);
      }
    },
    [audioState.currentLang, audioState.isPlaying, audioState.isPaused, audioState.verses, audioState.speed, startPlaybackAt]
  );

  // Bookmark actions
  const toggleBookmark = (verseObj) => {
    const isAlready = storageService.isBookmarked(verseObj.bookId, verseObj.chapter, verseObj.verse);
    const id = `${verseObj.bookId}_${verseObj.chapter}_${verseObj.verse}`;

    if (isAlready) {
      const updated = storageService.removeBookmark(id);
      setBookmarks(updated);
      addToast('કલમ બુકમાર્ક્સમાંથી દૂર કરવામાં આવી', 'info');
      return false;
    } else {
      const res = storageService.addBookmark(verseObj);
      setBookmarks(res.updated);
      addToast('કલમ સફળતાપૂર્વક સાચવવામાં આવી (Bookmarked)', 'success');
      return true;
    }
  };

  const removeBookmark = (bookmarkId) => {
    const updated = storageService.removeBookmark(bookmarkId);
    setBookmarks(updated);
    addToast('બુકમાર્ક દૂર કરવામાં આવ્યો', 'info');
  };

  const isBookmarked = (bookId, chapter, verse) => {
    const id = `${bookId}_${chapter}_${verse}`;
    return bookmarks.some((b) => b.id === id);
  };

  // Notes actions
  const saveNote = (noteObj) => {
    const updated = storageService.saveNote(noteObj);
    setNotes(updated);
    addToast('તમારી નોંધ સફળતાપૂર્વક સાચવવામાં આવી', 'success');
  };

  const deleteNote = (noteId) => {
    const updated = storageService.deleteNote(noteId);
    setNotes(updated);
    addToast('નોંધ કાઢી નાખવામાં આવી', 'info');
  };

  const getNoteForVerse = (bookId, chapter, verse) => {
    const id = `${bookId}_${chapter}_${verse}`;
    return notes.find((n) => n.id === id) || null;
  };

  // Highlights actions
  const setVerseHighlight = (bookId, chapter, verse, color) => {
    const updated = storageService.setHighlight(bookId, chapter, verse, color);
    setHighlights({ ...updated });
    if (color) {
      addToast('કલમ હાઇલાઇટ કરવામાં આવી', 'success');
    } else {
      addToast('હાઇલાઇટ દૂર કરવામાં આવી', 'info');
    }
  };

  const getHighlightForVerse = (bookId, chapter, verse) => {
    const key = `${bookId}_${chapter}_${verse}`;
    return highlights[key]?.color || null;
  };

  // Reading Plans progress
  const togglePlanDay = (planId, dayNumber) => {
    const updated = storageService.togglePlanDay(planId, dayNumber);
    setPlanProgress({ ...updated });
    const isDone = updated[planId]?.includes(dayNumber);
    if (isDone) {
      addToast(`વાંચન પ્લાન: દિવસ ${dayNumber} પૂર્ણ થયો!`, 'success');
    }
    return updated;
  };

  const resetPlan = (planId) => {
    const updated = storageService.resetPlanProgress(planId);
    setPlanProgress({ ...updated });
    addToast('વાંચન યોજના પ્રગતિ રીસેટ થઈ', 'info');
  };

  // Wipe all data
  const clearAllData = () => {
    closeAudioBar();
    storageService.clearAllUserData();
    setBookmarks([]);
    setNotes([]);
    setHighlights({});
    setPlanProgress({});
    setLastReadState({
      bookId: 'JHN',
      bookName: 'યોહાનની સુવાર્તા',
      chapter: 1,
      timestamp: Date.now(),
    });
    addToast('તમામ ડેટા સફળતાપૂર્વક સાફ કરવામાં આવ્યો છે', 'info');
  };

  return (
    <BibleContext.Provider
      value={{
        bookmarks,
        toggleBookmark,
        removeBookmark,
        isBookmarked,
        notes,
        saveNote,
        deleteNote,
        getNoteForVerse,
        highlights,
        setVerseHighlight,
        getHighlightForVerse,
        lastRead,
        updateLastRead,
        planProgress,
        togglePlanDay,
        resetPlan,
        audioState,
        playChapterAudio,
        toggleAudioPlay,
        seekToVerseIndex,
        nextVerse,
        prevVerse,
        nextChapterAudio,
        prevChapterAudio,
        closeAudioBar,
        setAudioSpeed,
        setAudioVoice,
        clearAllData,
      }}
    >
      {children}
    </BibleContext.Provider>
  );
};

export const useBible = () => {
  const context = useContext(BibleContext);
  if (!context) {
    throw new Error('useBible must be used within a BibleProvider');
  }
  return context;
};
