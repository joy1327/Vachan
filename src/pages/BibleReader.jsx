import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  List,
  Sparkles,
  History,
  Info,
  Bookmark,
  Share2,
  Copy,
  AlertCircle,
  Shield,
} from 'lucide-react';
import { bibleService } from '../services/bibleService';
import { useBible } from '../context/BibleContext';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { BookSelectorModal } from '../components/bible/BookSelectorModal';
import { VerseItem } from '../components/bible/VerseItem';
import { VerseActionToolbar } from '../components/bible/VerseActionToolbar';
import { VerseNoteModal } from '../components/bible/VerseNoteModal';
import { ReaderControls } from '../components/bible/ReaderControls';
import { SkeletonLoader } from '../components/common/SkeletonLoader';

export const BibleReader = () => {
  const { bookId: paramBookId, chapter: paramChapter } = useParams();
  const navigate = useNavigate();

  const {
    lastRead,
    updateLastRead,
    isBookmarked,
    getHighlightForVerse,
    getNoteForVerse,
    audioState,
  } = useBible();

  const { fontSize } = useTheme();
  const { language, isEnglish, t, currentLangConfig } = useLanguage();

  // Active book and chapter
  const [currentBook, setCurrentBook] = useState(null);
  const [currentChapter, setCurrentChapter] = useState(1);
  const [chapterData, setChapterData] = useState({
    verses: [],
    loading: true,
    error: null,
    isDemoSample: false,
    demoNote: null,
    translation: '',
  });

  // UI state
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [selectedVerses, setSelectedVerses] = useState([]);
  const [noteModalVerse, setNoteModalVerse] = useState(null);
  const [isFocusMode, setIsFocusMode] = useState(false);

  // Initialize or update book and chapter from route params
  useEffect(() => {
    let targetBookId = paramBookId;
    let targetChapter = paramChapter ? parseInt(paramChapter, 10) : 1;

    // If no params, fallback to lastRead or John
    if (!targetBookId) {
      targetBookId = lastRead?.bookId || 'JHN';
      targetChapter = lastRead?.chapter || 1;
    }

    const foundBook = bibleService.getBookById(targetBookId);
    if (foundBook) {
      setCurrentBook(foundBook);
      const validChap = Math.max(1, Math.min(targetChapter, foundBook.chapters));
      setCurrentChapter(validChap);
      updateLastRead(foundBook.id, isEnglish ? foundBook.englishName : foundBook.name, validChap);
    } else {
      const defaultBook = bibleService.getBookById('JHN');
      setCurrentBook(defaultBook);
      setCurrentChapter(1);
    }
  }, [paramBookId, paramChapter, isEnglish]);

  // Fetch chapter verses
  useEffect(() => {
    if (!currentBook) return;

    let isMounted = true;
    setChapterData((prev) => ({ ...prev, loading: true, error: null }));
    setSelectedVerses([]); // reset selection on chapter change

    bibleService
      .getVerses(currentBook.id, currentChapter, language)
      .then((res) => {
        if (isMounted) {
          if (res.error) {
            setChapterData({
              verses: [],
              loading: false,
              error: res.error,
              isDemoSample: false,
              demoNote: null,
              translation: '',
              license: '',
            });
          } else {
            setChapterData({
              verses: res.verses || [],
              loading: false,
              error: null,
              isDemoSample: res.isDemoSample || false,
              demoNote: res.demoNote || null,
              translation: res.translation || currentLangConfig.bibleVersion.name,
              license: res.license || currentLangConfig.bibleVersion.license,
            });
          }
        }
      })
      .catch(() => {
        if (isMounted) {
          setChapterData({
            verses: [],
            loading: false,
            error: isEnglish ? 'Failed to load scripture. Please try again.' : 'વચનો લાવવામાં સમસ્યા થઈ. કૃપા કરીને પુનઃ પ્રયાસ કરો.',
            isDemoSample: false,
            demoNote: null,
            translation: '',
            license: '',
          });
        }
      });

    return () => {
      isMounted = false;
    };
  }, [currentBook, currentChapter, language, isEnglish]);

  // Handle book & chapter selection from modal
  const handleSelectBookAndChapter = (bookId, chap) => {
    navigate(`/read/${bookId}/${chap}`);
  };

  // Chapter navigation handlers
  const handlePrevChapter = () => {
    if (currentChapter > 1) {
      navigate(`/read/${currentBook.id}/${currentChapter - 1}`);
    } else {
      const allBooks = bibleService.getBooks();
      const currentIndex = allBooks.findIndex((b) => b.id === currentBook.id);
      if (currentIndex > 0) {
        const prevBook = allBooks[currentIndex - 1];
        navigate(`/read/${prevBook.id}/${prevBook.chapters}`);
      }
    }
  };

  const handleNextChapter = () => {
    if (currentChapter < currentBook?.chapters) {
      navigate(`/read/${currentBook.id}/${currentChapter + 1}`);
    } else {
      const allBooks = bibleService.getBooks();
      const currentIndex = allBooks.findIndex((b) => b.id === currentBook.id);
      if (currentIndex < allBooks.length - 1) {
        const nextBook = allBooks[currentIndex + 1];
        navigate(`/read/${nextBook.id}/1`);
      }
    }
  };

  // Toggle single or multiple verse selection
  const handleToggleSelectVerse = (verse) => {
    setSelectedVerses((prev) => {
      const exists = prev.some((v) => v.verse === verse.verse);
      if (exists) {
        return prev.filter((v) => v.verse !== verse.verse);
      } else {
        return [...prev, verse];
      }
    });
  };

  // Resume last read shortcut
  const handleResumeLastRead = () => {
    if (lastRead?.bookId && lastRead?.chapter) {
      navigate(`/read/${lastRead.bookId}/${lastRead.chapter}`);
    }
  };

  // Font size class mapping
  const getFontSizeClass = () => {
    switch (fontSize) {
      case 'sm':
        return 'reader-size-sm';
      case 'lg':
        return 'reader-size-lg';
      case 'xl':
        return 'reader-size-xl';
      default:
        return 'reader-size-base';
    }
  };

  const displayName = isEnglish ? currentBook?.englishName : currentBook?.name;

  return (
    <div className={`max-w-3xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8 font-gujarati animate-fade-in pb-36 lg:pb-16 space-y-5 transition-all ${isFocusMode ? 'pt-2' : ''}`}>
      {/* Top Breadcrumb & Last Read Bar (Hidden in Focus Mode) */}
      {!isFocusMode && (
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs border-b border-stone-200/70 dark:border-darkBg-border pb-2.5">
          <div className="flex items-center gap-2 text-vachanText-secondary dark:text-gray-400">
            <BookOpen className="w-3.5 h-3.5 text-gold" />
            <span className="font-bold">
              {currentBook?.testament === 'OT'
                ? isEnglish
                  ? 'Old Testament'
                  : 'જૂનો કરાર (Old Testament)'
                : isEnglish
                ? 'New Testament'
                : 'નવો કરાર (New Testament)'}
            </span>
            <span>•</span>
            <span>{currentBook?.category}</span>
          </div>

          {lastRead && (lastRead.bookId !== currentBook?.id || lastRead.chapter !== currentChapter) && (
            <button
              onClick={handleResumeLastRead}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest/10 dark:bg-darkBg text-forest dark:text-gold hover:bg-forest/20 transition-colors font-bold shadow-2xs"
            >
              <History className="w-3.5 h-3.5" />
              <span>
                {isEnglish
                  ? `Continue: ${lastRead.bookName} ${lastRead.chapter}`
                  : `વાંચન ચાલુ રાખો: ${lastRead.bookName} ${lastRead.chapter}`}
              </span>
            </button>
          )}
        </div>
      )}

      {/* Reader Controls Sticky Toolbar */}
      <ReaderControls
        book={currentBook}
        chapter={currentChapter}
        onOpenBookSelector={() => setIsBookModalOpen(true)}
        onPrevChapter={handlePrevChapter}
        onNextChapter={handleNextChapter}
        hasPrev={true}
        hasNext={true}
        isFocusMode={isFocusMode}
        onToggleFocusMode={() => setIsFocusMode(!isFocusMode)}
      />

      {/* Editorial Chapter Title & Header */}
      <div className="text-center py-4 space-y-1.5">
        <span className="inline-block text-[11px] font-sans font-bold uppercase tracking-widest text-gold bg-gold/10 px-3 py-1 rounded-full border border-gold/25">
          {currentBook?.testament === 'OT' ? (isEnglish ? 'Old Testament' : 'જૂનો કરાર') : (isEnglish ? 'New Testament' : 'નવો કરાર')} • {currentBook?.category}
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-forest-deep dark:text-ivory tracking-tight">
          {displayName}
        </h1>
        <p className="text-xs sm:text-sm font-semibold text-vachanText-secondary dark:text-gray-400 font-sans tracking-wide">
          {isEnglish ? `Chapter ${currentChapter} of ${currentBook?.chapters}` : `અધ્યાય ${currentChapter} (કુલ ${currentBook?.chapters})`}
        </p>
      </div>

      {/* Demo sample notice if applicable */}
      {chapterData.demoNote && (
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 text-amber-900 dark:text-amber-200 text-xs sm:text-sm flex items-start gap-3 shadow-2xs">
          <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            {chapterData.demoNote}
          </div>
        </div>
      )}

      {/* Verses Container (Editorial Paper Layout) */}
      <div className="bg-white dark:bg-darkBg-card rounded-3xl border border-stone-200/80 dark:border-darkBg-border p-4 sm:p-9 shadow-sm">
        {chapterData.loading ? (
          <SkeletonLoader count={7} />
        ) : chapterData.error ? (
          <div className="text-center py-12 text-red-600 dark:text-red-400 space-y-3">
            <AlertCircle className="w-10 h-10 mx-auto" />
            <p className="text-base font-bold">{chapterData.error}</p>
          </div>
        ) : chapterData.verses.length === 0 ? (
          <div className="text-center py-12 text-vachanText-secondary">
            {isEnglish ? 'No verses available.' : 'કોઈ કલમો ઉપલબ્ધ નથી.'}
          </div>
        ) : (
          <div className="space-y-2.5">
            {chapterData.verses.map((verse) => {
              const isSelected = selectedVerses.some((v) => v.verse === verse.verse);
              const highlightColor = getHighlightForVerse(currentBook?.id, currentChapter, verse.verse);
              const bookmarked = isBookmarked(currentBook?.id, currentChapter, verse.verse);
              const note = getNoteForVerse(currentBook?.id, currentChapter, verse.verse);

              const isSpeaking =
                audioState.isPlaying &&
                !audioState.isPaused &&
                audioState.bookId === currentBook?.id &&
                audioState.chapter === currentChapter &&
                audioState.currentVerse === verse.verse;

              return (
                <VerseItem
                  key={verse.verse}
                  verse={verse}
                  isSelected={isSelected}
                  onToggleSelect={() => handleToggleSelectVerse(verse)}
                  highlightColor={highlightColor}
                  hasBookmark={bookmarked}
                  hasNote={note}
                  isSpeaking={isSpeaking}
                  fontSizeClass={getFontSizeClass()}
                />
              );
            })}
          </div>
        )}

        {/* Translation Attribution Footer */}
        <div className="mt-8 pt-4 border-t border-stone-100 dark:border-darkBg-border flex flex-wrap items-center justify-between gap-3 text-xs text-vachanText-secondary dark:text-gray-400">
          <div className="flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-gold" />
            <span>
              {isEnglish ? 'Translation:' : 'અનુવાદ:'}{' '}
              <strong className="text-forest-deep dark:text-gold font-bold">
                {chapterData.translation || currentLangConfig.bibleVersion.name}
              </strong>
            </span>
          </div>
          <div>
            <span className="font-sans font-medium text-forest dark:text-gold">
              {chapterData.license || currentLangConfig.bibleVersion.license}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Chapter Navigation Bar (Descriptive Pager) */}
      <div className="flex items-center justify-between gap-2.5 sm:gap-3 pt-2">
        <button
          onClick={handlePrevChapter}
          className="flex-1 py-3 px-3 sm:px-4 rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border hover:bg-forest hover:text-ivory dark:hover:bg-forest-light text-forest-deep dark:text-ivory text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-xs group"
        >
          <ChevronLeft className="w-4 h-4 text-gold group-hover:text-ivory transition-colors" />
          <span className="truncate">{isEnglish ? 'Previous Chapter' : 'પાછલો અધ્યાય'}</span>
        </button>

        <button
          onClick={() => setIsBookModalOpen(true)}
          className="py-3 px-4 rounded-2xl bg-stone-100 dark:bg-darkBg border border-stone-200/80 dark:border-darkBg-border hover:bg-stone-200 text-forest-deep dark:text-gold text-xs sm:text-sm font-bold transition-all shadow-xs flex items-center gap-1.5"
          title={isEnglish ? 'Select Book & Chapter' : 'પુસ્તક પસંદ કરો'}
        >
          <List className="w-4 h-4 text-gold" />
          <span className="hidden sm:inline">{isEnglish ? 'All Books' : 'પુસ્તકો'}</span>
        </button>

        <button
          onClick={handleNextChapter}
          className="flex-1 py-3 px-3 sm:px-4 rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border hover:bg-forest hover:text-ivory dark:hover:bg-forest-light text-forest-deep dark:text-ivory text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-xs group"
        >
          <span className="truncate">{isEnglish ? 'Next Chapter' : 'આગળનો અધ્યાય'}</span>
          <ChevronRight className="w-4 h-4 text-gold group-hover:text-ivory transition-colors" />
        </button>
      </div>

      {/* Floating Verse Action Toolbar */}
      <VerseActionToolbar
        book={currentBook}
        chapter={currentChapter}
        selectedVerses={selectedVerses}
        onClearSelection={() => setSelectedVerses([])}
        onOpenNoteModal={(verse) => setNoteModalVerse(verse)}
      />

      {/* Book & Chapter Selector Modal */}
      <BookSelectorModal
        isOpen={isBookModalOpen}
        onClose={() => setIsBookModalOpen(false)}
        currentBookId={currentBook?.id}
        currentChapter={currentChapter}
        onSelectBookAndChapter={handleSelectBookAndChapter}
      />

      {/* Verse Note Modal */}
      {/* Verse Note Modal */}
      <VerseNoteModal
        isOpen={!!noteModalVerse}
        onClose={() => setNoteModalVerse(null)}
        verse={noteModalVerse}
        book={currentBook}
        chapter={currentChapter}
      />
    </div>
  );
};

