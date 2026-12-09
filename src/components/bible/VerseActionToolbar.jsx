import React from 'react';
import { createPortal } from 'react-dom';
import { Copy, Share2, Bookmark, BookmarkCheck, FileText, X, Palette } from 'lucide-react';
import { useBible } from '../../context/BibleContext';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../context/LanguageContext';

export const VerseActionToolbar = ({
  book,
  chapter,
  selectedVerses,
  onClearSelection,
  onOpenNoteModal,
}) => {
  const { toggleBookmark, isBookmarked, setVerseHighlight } = useBible();
  const { addToast } = useToast();
  const { isEnglish } = useLanguage();

  if (!selectedVerses || selectedVerses.length === 0) return null;

  // Build clean reference and combined text
  const sortedVerses = [...selectedVerses].sort((a, b) => a.verse - b.verse);
  const displayName = isEnglish ? book?.englishName : book?.name;
  const verseRefStr =
    sortedVerses.length === 1
      ? `${displayName} ${chapter}:${sortedVerses[0].verse}`
      : `${displayName} ${chapter}:${sortedVerses[0].verse}-${sortedVerses[sortedVerses.length - 1].verse}`;

  const combinedText = sortedVerses.map((v) => `${v.verse}. ${v.text}`).join('\n');
  const fullShareText = `"${combinedText}"\n— ${verseRefStr} (${isEnglish ? 'Vachan | Holy Bible' : 'વચન | પવિત્ર બાઇબલ'})`;

  // Copy handler
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullShareText);
      addToast(isEnglish ? 'Verse copied to clipboard!' : 'કલમ ક્લિપબોર્ડ પર કોપી થઈ ગઈ!', 'success');
    } catch (e) {
      addToast(isEnglish ? 'Unable to copy' : 'કોપી કરવામાં અસમર્થ', 'error');
    }
  };

  // Share handler
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `વચન — ${verseRefStr}`,
          text: fullShareText,
          url: window.location.href,
        });
      } catch (err) {
        // user cancelled or share failed
      }
    } else {
      handleCopy();
      addToast(isEnglish ? 'Copied to clipboard for sharing' : 'શેરિંગ બ્રાઉઝરમાં અસમર્થ, કલમ કોપી કરવામાં આવી છે', 'info');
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
    addToast(
      isFirstBookmarked
        ? (isEnglish ? 'Bookmark removed' : 'બુકમાર્ક દૂર કર્યો')
        : (isEnglish ? 'Verse bookmarked!' : 'કલમ સાચવવામાં આવી!'),
      'success'
    );
  };

  // Highlight color choices
  const colors = [
    { name: 'gold', bg: 'bg-[#C6A15B]' },
    { name: 'sage', bg: 'bg-[#6E987B]' },
    { name: 'rose', bg: 'bg-[#F472B6]' },
    { name: 'blue', bg: 'bg-[#38BDF8]' },
    { name: null, bg: 'bg-transparent border border-white/50' }, // Clear
  ];

  const handleHighlight = (color) => {
    sortedVerses.forEach((v) => {
      setVerseHighlight(book?.id, chapter, v.verse, color);
    });
    addToast(color ? (isEnglish ? 'Highlighted!' : 'હાઇલાઇટ થયું!') : (isEnglish ? 'Highlight cleared' : 'હાઇલાઇટ રદ થયું'), 'info');
  };

  return createPortal(
    <div className="fixed bottom-20 lg:bottom-8 left-1/2 -translate-x-1/2 z-40 max-w-xl w-[94%] sm:w-auto animate-fade-in font-gujarati">
      <div className="bg-[#102A43]/95 dark:bg-[#070F1E]/95 backdrop-blur-xl text-ivory rounded-2xl shadow-2xl border border-gold/50 p-2 sm:p-2.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2">
        {/* Reference Tag */}
        <div className="flex items-center gap-2 pl-2">
          <span className="text-xs font-bold text-gold font-sans whitespace-nowrap bg-forest/80 px-2.5 py-1 rounded-lg border border-gold/30">
            {verseRefStr}
          </span>
          <span className="text-xs text-ivory/70 hidden md:inline">
            ({sortedVerses.length} {isEnglish ? 'selected' : 'પસંદ કરેલ'})
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1 sm:gap-1.5 flex-wrap">
          {/* Copy */}
          <button
            onClick={handleCopy}
            className="p-2 rounded-xl hover:bg-forest text-ivory hover:text-gold transition-colors flex items-center gap-1.5 text-xs font-semibold"
            title={isEnglish ? 'Copy' : 'કોપી'}
          >
            <Copy className="w-4 h-4" />
            <span className="hidden sm:inline">{isEnglish ? 'Copy' : 'કોપી'}</span>
          </button>

          {/* Share */}
          <button
            onClick={handleShare}
            className="p-2 rounded-xl hover:bg-forest text-ivory hover:text-gold transition-colors flex items-center gap-1.5 text-xs font-semibold"
            title={isEnglish ? 'Share' : 'શેર'}
          >
            <Share2 className="w-4 h-4" />
            <span className="hidden sm:inline">{isEnglish ? 'Share' : 'શેર'}</span>
          </button>

          {/* Bookmark */}
          <button
            onClick={handleToggleBookmark}
            className={`p-2 rounded-xl hover:bg-forest transition-colors flex items-center gap-1.5 text-xs font-semibold ${
              isFirstBookmarked ? 'text-gold' : 'text-ivory'
            }`}
            title={isEnglish ? 'Bookmark' : 'સાચવો'}
          >
            {isFirstBookmarked ? (
              <BookmarkCheck className="w-4 h-4 text-gold fill-gold" />
            ) : (
              <Bookmark className="w-4 h-4" />
            )}
            <span className="hidden sm:inline">{isEnglish ? 'Save' : 'સાચવો'}</span>
          </button>

          {/* Note */}
          <button
            onClick={() => onOpenNoteModal(sortedVerses[0])}
            className="p-2 rounded-xl hover:bg-forest text-ivory hover:text-gold transition-colors flex items-center gap-1.5 text-xs font-semibold"
            title={isEnglish ? 'Add Note' : 'નોંધ ઉમેરો'}
          >
            <FileText className="w-4 h-4" />
            <span className="hidden sm:inline">{isEnglish ? 'Note' : 'નોંધ'}</span>
          </button>

          {/* Highlight Color Picker */}
          <div className="flex items-center gap-1.5 pl-1.5 border-l border-white/20">
            {colors.map((c, i) => (
              <button
                key={i}
                onClick={() => handleHighlight(c.name)}
                className={`w-5 h-5 rounded-full ${c.bg} hover:scale-115 transition-transform active:scale-95 shadow-xs`}
                title={c.name ? `${c.name} highlight` : 'Clear highlight'}
              />
            ))}
          </div>

          {/* Close / Dismiss */}
          <button
            onClick={onClearSelection}
            className="p-1.5 rounded-xl text-ivory/60 hover:text-red-400 hover:bg-forest transition-colors ml-1"
            title={isEnglish ? 'Clear Selection' : 'પસંદગી રદ કરો'}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
