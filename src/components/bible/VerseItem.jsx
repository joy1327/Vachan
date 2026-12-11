import React from 'react';
import { Bookmark, FileText, Volume2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const VerseItem = ({
  verse,
  isSelected,
  onToggleSelect,
  highlightColor,
  hasBookmark,
  hasNote,
  isSpeaking = false,
  fontSizeClass = 'reader-size-base',
  lineSpacingClass = 'leading-relaxed',
}) => {
  const { t } = useLanguage();
  // Highlight background styles
  const getHighlightClass = () => {
    if (!highlightColor) return '';
    switch (highlightColor) {
      case 'gold':
        return 'highlight-gold rounded px-1.5 py-0.5';
      case 'sage':
        return 'highlight-sage rounded px-1.5 py-0.5';
      case 'rose':
        return 'highlight-rose rounded px-1.5 py-0.5';
      case 'blue':
        return 'highlight-blue rounded px-1.5 py-0.5';
      default:
        return '';
    }
  };

  return (
    <div
      onClick={onToggleSelect}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onToggleSelect();
        }
      }}
      className={`group relative p-3 sm:p-4 rounded-2xl transition-all cursor-pointer border ${
        isSpeaking
          ? 'bg-gold/15 dark:bg-forest/50 border-gold shadow-sm ring-2 ring-gold/70'
          : isSelected
          ? 'bg-gold/10 dark:bg-forest/35 border-gold/80 dark:border-gold/80 shadow-xs'
          : 'bg-transparent border-transparent hover:border-stone-200/80 dark:hover:border-darkBg-border hover:bg-stone-50/80 dark:hover:bg-darkBg/50'
      }`}
    >
      <div className="flex items-start gap-3 sm:gap-3.5">
        {/* Verse Number & Status Indicators */}
        <div className="flex flex-col items-center gap-1 flex-shrink-0 pt-0.5">
          <span
            className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg text-xs font-bold font-sans flex items-center justify-center transition-all ${
              isSpeaking
                ? 'bg-gold text-forest-deep shadow-xs animate-pulse'
                : isSelected
                ? 'bg-forest text-gold dark:bg-gold dark:text-forest-deep shadow-xs'
                : 'text-vachanText-secondary dark:text-darkBg-muted group-hover:text-forest dark:group-hover:text-gold group-hover:bg-stone-200/50 dark:group-hover:bg-darkBg'
            }`}
          >
            {isSpeaking ? <Volume2 className="w-3.5 h-3.5" aria-hidden="true" /> : verse.verse}
          </span>

          <div className="flex items-center gap-0.5">
            {hasBookmark && (
              <span title={t('reader.bookmarkedTooltip')} aria-label={t('reader.bookmarkedTooltip')}>
                <Bookmark className="w-3 h-3 text-gold fill-gold" aria-hidden="true" />
              </span>
            )}
            {hasNote && (
              <span title={t('reader.noteAttachedTooltip')} aria-label={t('reader.noteAttachedTooltip')}>
                <FileText className="w-3 h-3 text-forest dark:text-gold" aria-hidden="true" />
              </span>
            )}
          </div>
        </div>

        {/* Verse Scripture Text */}
        <div className="flex-1 min-w-0">
          <p
            className={`font-gujarati text-vachanText-main dark:text-gray-100 ${fontSizeClass} ${lineSpacingClass} ${getHighlightClass()}`}
          >
            {verse.text}
          </p>

          {/* Quick Note preview if present */}
          {hasNote && hasNote.note && (
            <div className="mt-2 text-xs font-gujarati bg-stone-50 dark:bg-darkBg text-vachanText-body dark:text-gray-300 p-2.5 rounded-xl border border-stone-200/70 dark:border-darkBg-border border-l-3 border-l-gold flex items-center gap-2 shadow-2xs">
              <span className="font-bold text-gold">{t('common.noteLabel')}</span>
              <span className="truncate">{hasNote.note}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
