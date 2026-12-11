import React from 'react';
import { createPortal } from 'react-dom';
import { Copy, Share2, Bookmark, BookmarkCheck, FileText, X, Palette } from 'lucide-react';
import { useBible } from '../../context/BibleContext';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../context/LanguageContext';
import { copyToClipboard, shareContent } from '../../utils/shareUtils';

export const VerseActionToolbar = ({
  book,
  chapter,
  selectedVerses,
  onClearSelection,
  onOpenNoteModal,
}) => {
  const { toggleBookmark, isBookmarked, setVerseHighlight, audioState } = useBible();
  const { addToast } = useToast();
  const { isEnglish, t, formatNumber } = useLanguage();

  if (!selectedVerses || selectedVerses.length === 0) return null;

  // Build clean reference and combined text
  const sortedVerses = [...selectedVerses].sort((a, b) => a.verse - b.verse);
  const displayName = isEnglish ? book?.englishName : book?.name;
  const verseRefStr =
    sortedVerses.length === 1
      ? `${displayName} ${chapter}:${sortedVerses[0].verse}`
      : `${displayName} ${chapter}:${sortedVerses[0].verse}-${sortedVerses[sortedVerses.length - 1].verse}`;

  const combinedText = sortedVerses.map((v) => `${v.verse}. ${v.text}`).join('\n');
  const fullShareText = `"${combinedText}"\n— ${verseRefStr} (${t('dailyVerse.appSignature')})`;

  // Copy handler
  const handleCopy = async () => {
    const copied = await copyToClipboard(fullShareText);
    if (copied) {
      addToast(t('toasts.verseCopied'), 'success');
    } else {
      addToast(t('toasts.verseCopyFailed'), 'error');
    }
  };

  // Share handler
  const handleShare = async () => {
    const result = await shareContent({
      title: t('dailyVerse.shareTitle', { reference: verseRefStr }),
      text: fullShareText,
      url: window.location.href,
    });
    if (result === 'copied') {
      addToast(t('toasts.verseCopiedForShare'), 'success');
    } else if (result === 'failed') {
      addToast(t('toasts.shareFailed'), 'error');
    }
  };

  // Bookmark handler for selected verses
  const isFirstBookmarked = isBookmarked(book?.id, chapter, sortedVerses[0].verse);

  const handleToggleBookmark = () => {
    sortedVerses.forEach((v) => {
      toggleBookmark({
        bookId: book?.id,
        bookName: displayName,
        chapter,
        verse: v.verse,
        text: v.text,
      });
    });
  };

  // Highlight color choices
  const colors = [
    { name: 'gold', labelKey: 'reader.colorGold', bg: 'bg-[#C6A15B]' },
    { name: 'sage', labelKey: 'reader.colorSage', bg: 'bg-[#6E987B]' },
    { name: 'rose', labelKey: 'reader.colorRose', bg: 'bg-[#F472B6]' },
    { name: 'blue', labelKey: 'reader.colorBlue', bg: 'bg-[#38BDF8]' },
    { name: null, labelKey: null, bg: 'bg-transparent border border-white/50' }, // Clear
  ];

  const handleHighlight = (color) => {
    sortedVerses.forEach((v) => {
      setVerseHighlight(book?.id, chapter, v.verse, color);
    });
  };

  return createPortal(
    <div
      className={`fixed left-1/2 -translate-x-1/2 z-[45] max-w-xl w-[94%] sm:w-auto animate-fade-in font-gujarati transition-all ${
        audioState?.isAudioBarVisible
          ? 'bottom-[13.5rem] sm:bottom-[10.5rem] lg:bottom-24'
          : 'bottom-[4.5rem] lg:bottom-8'
      }`}
    >
      <div className="bg-forest-deep/95 dark:bg-darkBg/95 backdrop-blur-xl text-ivory rounded-2xl shadow-2xl border border-gold/50 p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        {/* Reference Tag + Mobile Close Row */}
        <div className="flex items-center justify-between gap-2 px-1 sm:pl-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xs font-bold text-gold font-sans truncate bg-forest/80 px-2.5 py-1 rounded-lg border border-gold/30">
              {verseRefStr}
            </span>
            <span className="text-xs text-ivory/70 hidden md:inline">
              ({t('reader.selectedCount', { count: formatNumber(sortedVerses.length) })})
            </span>
          </div>
          <button
            type="button"
            onClick={onClearSelection}
            className="sm:hidden p-1.5 rounded-xl text-ivory/70 hover:text-red-400 hover:bg-forest transition-colors"
            title={t('reader.clearSelection')}
            aria-label={t('reader.clearSelection')}
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Action Buttons Row */}
        <div className="flex items-center justify-between sm:justify-start gap-1 sm:gap-1.5 flex-wrap">
          <div className="flex items-center gap-1">
            {/* Copy */}
            <button
              type="button"
              onClick={handleCopy}
              className="p-2 rounded-xl hover:bg-forest text-ivory hover:text-gold transition-colors flex items-center gap-1.5 text-xs font-semibold"
              title={t('common.copy')}
              aria-label={t('common.copy')}
            >
              <Copy className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">{t('reader.copyShort')}</span>
            </button>

            {/* Share */}
            <button
              type="button"
              onClick={handleShare}
              className="p-2 rounded-xl hover:bg-forest text-ivory hover:text-gold transition-colors flex items-center gap-1.5 text-xs font-semibold"
              title={t('common.share')}
              aria-label={t('common.share')}
            >
              <Share2 className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">{t('reader.shareShort')}</span>
            </button>

            {/* Bookmark */}
            <button
              type="button"
              onClick={handleToggleBookmark}
              aria-pressed={isFirstBookmarked}
              className={`p-2 min-h-[38px] rounded-xl hover:bg-forest transition-colors flex items-center gap-1.5 text-xs font-semibold ${
                isFirstBookmarked ? 'text-gold' : 'text-ivory'
              }`}
              title={isFirstBookmarked ? t('common.removeBookmark') : t('common.bookmark')}
              aria-label={isFirstBookmarked ? t('common.removeBookmark') : t('common.bookmark')}
            >
              {isFirstBookmarked ? (
                <BookmarkCheck className="w-4 h-4 text-gold fill-gold" aria-hidden="true" />
              ) : (
                <Bookmark className="w-4 h-4" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{t('reader.saveShort')}</span>
            </button>

            {/* Note */}
            <button
              type="button"
              onClick={() => onOpenNoteModal(sortedVerses[0])}
              className="p-2 min-h-[38px] rounded-xl hover:bg-forest text-ivory hover:text-gold transition-colors flex items-center gap-1.5 text-xs font-semibold"
              title={t('reader.addNote')}
              aria-label={t('reader.addNote')}
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">{t('reader.noteShort')}</span>
            </button>
          </div>

          {/* Highlight Color Picker */}
          <div className="flex items-center gap-1.5 pl-2 border-l border-white/20" role="group" aria-label={t('reader.highlightColors')}>
            {colors.map((c, i) => {
              const colorLabel = c.labelKey
                ? t('reader.highlightColor', { color: t(c.labelKey) })
                : t('reader.clearHighlight');
              return (
                <button
                  type="button"
                  key={i}
                  onClick={() => handleHighlight(c.name)}
                  className={`w-7 h-7 rounded-full ${c.bg} hover:scale-110 transition-transform active:scale-95 shadow-xs`}
                  title={colorLabel}
                  aria-label={colorLabel}
                />
              );
            })}
          </div>

          {/* Desktop Close / Dismiss */}
          <button
            type="button"
            onClick={onClearSelection}
            className="hidden sm:inline-flex p-1.5 rounded-xl text-ivory/60 hover:text-red-400 hover:bg-forest transition-colors ml-1"
            title={t('reader.clearSelection')}
            aria-label={t('reader.clearSelection')}
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
