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
  const { isEnglish, language, t } = useLanguage();

  const fontSizes = [
    { id: 'sm', label: 'A-', title: t('reader.fontSmall') },
    { id: 'base', label: 'A', title: t('reader.fontBase') },
    { id: 'lg', label: 'A+', title: t('reader.fontLarge') },
    { id: 'xl', label: 'A++', title: t('reader.fontXl') },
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
            title={t('reader.prevChapter')}
            aria-label={t('reader.prevChapter')}
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          {/* Book / Chapter Button with Chevron */}
          <button
            type="button"
            onClick={onOpenBookSelector}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-forest dark:bg-forest-light text-ivory hover:brightness-110 transition-all shadow-xs font-bold text-xs sm:text-sm group border border-gold/30 min-w-0"
            title={t('reader.selectBookChapter')}
          >
            <Book className="w-3.5 h-3.5 text-gold group-hover:scale-110 transition-transform shrink-0" aria-hidden="true" />
            <span className="truncate">
              {displayName} — {t('reader.shortChapter', { chapter })}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-gold opacity-80 shrink-0" aria-hidden="true" />
          </button>

          {/* Next Chapter */}
          <button
            type="button"
            onClick={onNextChapter}
            disabled={!hasNext}
            className="w-9 h-9 rounded-xl text-forest-deep dark:text-ivory bg-stone-50 dark:bg-darkBg hover:bg-stone-100 dark:hover:bg-darkBg-surface disabled:opacity-30 disabled:pointer-events-none transition-colors border border-stone-200/70 dark:border-darkBg-border flex items-center justify-center shadow-2xs shrink-0"
            title={t('reader.nextChapter')}
            aria-label={t('reader.nextChapter')}
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Bottom/Right: Audio Listen Button, Font size, Focus Mode, Theme */}
        <div className="flex flex-wrap items-center justify-between sm:justify-end gap-1.5 sm:gap-2 w-full sm:w-auto">
          {/* Audio Play Button */}
          <button
            type="button"
            onClick={() => playChapterAudio(book?.id, displayName, chapter, 1, language)}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 min-h-[38px] rounded-xl bg-gold/15 hover:bg-gold hover:text-forest-deep text-forest-deep dark:text-gold transition-all text-xs font-bold border border-gold/40 shadow-2xs shrink-0"
            title={t('reader.listenTooltip')}
          >
            <Volume2 className="w-3.5 h-3.5 flex-shrink-0 text-gold-dark dark:text-gold" aria-hidden="true" />
            <span>{t('reader.listen')}</span>
          </button>

          <div className="flex items-center gap-1 sm:gap-1.5">

          {/* Font Size Stepper */}
          <div
            role="group"
            aria-label={t('reader.fontSizeLabel')}
            className="flex items-center bg-stone-100 dark:bg-darkBg p-0.5 rounded-xl border border-stone-200/70 dark:border-darkBg-border shadow-2xs"
          >
            {fontSizes.map((f) => (
              <button
                type="button"
                key={f.id}
                onClick={() => setFontSize(f.id)}
                aria-pressed={fontSize === f.id}
                aria-label={f.title}
                className={`px-1.5 sm:px-2.5 py-1.5 rounded-lg text-xs font-bold font-sans transition-all ${
                  fontSize === f.id
                    ? 'bg-forest text-gold dark:bg-forest-light dark:text-ivory shadow-xs'
                    : 'text-vachanText-body dark:text-darkBg-muted hover:text-forest dark:hover:text-gold'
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
              type="button"
              onClick={onToggleFocusMode}
              aria-pressed={isFocusMode}
              className={`w-9 h-9 rounded-xl border transition-all flex items-center justify-center shadow-2xs ${
                isFocusMode
                  ? 'bg-gold text-forest-deep border-gold font-bold shadow-sm'
                  : 'bg-stone-50 dark:bg-darkBg text-vachanText-body dark:text-gray-300 border-stone-200/70 dark:border-darkBg-border hover:text-forest dark:hover:text-gold'
              }`}
              title={isFocusMode ? t('reader.focusExit') : t('reader.focusEnter')}
              aria-label={t('reader.focusLabel')}
            >
              {isFocusMode ? <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" /> : <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />}
            </button>
          )}

          {/* Theme toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="w-9 h-9 rounded-xl text-vachanText-body dark:text-gold bg-stone-50 dark:bg-darkBg hover:bg-stone-100 dark:hover:bg-darkBg-surface transition-colors border border-stone-200/70 dark:border-darkBg-border flex items-center justify-center shadow-2xs"
            title={isDark ? t('theme.lightMode') : t('theme.darkMode')}
            aria-label={isDark ? t('theme.switchToLight') : t('theme.switchToDark')}
          >
            {isDark ? <Sun className="w-3.5 h-3.5 text-gold" aria-hidden="true" /> : <Moon className="w-3.5 h-3.5 text-forest" aria-hidden="true" />}
          </button>
          </div>
        </div>
      </div>
    </div>
  );
};
