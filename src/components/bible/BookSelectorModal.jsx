import React, { useState, useMemo, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  Search,
  X,
  Book,
  ChevronRight,
  ChevronLeft,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import { BIBLE_BOOKS } from '../../data/sampleBibleData';
import { useLanguage } from '../../context/LanguageContext';

export const BookSelectorModal = ({
  isOpen,
  onClose,
  currentBookId,
  currentChapter,
  onSelectBookAndChapter,
}) => {
  const { isEnglish, t, formatNumber } = useLanguage();
  const [activeTab, setActiveTab] = useState('ALL'); // 'ALL' | 'OT' | 'NT'
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileStep, setMobileStep] = useState('books'); // 'books' | 'chapters'
  const [selectedBook, setSelectedBook] = useState(
    () => BIBLE_BOOKS.find((b) => b.id === currentBookId) || BIBLE_BOOKS[42]
  );

  const chaptersPaneRef = useRef(null);
  const searchInputRef = useRef(null);

  // Sync selected book & reset mobile step whenever modal opens
  useEffect(() => {
    if (!isOpen) return;
    const found = BIBLE_BOOKS.find((b) => b.id === currentBookId);
    if (found) {
      setSelectedBook(found);
    }
    setMobileStep('books');
  }, [isOpen, currentBookId]);

  // Lock body scroll & handle Escape key while modal is open
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Filter books based on search & testament tab
  const filteredBooks = useMemo(() => {
    let list = BIBLE_BOOKS;
    if (activeTab === 'OT') list = list.filter((b) => b.testament === 'OT');
    if (activeTab === 'NT') list = list.filter((b) => b.testament === 'NT');

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (b) =>
          b.name.toLowerCase().includes(q) ||
          b.englishName.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q) ||
          (b.englishCategory && b.englishCategory.toLowerCase().includes(q))
      );
    }
    return list;
  }, [activeTab, searchQuery]);

  if (!isOpen) return null;

  const currentBookObj = BIBLE_BOOKS.find((b) => b.id === currentBookId);
  const activeBookName = isEnglish
    ? currentBookObj?.englishName
    : currentBookObj?.name;

  const handleSelectBook = (book) => {
    setSelectedBook(book);
    setMobileStep('chapters');
    if (chaptersPaneRef.current) {
      chaptersPaneRef.current.scrollTop = 0;
    }
  };

  const handleChooseChapter = (ch) => {
    onSelectBookAndChapter(selectedBook.id, ch);
    onClose();
  };

  const modalContent = (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-slate-950/75 backdrop-blur-sm animate-fade-in font-gujarati"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-selector-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-darkBg-card w-full max-w-4xl h-[90dvh] sm:h-[min(86dvh,680px)] rounded-t-3xl sm:rounded-3xl shadow-2xl border border-stone-200/80 dark:border-darkBg-border flex flex-col overflow-hidden animate-slide-up sm:animate-scale-up pb-safe"
      >
        {/* Top Modal Header */}
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-stone-200/80 dark:border-darkBg-border flex items-center justify-between gap-3 bg-ivory/70 dark:bg-darkBg-surface shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-forest dark:bg-forest-light text-gold flex items-center justify-center shadow-xs border border-gold/30 shrink-0">
              <Book className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <h2
                id="book-selector-title"
                className="text-base sm:text-lg font-bold text-forest-deep dark:text-ivory leading-tight truncate"
              >
                {t('reader.selectBookChapter')}
              </h2>
              <div className="flex items-center gap-2 text-[11px] sm:text-xs text-vachanText-secondary dark:text-gray-400 font-sans truncate">
                <span>
                  {t('reader.modalSubtitle')}
                </span>
                {activeBookName && (
                  <>
                    <span className="hidden xs:inline" aria-hidden="true">•</span>
                    <span className="hidden xs:inline-flex items-center gap-1 text-gold-dark dark:text-gold font-semibold">
                      <BookOpen className="w-3 h-3" aria-hidden="true" />
                      {activeBookName} {currentChapter}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl text-vachanText-secondary hover:text-forest-deep dark:text-gray-400 dark:hover:text-ivory hover:bg-stone-200/70 dark:hover:bg-darkBg transition-colors flex items-center justify-center shrink-0"
            title={t('reader.closeSelector')}
            aria-label={t('reader.closeSelector')}
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Compact Search & Testament Filter Toolbar */}
        <div className="px-4 sm:px-6 py-3 border-b border-stone-200/80 dark:border-darkBg-border bg-white dark:bg-darkBg-card flex flex-col sm:flex-row sm:items-center gap-2.5 shrink-0">
          {/* Search Field */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-vachanText-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input
              ref={searchInputRef}
              type="text"
              placeholder={t('reader.searchBookPlaceholder')}
              aria-label={t('reader.searchBookPlaceholder')}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setMobileStep('books');
              }}
              className="w-full pl-9 pr-9 py-2.5 sm:py-2 rounded-xl border border-stone-200/80 dark:border-darkBg-border bg-stone-50 dark:bg-darkBg text-vachanText-main dark:text-white placeholder:text-vachanText-muted text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  searchInputRef.current?.focus();
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-vachanText-muted hover:text-forest-deep dark:hover:text-white"
                title={t('common.clearSearch')}
                aria-label={t('common.clearSearch')}
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Segmented Testament Tabs */}
          <div className="flex items-center bg-stone-100 dark:bg-darkBg p-1 rounded-xl border border-stone-200/70 dark:border-darkBg-border shrink-0 overflow-x-auto">
            {[
              { id: 'ALL', label: `${t('bible.booksTabAll')} (${formatNumber(66)})` },
              { id: 'OT', label: `${t('bible.booksTabOT')} (${formatNumber(39)})` },
              { id: 'NT', label: `${t('bible.booksTabNT')} (${formatNumber(27)})` },
            ].map((tab) => (
              <button
                type="button"
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setMobileStep('books');
                }}
                className={`flex-1 sm:flex-initial whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTab === tab.id
                    ? 'bg-forest text-ivory dark:bg-forest-light dark:text-ivory shadow-xs'
                    : 'text-vachanText-secondary dark:text-gray-400 hover:text-forest-deep dark:hover:text-gray-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Step Indicator Bar (Visible only on small screens) */}
        <div className="md:hidden px-4 py-2 border-b border-stone-200/70 dark:border-darkBg-border bg-stone-50 dark:bg-darkBg-surface flex items-center justify-between gap-2 shrink-0">
          {mobileStep === 'chapters' ? (
            <button
              type="button"
              onClick={() => setMobileStep('books')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-forest dark:text-gold py-1"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t('reader.backToBooks')}</span>
            </button>
          ) : (
            <span className="text-xs font-bold text-vachanText-secondary dark:text-gray-400">
              {t('reader.allBooks')} ({formatNumber(filteredBooks.length)})
            </span>
          )}

          {selectedBook && (
            <button
              type="button"
              onClick={() => setMobileStep(mobileStep === 'books' ? 'chapters' : 'books')}
              className="text-xs font-bold px-2.5 py-1 rounded-lg bg-gold/15 text-gold-dark dark:text-gold border border-gold/30 truncate max-w-[180px]"
            >
              {mobileStep === 'books'
                ? `${isEnglish ? selectedBook.englishName : selectedBook.name} →`
                : t('reader.backToBooks')}
            </button>
          )}
        </div>

        {/* Main 2-Pane Split Body */}
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 overflow-hidden">
          {/* Left Column: Books List (5 cols on desktop) */}
          <div
            className={`${
              mobileStep === 'books' ? 'flex' : 'hidden md:flex'
            } md:col-span-5 flex-col min-h-0 border-r border-stone-200/80 dark:border-darkBg-border bg-white dark:bg-darkBg-card`}
          >
            <div className="hidden md:flex items-center justify-between px-4 py-2.5 border-b border-stone-100 dark:border-darkBg-border/60 text-[11px] font-bold uppercase tracking-wider text-vachanText-muted dark:text-gray-400 shrink-0">
              <span>{t('bible.allBooks')}</span>
              <span>{formatNumber(filteredBooks.length)}</span>
            </div>

            <div className="flex-1 overflow-y-auto p-2.5 sm:p-3 space-y-1">
              {filteredBooks.length === 0 ? (
                <div className="py-12 px-4 text-center space-y-2">
                  <Sparkles className="w-6 h-6 text-gold/60 mx-auto" aria-hidden="true" />
                  <p className="text-sm font-semibold text-vachanText-secondary dark:text-gray-400">
                    {t('reader.noBooksMatched')}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveTab('ALL');
                    }}
                    className="text-xs font-bold text-gold hover:underline"
                  >
                    {t('common.reset')}
                  </button>
                </div>
              ) : (
                filteredBooks.map((book) => {
                  const isSelected = selectedBook?.id === book.id;
                  const isActiveReading = currentBookId === book.id;
                  const primaryBookName = isEnglish ? book.englishName : book.name;
                  const bookCategory = isEnglish ? (book.englishCategory || book.category) : book.category;
                  const testamentTag = isEnglish
                    ? book.testament
                    : (book.testament === 'OT' ? 'જૂ' : 'ન');

                  return (
                    <button
                      type="button"
                      key={book.id}
                      onClick={() => handleSelectBook(book)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl transition-all flex items-center justify-between gap-2 group ${
                        isSelected
                          ? 'bg-forest text-ivory dark:bg-forest-light shadow-xs'
                          : 'hover:bg-stone-100/90 dark:hover:bg-darkBg text-vachanText-main dark:text-gray-200'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`text-[10px] w-7 h-7 rounded-lg font-sans font-bold flex items-center justify-center shrink-0 ${
                            isSelected
                              ? 'bg-white/15 text-gold border border-gold/30'
                              : book.testament === 'OT'
                              ? 'bg-stone-100 text-forest-deep dark:bg-darkBg dark:text-gray-300 border border-stone-200/70 dark:border-darkBg-border'
                              : 'bg-gold/15 text-gold-dark dark:bg-gold/15 dark:text-gold border border-gold/30'
                          }`}
                          title={book.testament === 'OT' ? t('bible.ot') : t('bible.nt')}
                        >
                          {testamentTag}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-bold leading-snug truncate flex items-center gap-1.5">
                            <span className="truncate">{primaryBookName}</span>
                            {isActiveReading && (
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-gold shrink-0"
                                title={t('reader.currentlyReading')}
                              />
                            )}
                          </div>
                          <div
                            className={`text-[11px] font-sans truncate ${
                              isSelected
                                ? 'text-ivory/75'
                                : 'text-vachanText-muted dark:text-gray-400'
                            }`}
                          >
                            {bookCategory}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <span
                          className={`text-[11px] font-sans font-semibold px-2 py-0.5 rounded-md ${
                            isSelected
                              ? 'bg-white/15 text-ivory/90'
                              : 'bg-stone-100 dark:bg-darkBg text-vachanText-secondary dark:text-gray-400'
                          }`}
                        >
                          {formatNumber(book.chapters)}
                        </span>
                        <ChevronRight
                          className={`w-4 h-4 transition-transform group-hover:translate-x-0.5 ${
                            isSelected ? 'text-gold' : 'text-vachanText-muted/70'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Column: Chapters Grid (7 cols on desktop) */}
          <div
            ref={chaptersPaneRef}
            className={`${
              mobileStep === 'chapters' ? 'flex' : 'hidden md:flex'
            } md:col-span-7 flex-col min-h-0 overflow-y-auto bg-ivory/50 dark:bg-darkBg-surface`}
          >
            {selectedBook && (
              <>
                {/* Sticky Selected Book Header */}
                <div className="sticky top-0 z-10 px-4 sm:px-6 py-3.5 border-b border-stone-200/80 dark:border-darkBg-border bg-white/90 dark:bg-darkBg-surface/95 backdrop-blur-md flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg sm:text-xl font-bold text-forest-deep dark:text-ivory leading-tight truncate">
                        {isEnglish ? selectedBook.englishName : selectedBook.name}
                      </h3>
                      <span className="text-[10px] font-sans font-bold uppercase px-2 py-0.5 rounded-full bg-gold/15 text-gold-dark dark:text-gold border border-gold/30 shrink-0">
                        {selectedBook.testament === 'OT' ? t('bible.ot') : t('bible.nt')}
                      </span>
                    </div>
                    <p className="text-xs text-vachanText-secondary dark:text-gray-400 font-sans mt-0.5 truncate">
                      {isEnglish ? (selectedBook.englishCategory || selectedBook.category) : selectedBook.category} • {t('bible.chaptersCount', { count: formatNumber(selectedBook.chapters) })}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-xs font-bold text-forest-deep dark:text-ivory">
                      {t('bible.chaptersCount', { count: formatNumber(selectedBook.chapters) })}
                    </div>
                    <div className="text-[10px] text-vachanText-muted dark:text-gray-400">
                      {t('reader.selectChapterPrompt')}
                    </div>
                  </div>
                </div>

                {/* Chapters Number Grid */}
                <div className="p-4 sm:p-6">
                  <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-6 lg:grid-cols-7 gap-2 sm:gap-2.5">
                    {Array.from({ length: selectedBook.chapters }, (_, i) => i + 1).map((ch) => {
                      const isCurrentChap =
                        selectedBook.id === currentBookId && ch === Number(currentChapter);
                      const chapTitle = `${isEnglish ? selectedBook.englishName : selectedBook.name} — ${t('reader.shortChapter', { chapter: ch })}`;
                      return (
                        <button
                          type="button"
                          key={ch}
                          onClick={() => handleChooseChapter(ch)}
                          className={`h-10 sm:h-11 rounded-xl font-bold text-sm font-sans transition-all flex items-center justify-center ${
                            isCurrentChap
                              ? 'bg-gradient-to-br from-gold to-gold-dark text-forest-deep font-extrabold ring-2 ring-forest dark:ring-gold shadow-md scale-[1.03]'
                              : 'bg-white dark:bg-darkBg hover:bg-forest hover:text-ivory dark:hover:bg-forest-light text-forest-deep dark:text-gray-200 border border-stone-200/80 dark:border-darkBg-border shadow-2xs active:scale-95'
                          }`}
                          title={chapTitle}
                          aria-label={chapTitle}
                        >
                          {ch}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};
