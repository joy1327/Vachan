import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Copy, Share2, Bookmark, BookmarkCheck, ArrowRight, Sun } from 'lucide-react';
import { useBible } from '../../context/BibleContext';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../context/LanguageContext';
import { copyToClipboard, shareContent } from '../../utils/shareUtils';

export const DailyVerseCard = ({ verseData, showReflection = true, className = '' }) => {
  const { toggleBookmark, isBookmarked } = useBible();
  const { addToast } = useToast();
  const { isEnglish } = useLanguage();

  if (!verseData) return null;

  const bookmarked = isBookmarked(verseData.bookId, verseData.chapter, verseData.verse);
  const fullText = `"${verseData.text}"\n— ${verseData.reference} (${isEnglish ? 'Vachan | Holy Bible' : 'વચન | પવિત્ર બાઇબલ'})`;

  const handleCopy = async () => {
    const copied = await copyToClipboard(fullText);
    if (copied) {
      addToast(isEnglish ? 'Verse copied to clipboard!' : 'આજનું વચન કોપી કરવામાં આવ્યું!', 'success');
    } else {
      addToast(isEnglish ? 'Unable to copy' : 'કોપી કરવામાં અસમર્થ', 'error');
    }
  };

  const handleShare = async () => {
    const result = await shareContent({
      title: `વચન — ${verseData.reference}`,
      text: fullText,
      url: window.location.href,
    });
    if (result === 'copied') {
      addToast(isEnglish ? 'Verse copied to share!' : 'શેર કરવા માટે વચન કોપી થયું!', 'success');
    } else if (result === 'failed') {
      addToast(isEnglish ? 'Unable to copy' : 'કોપી કરવામાં અસમર્થ', 'error');
    }
  };

  const handleToggleBookmark = () => {
    toggleBookmark({
      bookId: verseData.bookId,
      bookName: verseData.bookName,
      chapter: verseData.chapter,
      verse: verseData.verse,
      text: verseData.text,
    });
  };

  return (
    <div
      className={`relative overflow-hidden rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-soft-lg p-6 sm:p-9 font-gujarati transition-all ${className}`}
    >
      {/* Subtle Top-Right Ambient Gold Accent */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-br from-gold/15 to-transparent rounded-full blur-3xl pointer-events-none -mr-16 -mt-16" />

      {/* Top Header Badge & Action Icons */}
      <div className="flex items-center justify-between mb-6 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest/10 dark:bg-forest-light/40 border border-forest/15 dark:border-gold/30 text-forest dark:text-gold text-xs font-bold tracking-wide">
          <Sun className="w-3.5 h-3.5 text-gold animate-spin-slow" />
          <span>{isEnglish ? 'Verse of the Day' : 'આજનું વચન • Daily Verse'}</span>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleCopy}
            className="w-9 h-9 rounded-xl text-vachanText-body dark:text-gray-300 hover:text-forest dark:hover:text-gold bg-slate-50 dark:bg-darkBg border border-slate-200/70 dark:border-darkBg-border transition-all flex items-center justify-center shadow-2xs"
            title={isEnglish ? 'Copy verse' : 'કલમ કોપી કરો'}
            aria-label="Copy verse"
          >
            <Copy className="w-4 h-4" />
          </button>
          <button
            onClick={handleShare}
            className="w-9 h-9 rounded-xl text-vachanText-body dark:text-gray-300 hover:text-forest dark:hover:text-gold bg-slate-50 dark:bg-darkBg border border-slate-200/70 dark:border-darkBg-border transition-all flex items-center justify-center shadow-2xs"
            title={isEnglish ? 'Share verse' : 'કલમ શેર કરો'}
            aria-label="Share verse"
          >
            <Share2 className="w-4 h-4" />
          </button>
          <button
            onClick={handleToggleBookmark}
            className={`w-9 h-9 rounded-xl border transition-all flex items-center justify-center shadow-2xs ${
              bookmarked
                ? 'bg-gold/15 text-gold border-gold/40'
                : 'text-vachanText-body dark:text-gray-300 hover:text-forest dark:hover:text-gold bg-slate-50 dark:bg-darkBg border-slate-200/70 dark:border-darkBg-border'
            }`}
            title={isEnglish ? 'Bookmark verse' : 'બુકમાર્ક કરો'}
            aria-label="Bookmark verse"
          >
            {bookmarked ? (
              <BookmarkCheck className="w-4 h-4 fill-gold text-gold" />
            ) : (
              <Bookmark className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Scripture Quote */}
      <blockquote className="relative z-10 text-xl sm:text-2xl lg:text-3xl font-bold text-forest-deep dark:text-ivory leading-relaxed sm:leading-relaxed mb-6 font-gujarati">
        “{verseData.text}”
      </blockquote>

      {/* Reference & Read Complete Chapter Link */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-3 pb-5 border-b border-stone-200/70 dark:border-darkBg-border">
        <span className="text-base font-bold text-forest dark:text-gold font-sans flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-gold" />
          {verseData.reference}
        </span>
        <Link
          to={`/read/${verseData.bookId}/${verseData.chapter}`}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-forest/10 dark:bg-darkBg text-forest dark:text-gold hover:bg-forest hover:text-ivory dark:hover:bg-forest-light text-xs font-bold transition-all group"
        >
          <span>{isEnglish ? 'Read Complete Chapter' : 'સંપૂર્ણ અધ્યાય વાંચો'}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Devotional Reflection */}
      {showReflection && verseData.devotional && (
        <div className="relative z-10 mt-5 p-4 sm:p-5 rounded-2xl bg-ivory/80 dark:bg-darkBg/60 border border-slate-200/70 dark:border-darkBg-border">
          <div className="text-xs uppercase tracking-wider font-sans font-extrabold text-gold-dark dark:text-gold mb-2 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isEnglish ? 'Spiritual Reflection' : 'આત્મિક મનન (Devotional Reflection)'}</span>
          </div>
          <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-300 leading-relaxed font-gujarati">
            {verseData.devotional}
          </p>
        </div>
      )}
    </div>
  );
};
