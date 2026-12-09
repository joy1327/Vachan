import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { storageService } from '../services/storageService';
import { bibleService } from '../services/bibleService';
import { useToast } from './ToastContext';
import { useLanguage } from './LanguageContext';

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
  });

  const isPlayingRef = useRef(false);
  const isPausedRef = useRef(false);
  const currentVerseIndexRef = useRef(0);
  const versesRef = useRef([]);
  const speedRef = useRef(1);

  // Synchronize refs
  useEffect(() => {
    isPlayingRef.current = audioState.isPlaying;
    isPausedRef.current = audioState.isPaused;
    currentVerseIndexRef.current = audioState.currentVerseIndex;
    versesRef.current = audioState.verses;
    speedRef.current = audioState.speed;
  }, [audioState]);

  // Keep lastRead synchronized
  const updateLastRead = (bookId, bookName, chapter, verse = 1) => {
    const newPos = { bookId, bookName, chapter, verse };
    storageService.setLastRead(newPos);
    setLastReadState(newPos);
  };

  // Helper to pick the best available voice for language (Gujarati or English)
  const getPreferredVoice = useCallback((langCode = 'guj') => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return null;
    const voices = window.speechSynthesis.getVoices();

    if (langCode === 'eng') {
      return (
        voices.find((v) => v.lang.startsWith('en-US')) ||
        voices.find((v) => v.lang.startsWith('en-GB')) ||
        voices.find((v) => v.lang.startsWith('en')) ||
        voices[0] ||
        null
      );
    }

    // Gujarati voice with Indian fallback
    return (
      voices.find(
        (v) =>
          v.lang.startsWith('gu') ||
          v.lang.includes('GUJ') ||
          v.name.toLowerCase().includes('gujarati')
      ) ||
      voices.find((v) => v.lang.startsWith('hi-IN') || v.lang.includes('Hindi')) ||
      voices.find((v) => v.lang.includes('-IN')) ||
      voices[0] ||
      null
    );
  }, []);

  // Speak a specific verse
  const speakVerse = useCallback(
    (index, versesList, speedRate, langCode = 'guj') => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        addToast(langCode === 'eng' ? 'Speech synthesis not supported in this browser' : 'આ બ્રાઉઝરમાં ઓડિયો સ્પીચ સપોર્ટેડ નથી', 'error');
        return;
      }

      if (!versesList || versesList.length === 0 || index >= versesList.length) {
        setAudioState((prev) => ({
          ...prev,
          isPlaying: false,
          isPaused: false,
          currentVerseIndex: 0,
          currentVerse: 1,
        }));
        return;
      }

      window.speechSynthesis.cancel();

      const current = versesList[index];
      const textToSpeak = `${current.verse}. ${current.text}`;

      setAudioState((prev) => ({
        ...prev,
        isPlaying: true,
        isPaused: false,
        currentVerseIndex: index,
        currentVerse: current.verse,
        activeText: current.text,
        currentLang: langCode,
      }));

      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = langCode === 'eng' ? 'en-US' : 'gu-IN';
      const voice = getPreferredVoice(langCode);
      if (voice) utterance.voice = voice;
      utterance.rate = speedRate || speedRef.current || 1;

      utterance.onend = () => {
        if (!isPlayingRef.current || isPausedRef.current) return;
        const nextIdx = index + 1;
        if (nextIdx < versesList.length) {
          speakVerse(nextIdx, versesList, speedRate, langCode);
        } else {
          // Chapter finished
          setAudioState((prev) => ({
            ...prev,
            isPlaying: false,
            isPaused: false,
            currentVerseIndex: 0,
            currentVerse: 1,
          }));
          addToast(langCode === 'eng' ? 'Chapter narration finished' : 'અધ્યાયનું શ્રવણ પૂર્ણ થયું', 'success');
        }
      };

      utterance.onerror = (e) => {
        if (e.error !== 'canceled' && e.error !== 'interrupted') {
          console.warn('Speech synthesis utterance error:', e);
        }
      };

      window.speechSynthesis.speak(utterance);
    },
    [addToast, getPreferredVoice]
  );

  // Play chapter audio
  const playChapterAudio = useCallback(
    async (bookId, bookName, chapter, startVerseNum = 1, langCode = null) => {
      const activeLang = langCode || language || 'guj';
      try {
        const res = await bibleService.getVerses(bookId, chapter, activeLang);
        const verses = res.verses || [];
        if (verses.length === 0) {
          addToast(activeLang === 'eng' ? 'No verses found for this chapter' : 'આ અધ્યાય માટે કલમો ઉપલબ્ધ નથી', 'error');
          return;
        }

        let startIndex = 0;
        if (startVerseNum > 1) {
          const foundIdx = verses.findIndex((v) => v.verse === startVerseNum);
          if (foundIdx >= 0) startIndex = foundIdx;
        }

        const book = bibleService.getBookById(bookId);
        const displayName = activeLang === 'eng' ? (book?.englishName || bookName) : (book?.name || bookName);

        setAudioState({
          isPlaying: true,
          isPaused: false,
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
        });

        speakVerse(startIndex, verses, speedRef.current || 1, activeLang);
        addToast(
          activeLang === 'eng'
            ? `Audio reading started: ${displayName} Chapter ${chapter}`
            : `ઓડિયો વાંચન શરૂ: ${displayName} અધ્યાય ${chapter}`,
          'success'
        );
      } catch (err) {
        console.error('Error starting audio playback:', err);
        addToast(activeLang === 'eng' ? 'Failed to start audio' : 'ઓડિયો શરૂ કરવામાં સમસ્યા થઈ', 'error');
      }
    },
    [addToast, speakVerse, language]
  );

  // Toggle Play / Pause
  const toggleAudioPlay = useCallback(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    if (audioState.isPlaying && !audioState.isPaused) {
      window.speechSynthesis.pause();
      setAudioState((prev) => ({ ...prev, isPaused: true }));
    } else if (audioState.isPlaying && audioState.isPaused) {
      window.speechSynthesis.resume();
      setAudioState((prev) => ({ ...prev, isPaused: false }));
    } else {
      // Start playback
      speakVerse(
        audioState.currentVerseIndex,
        audioState.verses,
        audioState.speed,
        audioState.currentLang
      );
    }
  }, [audioState, speakVerse]);

  // Jump to specific verse
  const seekToVerseIndex = useCallback(
    (index) => {
      if (index < 0 || index >= audioState.verses.length) return;
      speakVerse(index, audioState.verses, audioState.speed, audioState.currentLang);
    },
    [audioState.verses, audioState.speed, audioState.currentLang, speakVerse]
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
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setAudioState((prev) => ({
      ...prev,
      isPlaying: false,
      isPaused: false,
      isAudioBarVisible: false,
    }));
  }, []);

  // Set audio speed
  const setAudioSpeed = useCallback(
    (newSpeed) => {
      speedRef.current = newSpeed;
      setAudioState((prev) => ({ ...prev, speed: newSpeed }));
      if (audioState.isPlaying && !audioState.isPaused) {
        // restart current verse with new rate
        speakVerse(audioState.currentVerseIndex, audioState.verses, newSpeed, audioState.currentLang);
      }
    },
    [audioState.isPlaying, audioState.isPaused, audioState.currentVerseIndex, audioState.verses, audioState.currentLang, speakVerse]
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
