import React from 'react';
import {
  Book,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Volume2,
  Moon,
  Sun,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useBible } from '../../context/BibleContext';
import { useLanguage } from '../../context/LanguageContext';

export const ReaderControls = ({
  book,
  chapter,
  onOpenBookSelector,
  onPrevChapter,
  onNextChapter,
  hasPrev,
  hasNext,
  isFocusMode = false,
  onToggleFocusMode,
}) => {
  const { fontSize, setFontSize, isDark, toggleTheme } = useTheme();
  const { playChapterAudio } = useBible();
  const { isEnglish, language } = useLanguage();

  const fontSizes = [
    { id: 'sm', label: 'A-', title: isEnglish ? 'Small text' : 'નાના અક્ષરો' },
    { id: 'base', label: 'A', title: isEnglish ? 'Regular text' : 'સામાન્ય અક્ષરો' },
    { id: 'lg', label: 'A+', title: isEnglish ? 'Large text' : 'મોટા અક્ષરો' },
    { id: 'xl', label: 'A++', title: isEnglish ? 'Extra large text' : 'ખૂબ મોટા અક્ષરો' },
  ];

  const displayName = isEnglish ? book?.englishName : book?.name;

  return (
    <div className="sticky top-16 z-30 bg-white/95 dark:bg-darkBg-card/95 backdrop-blur-md border border-stone-200/80 dark:border-darkBg-border py-2.5 px-3 sm:px-4 mb-5 rounded-2xl shadow-xs transition-all font-gujarati">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        {/* Top/Left: Book / Chapter selector & Navigation */}
        <div className="flex items-center justify-between sm:justify-start gap-1.5 sm:gap-2 w-full sm:w-auto">
          {/* Prev Chapter */}
          <button
            type="button"
            onClick={onPrevChapter}
            disabled={!hasPrev}
            className="w-9 h-9 rounded-xl text-forest-deep dark:text-ivory bg-stone-50 dark:bg-darkBg hover:bg-stone-100 dark:hover:bg-darkBg-surface disabled:opacity-30 disabled:pointer-events-none transition-colors border border-stone-200/70 dark:border-darkBg-border flex items-center justify-center shadow-2xs shrink-0"
            title={isEnglish ? 'Previous Chapter' : 'પાછલો અધ્યાય'}
            aria-label="Previous Chapter"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Book / Chapter Button with Chevron */}
          <button
            type="button"
            onClick={onOpenBookSelector}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-forest dark:bg-forest-light text-ivory hover:brightness-110 transition-all shadow-xs font-bold text-xs sm:text-sm group border border-gold/30 min-w-0"
            title={isEnglish ? 'Select Book & Chapter' : 'પુસ્તક અને અધ્યાય પસંદ કરો'}
          >
            <Book className="w-3.5 h-3.5 text-gold group-hover:scale-110 transition-transform shrink-0" />
            <span className="truncate">
              {displayName} — {isEnglish ? `Ch. ${chapter}` : `અધ્યાય ${chapter}`}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-gold opacity-80 shrink-0" />
          </button>

          {/* Next Chapter */}
          <button
            type="button"
            onClick={onNextChapter}
            disabled={!hasNext}
            className="w-9 h-9 rounded-xl text-forest-deep dark:text-ivory bg-stone-50 dark:bg-darkBg hover:bg-stone-100 dark:hover:bg-darkBg-surface disabled:opacity-30 disabled:pointer-events-none transition-colors border border-stone-200/70 dark:border-darkBg-border flex items-center justify-center shadow-2xs shrink-0"
            title={isEnglish ? 'Next Chapter' : 'આગળનો અધ્યાય'}
            aria-label="Next Chapter"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom/Right: Audio Listen Button, Font size, Focus Mode, Theme */}
        <div className="flex items-center justify-between sm:justify-end gap-1.5 sm:gap-2 w-full sm:w-auto">
          {/* Audio Play Button */}
          <button
            type="button"
            onClick={() => playChapterAudio(book?.id, displayName, chapter, 1, language)}
            className="flex items-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-xl bg-gold/15 hover:bg-gold hover:text-forest-deep text-gold-dark dark:text-gold transition-all text-xs font-bold border border-gold/40 shadow-2xs shrink-0"
            title={isEnglish ? 'Listen to Chapter Audio' : 'આ અધ્યાય સાંભળો (Listen Audio)'}
          >
            <Volume2 className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{isEnglish ? 'Listen' : 'સાંભળો'}</span>
          </button>

          <div className="flex items-center gap-1.5">

          {/* Font Size Stepper */}
          <div className="flex items-center bg-stone-100 dark:bg-darkBg p-0.5 rounded-xl border border-stone-200/70 dark:border-darkBg-border shadow-2xs">
            {fontSizes.map((f) => (
              <button
                key={f.id}
                onClick={() => setFontSize(f.id)}
                className={`px-2 py-0.5 sm:py-1 rounded-lg text-xs font-bold font-sans transition-all ${
                  fontSize === f.id
                    ? 'bg-forest text-gold dark:bg-forest-light dark:text-ivory shadow-xs'
                    : 'text-vachanText-body dark:text-gray-400 hover:text-forest'
                }`}
                title={f.title}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Focus Mode Toggle */}
          {onToggleFocusMode && (
            <button
              onClick={onToggleFocusMode}
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl border transition-all flex items-center justify-center shadow-2xs ${
                isFocusMode
                  ? 'bg-gold text-forest-deep border-gold font-bold shadow-sm'
                  : 'bg-stone-50 dark:bg-darkBg text-vachanText-body dark:text-gray-300 border-stone-200/70 dark:border-darkBg-border hover:text-forest'
              }`}
              title={
                isFocusMode
                  ? isEnglish ? 'Exit Focus Mode' : 'સામાન્ય મોડ'
                  : isEnglish ? 'Distraction-free Reading' : 'ધ્યાન કેન્દ્રિત વાંચન મોડ (Focus Mode)'
              }
              aria-label="Toggle Focus Mode"
            >
              {isFocusMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
          )}

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl text-vachanText-body dark:text-gold bg-stone-50 dark:bg-darkBg hover:bg-stone-100 dark:hover:bg-darkBg-surface transition-colors border border-stone-200/70 dark:border-darkBg-border flex items-center justify-center shadow-2xs"
            title={isDark ? (isEnglish ? 'Light Mode' : 'પ્રકાશ મોડ') : (isEnglish ? 'Dark Mode' : 'અંધકાર મોડ')}
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun className="w-3.5 h-3.5 text-gold" /> : <Moon className="w-3.5 h-3.5 text-forest" />}
          </button>
          </div>
        </div>
      </div>
    </div>
  );
};
