import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Copy, Check, Share2, Bookmark, BookmarkCheck, ArrowRight, Sun, MessageCircle } from 'lucide-react';
import { useBible } from '../../context/BibleContext';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../context/LanguageContext';
import { copyToClipboard, shareContent, getWhatsAppShareUrl } from '../../utils/shareUtils';

export const DailyVerseCard = ({ verseData, showReflection = true, className = '' }) => {
  const { toggleBookmark, isBookmarked } = useBible();
  const { addToast } = useToast();
  const { t } = useLanguage();
  const [copiedJustNow, setCopiedJustNow] = useState(false);

  if (!verseData) return null;

  const bookmarked = isBookmarked(verseData.bookId, verseData.chapter, verseData.verse);
  const fullText = `"${verseData.text}"\n— ${verseData.reference} (${t('dailyVerse.appSignature')})`;

  const handleCopy = async () => {
    const copied = await copyToClipboard(fullText);
    if (copied) {
      setCopiedJustNow(true);
      setTimeout(() => setCopiedJustNow(false), 1800);
      addToast(t('toasts.verseCopied'), 'success');
    } else {
      addToast(t('toasts.verseCopyFailed'), 'error');
    }
  };

  const handleShare = async () => {
    const result = await shareContent({
      title: t('dailyVerse.shareTitle', { reference: verseData.reference }),
      text: fullText,
      url: window.location.href,
    });
    if (result === 'copied') {
      addToast(t('toasts.verseCopiedForShare'), 'success');
    } else if (result === 'failed') {
      addToast(t('toasts.shareFailed'), 'error');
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
      <div className="flex flex-wrap items-center justify-between gap-2.5 mb-6 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest/10 dark:bg-forest-light/40 border border-forest/15 dark:border-gold/30 text-forest dark:text-gold text-xs font-bold tracking-wide whitespace-nowrap">
          <Sun className="w-3.5 h-3.5 text-gold animate-spin-slow flex-shrink-0" aria-hidden="true" />
          <span>{t('dailyVerse.cardBadge')}</span>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopy}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl text-vachanText-body dark:text-gray-300 hover:text-forest dark:hover:text-gold bg-slate-50 dark:bg-darkBg border border-slate-200/80 dark:border-darkBg-border transition-all flex items-center justify-center shadow-2xs"
            title={t('common.copy')}
            aria-label={t('common.copy')}
          >
            {copiedJustNow ? (
              <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            ) : (
              <Copy className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
          <a
            href={getWhatsAppShareUrl(fullText)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl text-[#173D32] dark:text-[#7CE0A8] hover:bg-[#25D366]/15 bg-slate-50 dark:bg-darkBg border border-slate-200/80 dark:border-darkBg-border transition-all flex items-center justify-center shadow-2xs"
            title={t('common.whatsappShare')}
            aria-label={t('common.whatsappShare')}
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={handleShare}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl text-vachanText-body dark:text-gray-300 hover:text-forest dark:hover:text-gold bg-slate-50 dark:bg-darkBg border border-slate-200/80 dark:border-darkBg-border transition-all flex items-center justify-center shadow-2xs"
            title={t('common.share')}
            aria-label={t('common.share')}
          >
            <Share2 className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleToggleBookmark}
            aria-pressed={bookmarked}
            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl border transition-all flex items-center justify-center shadow-2xs ${
              bookmarked
                ? 'bg-gold/15 text-gold-dark dark:text-gold border-gold/50'
                : 'text-vachanText-body dark:text-gray-300 hover:text-forest dark:hover:text-gold bg-slate-50 dark:bg-darkBg border-slate-200/80 dark:border-darkBg-border'
            }`}
            title={bookmarked ? t('common.removeBookmark') : t('common.bookmark')}
            aria-label={bookmarked ? t('common.removeBookmark') : t('common.bookmark')}
          >
            {bookmarked ? (
              <BookmarkCheck className="w-4 h-4 fill-gold text-gold" aria-hidden="true" />
            ) : (
              <Bookmark className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Scripture Quote */}
      <blockquote className="relative z-10 text-[21px] sm:text-[23px] lg:text-[24px] font-bold text-forest-deep dark:text-ivory leading-[1.8] gujarati-prose mb-6 font-gujarati">
        “{verseData.text}”
      </blockquote>

      {/* Reference & Read Complete Chapter Link */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-3 pb-5 border-b border-stone-200/70 dark:border-darkBg-border">
        <span className="text-base font-bold text-gold-dark dark:text-gold font-sans flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-gold" aria-hidden="true" />
          {verseData.reference}
        </span>
        <Link
          to={`/read/${verseData.bookId}/${verseData.chapter}`}
          className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-xl bg-forest/10 dark:bg-darkBg text-forest dark:text-gold hover:bg-forest hover:text-ivory dark:hover:bg-forest-light text-xs font-bold transition-all group"
        >
          <span>{t('dailyVerse.readFullChapter')}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
        </Link>
      </div>

      {/* Devotional Reflection */}
      {showReflection && verseData.devotional && (
        <div className="relative z-10 mt-5 p-4 sm:p-5 rounded-2xl bg-ivory/80 dark:bg-darkBg/60 border border-slate-200/70 dark:border-darkBg-border">
          <div className="text-xs uppercase tracking-wider font-sans font-extrabold text-gold-dark dark:text-gold mb-2 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t('dailyVerse.spiritualReflection')}</span>
          </div>
          <p className="text-xs sm:text-sm text-vachanText-body dark:text-darkBg-muted leading-[1.8] font-gujarati">
            {verseData.devotional}
          </p>
        </div>
      )}
    </div>
  );
};
