import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Sun,
  Calendar,
  Sparkles,
  BookOpen,
  Copy,
  Check,
  Share2,
  Bookmark,
  BookmarkCheck,
  Heart,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
} from 'lucide-react';
import { bibleService } from '../services/bibleService';
import { useBible } from '../context/BibleContext';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';
import { copyToClipboard, shareContent, getWhatsAppShareUrl } from '../utils/shareUtils';

export const DailyVerse = () => {
  const { language, t, formatDate, formatNumber } = useLanguage();
  const [selectedDate, setSelectedDate] = useState(null);
  const [archiveLimit, setArchiveLimit] = useState(14);
  const [copiedJustNow, setCopiedJustNow] = useState(false);

  const todayEntry = useMemo(() => bibleService.getDailyVerse(null, language), [language]);
  const selectedEntry = useMemo(
    () => bibleService.getDailyVerse(selectedDate, language),
    [selectedDate, language]
  );
  const allVerses = useMemo(() => bibleService.getAllDailyVerses(language), [language]);
  const visibleArchive = useMemo(() => allVerses.slice(0, archiveLimit), [allVerses, archiveLimit]);
  const isViewingToday = selectedEntry.date === todayEntry.date;

  const shiftDate = (daysDelta) => {
    const [y, m, d] = selectedEntry.date.split('-').map(Number);
    const next = new Date(y, m - 1, d + daysDelta);
    const yyyy = next.getFullYear();
    const mm = String(next.getMonth() + 1).padStart(2, '0');
    const dd = String(next.getDate()).padStart(2, '0');
    setSelectedDate(`${yyyy}-${mm}-${dd}`);
  };

  const { toggleBookmark, isBookmarked } = useBible();
  const { addToast } = useToast();

  const bookmarked = isBookmarked(
    selectedEntry.bookId,
    selectedEntry.chapter,
    selectedEntry.verse
  );

  const fullText = `"${selectedEntry.text}"\n— ${selectedEntry.reference} (${t('dailyVerse.appSignature')})`;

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
      title: t('dailyVerse.shareTitle', { reference: selectedEntry.reference }),
      text: fullText,
      url: window.location.href,
    });
    if (result === 'copied') {
      addToast(t('toasts.verseCopiedForShare'), 'success');
    } else if (result === 'failed') {
      addToast(t('toasts.shareFailed'), 'error');
    }
  };

  const handleBookmark = () => {
    toggleBookmark({
      bookId: selectedEntry.bookId,
      bookName: selectedEntry.bookName,
      chapter: selectedEntry.chapter,
      verse: selectedEntry.verse,
      text: selectedEntry.text,
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 font-gujarati animate-fade-in pb-32 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest/10 dark:bg-darkBg text-forest dark:text-gold text-xs font-bold border border-forest/10">
          <Sun className="w-3.5 h-3.5 text-gold animate-spin-slow" aria-hidden="true" />
          <span>{t('dailyVerse.pageBadge')}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-forest-deep dark:text-ivory">
          {t('dailyVerse.pageTitle')}
        </h1>
        <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-400">
          {t('dailyVerse.pageSubtitle')}
        </p>
      </div>

      {/* Main Verse Hero Card (760px max width for comfortable Gujarati reading) */}
      <article className="max-w-[760px] mx-auto rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-soft-lg p-5 sm:p-9 lg:p-10 relative overflow-hidden space-y-6">
        <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-br from-gold/15 to-transparent rounded-full blur-3xl pointer-events-none -mr-16 -mt-16" aria-hidden="true" />

        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-200/70 dark:border-darkBg-border relative z-10">
          <div className="flex flex-wrap items-center gap-2 text-xs font-sans text-vachanText-secondary dark:text-darkBg-muted font-bold">
            <Calendar className="w-4 h-4 text-gold flex-shrink-0" aria-hidden="true" />
            <span>
              {t('dailyVerse.dateLabel', { date: formatDate(selectedEntry.date) })}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => shiftDate(-1)}
                className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-darkBg border border-stone-200/80 dark:border-darkBg-border hover:border-gold flex items-center justify-center text-vachanText-body dark:text-darkBg-muted hover:text-forest dark:hover:text-gold transition-colors"
                title={t('dailyVerse.prevDay')}
                aria-label={t('dailyVerse.prevDay')}
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <input
                type="date"
                value={selectedEntry.date}
                onChange={(e) => setSelectedDate(e.target.value || null)}
                aria-label={t('dailyVerse.chooseDate')}
                className="px-2.5 py-1.5 min-h-[34px] rounded-lg bg-slate-50 dark:bg-darkBg border border-stone-200/80 dark:border-darkBg-border text-xs text-forest-deep dark:text-ivory cursor-pointer"
              />
              <button
                type="button"
                onClick={() => shiftDate(1)}
                className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-darkBg border border-stone-200/80 dark:border-darkBg-border hover:border-gold flex items-center justify-center text-vachanText-body dark:text-darkBg-muted hover:text-forest dark:hover:text-gold transition-colors"
                title={t('dailyVerse.nextDay')}
                aria-label={t('dailyVerse.nextDay')}
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            {!isViewingToday && (
              <button
                type="button"
                onClick={() => setSelectedDate(null)}
                className="px-3 py-1.5 min-h-[34px] rounded-lg bg-forest/10 dark:bg-gold/15 text-forest dark:text-gold text-xs font-bold hover:brightness-110 transition-all"
              >
                {t('common.today')}
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleCopy}
              className="w-11 h-11 rounded-xl text-vachanText-body dark:text-gray-300 hover:text-forest dark:hover:text-gold bg-slate-50 dark:bg-darkBg border border-stone-200/80 dark:border-darkBg-border transition-all flex items-center justify-center shadow-2xs"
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
              className="w-11 h-11 rounded-xl text-[#173D32] dark:text-[#7CE0A8] hover:bg-[#25D366]/15 bg-slate-50 dark:bg-darkBg border border-stone-200/80 dark:border-darkBg-border transition-all flex items-center justify-center shadow-2xs"
              title={t('common.whatsappShare')}
              aria-label={t('common.whatsappShare')}
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={handleShare}
              className="w-11 h-11 rounded-xl text-vachanText-body dark:text-gray-300 hover:text-forest dark:hover:text-gold bg-slate-50 dark:bg-darkBg border border-stone-200/80 dark:border-darkBg-border transition-all flex items-center justify-center shadow-2xs"
              title={t('common.share')}
              aria-label={t('common.share')}
            >
              <Share2 className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleBookmark}
              aria-pressed={bookmarked}
              className={`w-11 h-11 rounded-xl border transition-all flex items-center justify-center shadow-2xs ${
                bookmarked
                  ? 'bg-gold/15 text-gold-dark dark:text-gold border-gold/50'
                  : 'text-vachanText-body dark:text-gray-300 hover:text-forest dark:hover:text-gold bg-slate-50 dark:bg-darkBg border-stone-200/80 dark:border-darkBg-border'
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

        {/* Verse Text */}
        <blockquote className="text-[21px] sm:text-[23px] lg:text-[24px] font-bold text-forest-deep dark:text-ivory leading-[1.8] gujarati-prose relative z-10 py-1">
          “{selectedEntry.text}”
        </blockquote>

        {/* Reference & Read Chapter Link */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 relative z-10">
          <span className="text-base font-bold text-gold-dark dark:text-gold font-sans flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-gold" aria-hidden="true" />
            {selectedEntry.reference}
          </span>
          <Link
            to={`/read/${selectedEntry.bookId}/${selectedEntry.chapter}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-forest dark:bg-forest-light text-ivory text-xs font-bold hover:brightness-110 transition-all shadow-sm border border-gold/30"
          >
            <BookOpen className="w-4 h-4 text-gold" aria-hidden="true" />
            <span>{t('dailyVerse.readFullChapter')}</span>
          </Link>
        </div>

        {/* Devotional Reflection Block */}
        <div className="mt-8 pt-7 border-t border-stone-200/70 dark:border-darkBg-border space-y-6 relative z-10">
          <div className="space-y-2.5">
            <h2 className="text-sm sm:text-base font-bold text-forest-deep dark:text-ivory flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-gold flex-shrink-0" aria-hidden="true" />
              <span>{t('dailyVerse.devotionalHeading')}</span>
            </h2>
            <p className="text-sm sm:text-[15px] text-vachanText-body dark:text-darkBg-muted leading-[1.8] gujarati-prose bg-ivory dark:bg-darkBg/60 p-4 sm:p-5 rounded-2xl border border-stone-200/70 dark:border-darkBg-border">
              {selectedEntry.devotional}
            </p>
          </div>

          {/* Practical Lesson */}
          {selectedEntry.lesson && (
            <div className="pt-5 border-t border-stone-200/60 dark:border-darkBg-border/80 space-y-2">
              <h2 className="text-sm sm:text-base font-bold text-forest-deep dark:text-ivory flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-500 flex-shrink-0" aria-hidden="true" />
                <span>{t('dailyVerse.lessonHeading')}</span>
              </h2>
              <p className="text-sm sm:text-[15px] text-vachanText-main dark:text-gray-200 leading-[1.8] gujarati-prose">
                {selectedEntry.lesson}
              </p>
            </div>
          )}

          {/* Reflection Questions */}
          {selectedEntry.questions && selectedEntry.questions.length > 0 && (
            <div className="pt-5 border-t border-stone-200/60 dark:border-darkBg-border/80 space-y-2.5">
              <h2 className="text-sm sm:text-base font-bold text-forest-deep dark:text-ivory flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-forest dark:text-gold flex-shrink-0" aria-hidden="true" />
                <span>{t('dailyVerse.questionsHeading')}</span>
              </h2>
              <ul className="space-y-2 pl-1">
                {selectedEntry.questions.map((q, i) => (
                  <li key={i} className="text-sm sm:text-[15px] text-vachanText-body dark:text-darkBg-muted leading-[1.8] flex items-start gap-2.5">
                    <span className="text-gold font-bold mt-0.5" aria-hidden="true">•</span>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Short Guided Prayer */}
          {selectedEntry.prayer && (
            <div className="p-5 sm:p-6 rounded-2xl bg-forest/5 dark:bg-darkBg border border-forest/15 dark:border-darkBg-border space-y-2.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-forest dark:text-gold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                <span>{t('dailyVerse.prayerHeading')}</span>
              </h2>
              <p className="text-sm sm:text-[15px] italic text-vachanText-main dark:text-gray-200 leading-[1.85] font-gujarati">
                “{selectedEntry.prayer}”
              </p>
            </div>
          )}
        </div>
      </article>

      {/* Devotionals Archive / Date Selector */}
      <section className="max-w-[760px] mx-auto space-y-5" aria-labelledby="archive-heading">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-stone-200/70 dark:border-darkBg-border">
          <h2 id="archive-heading" className="text-xl font-bold text-forest-deep dark:text-ivory">
            {t('dailyVerse.archiveHeading')}
          </h2>
          <span className="text-xs font-bold text-vachanText-secondary dark:text-darkBg-muted">
            {t('dailyVerse.versesAvailable', { count: formatNumber(allVerses.length) })}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {visibleArchive.map((entry) => {
            const isSelected = selectedEntry.date === entry.date;
            return (
              <button
                type="button"
                key={entry.date}
                aria-pressed={isSelected}
                onClick={() => {
                  setSelectedDate(entry.date);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`text-left w-full p-4 sm:p-5 rounded-2xl border transition-all flex items-start justify-between gap-3 shadow-card ${
                  isSelected
                    ? 'bg-forest text-ivory border-gold ring-2 ring-gold/40 dark:bg-forest-light shadow-soft font-bold'
                    : 'bg-white dark:bg-darkBg-card border-stone-200/80 dark:border-darkBg-border hover:border-gold hover:dark:bg-darkBg-hover'
                }`}
              >
                <div className="min-w-0">
                  <span
                    className={`text-[11px] font-sans block mb-1 font-bold ${
                      isSelected ? 'text-gold-light' : 'text-vachanText-secondary dark:text-darkBg-muted'
                    }`}
                  >
                    {formatDate(entry.date)}
                  </span>
                  <h3
                    className={`text-sm font-bold leading-tight mb-1.5 ${
                      isSelected ? 'text-ivory' : 'text-forest-deep dark:text-ivory'
                    }`}
                  >
                    {entry.reference}
                  </h3>
                  <p
                    className={`text-xs line-clamp-2 leading-relaxed ${
                      isSelected ? 'text-ivory/85' : 'text-vachanText-body dark:text-darkBg-muted'
                    }`}
                  >
                    “{entry.text}”
                  </p>
                </div>
                <ChevronRight
                  className={`w-5 h-5 flex-shrink-0 mt-2 ${
                    isSelected ? 'text-gold' : 'text-vachanText-secondary dark:text-darkBg-muted'
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        {archiveLimit < allVerses.length && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setArchiveLimit((prev) => Math.min(prev + 30, allVerses.length))}
              className="px-6 py-3 min-h-[44px] rounded-xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border hover:border-gold text-xs sm:text-sm font-bold text-forest-deep dark:text-ivory transition-all shadow-card"
            >
              {t('dailyVerse.showMoreRemaining', { count: formatNumber(allVerses.length - archiveLimit) })}
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
