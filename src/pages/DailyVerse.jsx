import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Sun,
  Calendar,
  Sparkles,
  BookOpen,
  Copy,
  Share2,
  Bookmark,
  BookmarkCheck,
  ArrowRight,
  Heart,
  HelpCircle,
  ChevronRight,
} from 'lucide-react';
import { bibleService } from '../services/bibleService';
import { useBible } from '../context/BibleContext';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';
import { copyToClipboard, shareContent } from '../utils/shareUtils';

export const DailyVerse = () => {
  const { language, isEnglish } = useLanguage();
  const allVerses = useMemo(() => bibleService.getAllDailyVerses(language), [language]);
  const [selectedId, setSelectedId] = useState(1);
  const selectedEntry = allVerses.find((v) => v.id === selectedId) || allVerses[0];

  const { toggleBookmark, isBookmarked } = useBible();
  const { addToast } = useToast();

  const bookmarked = isBookmarked(
    selectedEntry.bookId,
    selectedEntry.chapter,
    selectedEntry.verse
  );

  const fullText = `"${selectedEntry.text}"\n— ${selectedEntry.reference} (${isEnglish ? 'Vachan | Holy Bible' : 'વચન | પવિત્ર બાઇબલ'})`;

  const handleCopy = async () => {
    const copied = await copyToClipboard(fullText);
    if (copied) {
      addToast(isEnglish ? 'Verse copied to clipboard!' : 'વચન ક્લિપબોર્ડ પર કોપી થયું!', 'success');
    } else {
      addToast(isEnglish ? 'Unable to copy' : 'કોપી કરવામાં અસમર્થ', 'error');
    }
  };

  const handleShare = async () => {
    const result = await shareContent({
      title: `વચન — ${selectedEntry.reference}`,
      text: fullText,
      url: window.location.href,
    });
    if (result === 'copied') {
      addToast(isEnglish ? 'Verse copied to share!' : 'શેર કરવા માટે વચન કોપી થયું!', 'success');
    } else if (result === 'failed') {
      addToast(isEnglish ? 'Unable to copy' : 'કોપી કરવામાં અસમર્થ', 'error');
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
    addToast(
      bookmarked
        ? (isEnglish ? 'Bookmark removed' : 'બુકમાર્ક દૂર કર્યો')
        : (isEnglish ? 'Verse bookmarked!' : 'વચન સાચવવામાં આવ્યું!'),
      'success'
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 font-gujarati animate-fade-in pb-32 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest/10 dark:bg-darkBg text-forest dark:text-gold text-xs font-bold border border-forest/10">
          <Sun className="w-3.5 h-3.5 text-gold animate-spin-slow" />
          <span>{isEnglish ? 'Daily Meditation & Devotion' : 'દૈનિક મનન અને પ્રાર્થના'}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-forest-deep dark:text-ivory">
          {isEnglish ? 'Daily Verse & Reflection' : 'આજનું વચન અને મનન (Daily Verse)'}
        </h1>
        <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-400">
          {isEnglish
            ? 'Begin every day in the presence of God’s Word, reflect deeply on His eternal truth, and walk in faith.'
            : 'દરરોજ પ્રભુના જીવંત વચન સાથે તમારો દિવસ શરૂ કરો અને આશીર્વાદ મેળવો.'}
        </p>
      </div>

      {/* Main Verse Hero Card */}
      <div className="rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-soft-lg p-6 sm:p-10 relative overflow-hidden space-y-6">
        <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-br from-gold/15 to-transparent rounded-full blur-3xl pointer-events-none -mr-16 -mt-16" />

        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-200/70 dark:border-darkBg-border relative z-10">
          <div className="flex items-center gap-2 text-xs font-sans text-vachanText-secondary dark:text-gray-400 font-bold">
            <Calendar className="w-4 h-4 text-gold" />
            <span>
              {isEnglish ? `Date: ${selectedEntry.date}` : `તારીખ: ${selectedEntry.date}`}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handleCopy}
              className="w-9 h-9 rounded-xl text-vachanText-body dark:text-gray-300 hover:text-forest dark:hover:text-gold bg-slate-50 dark:bg-darkBg border border-stone-200/70 dark:border-darkBg-border transition-all flex items-center justify-center shadow-2xs"
              title={isEnglish ? 'Copy verse' : 'કોપી કરો'}
            >
              <Copy className="w-4 h-4" />
            </button>
            <button
              onClick={handleShare}
              className="w-9 h-9 rounded-xl text-vachanText-body dark:text-gray-300 hover:text-forest dark:hover:text-gold bg-slate-50 dark:bg-darkBg border border-stone-200/70 dark:border-darkBg-border transition-all flex items-center justify-center shadow-2xs"
              title={isEnglish ? 'Share verse' : 'શેર કરો'}
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={handleBookmark}
              className={`w-9 h-9 rounded-xl border transition-all flex items-center justify-center shadow-2xs ${
                bookmarked
                  ? 'bg-gold/15 text-gold border-gold/40'
                  : 'text-vachanText-body dark:text-gray-300 hover:text-forest dark:hover:text-gold bg-slate-50 dark:bg-darkBg border-stone-200/70 dark:border-darkBg-border'
              }`}
              title={isEnglish ? 'Bookmark' : 'બુકમાર્ક'}
            >
              {bookmarked ? (
                <BookmarkCheck className="w-4 h-4 fill-gold text-gold" />
              ) : (
                <Bookmark className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Verse Text */}
        <blockquote className="text-2xl sm:text-3xl font-extrabold text-forest-deep dark:text-ivory leading-relaxed sm:leading-relaxed relative z-10">
          “{selectedEntry.text}”
        </blockquote>

        {/* Reference & Read Chapter Link */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 relative z-10">
          <span className="text-base font-bold text-gold font-sans flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-gold" />
            {selectedEntry.reference}
          </span>
          <Link
            to={`/read/${selectedEntry.bookId}/${selectedEntry.chapter}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-forest dark:bg-forest-light text-ivory text-xs font-bold hover:brightness-110 transition-all shadow-sm border border-gold/30"
          >
            <BookOpen className="w-4 h-4 text-gold" />
            <span>{isEnglish ? 'Read Complete Chapter' : 'સંપૂર્ણ અધ્યાય વાંચો'}</span>
          </Link>
        </div>

        {/* Devotional Reflection Block */}
        <div className="mt-8 pt-6 border-t border-stone-200/70 dark:border-darkBg-border space-y-6 relative z-10">
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-forest-deep dark:text-ivory flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-gold" />
              <span>{isEnglish ? 'Devotional Reflection:' : 'આત્મિક અર્થઘટન (Devotional Reflection):'}</span>
            </h3>
            <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-300 leading-relaxed bg-ivory dark:bg-darkBg/60 p-4 rounded-2xl border border-stone-200/70 dark:border-darkBg-border">
              {selectedEntry.devotional}
            </p>
          </div>

          {/* Practical Lesson */}
          {selectedEntry.lesson && (
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-forest-deep dark:text-ivory flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-500" />
                <span>{isEnglish ? 'Practical Lesson:' : 'રોજિંદા જીવન માટે બોધપાઠ (Practical Lesson):'}</span>
              </h3>
              <p className="text-xs sm:text-sm text-vachanText-main dark:text-gray-200 leading-relaxed">
                {selectedEntry.lesson}
              </p>
            </div>
          )}

          {/* Reflection Questions */}
          {selectedEntry.questions && selectedEntry.questions.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-forest-deep dark:text-ivory flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-forest dark:text-gold" />
                <span>{isEnglish ? 'Reflection Questions:' : 'આત્મ-મંથન માટે પ્રશ્નો (Reflection Questions):'}</span>
              </h3>
              <ul className="space-y-1.5 pl-2">
                {selectedEntry.questions.map((q, i) => (
                  <li key={i} className="text-xs sm:text-sm text-vachanText-body dark:text-gray-300 flex items-start gap-2">
                    <span className="text-gold font-bold">•</span>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Short Guided Prayer */}
          {selectedEntry.prayer && (
            <div className="p-5 rounded-2xl bg-forest/5 dark:bg-darkBg border border-forest/15 dark:border-darkBg-border space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-forest dark:text-gold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-gold" />
                <span>{isEnglish ? 'Daily Guided Prayer' : 'આજની પ્રાર્થના (Daily Prayer)'}</span>
              </div>
              <p className="text-xs sm:text-sm italic text-vachanText-main dark:text-gray-200 leading-relaxed font-serif">
                "{selectedEntry.prayer}"
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Devotionals Archive / Date Selector */}
      <div className="space-y-5">
        <div className="flex items-center justify-between pb-2 border-b border-stone-200/70 dark:border-darkBg-border">
          <h2 className="text-xl font-bold text-forest-deep dark:text-ivory">
            {isEnglish ? 'Devotional Archive' : 'અગાઉના દિવસોનાં વચનો (Devotional Archive)'}
          </h2>
          <span className="text-xs font-bold text-vachanText-muted">
            {allVerses.length} {isEnglish ? 'verses available' : 'વચનો ઉપલબ્ધ'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {allVerses.map((entry) => {
            const isSelected = selectedEntry.id === entry.id;
            return (
              <div
                key={entry.id}
                onClick={() => {
                  setSelectedId(entry.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 shadow-card ${
                  isSelected
                    ? 'bg-forest text-ivory border-gold dark:bg-forest-light shadow-soft font-bold'
                    : 'bg-white dark:bg-darkBg-card border-stone-200/80 dark:border-darkBg-border hover:border-gold'
                }`}
              >
                <div>
                  <span
                    className={`text-[11px] font-sans block mb-1 font-bold ${
                      isSelected ? 'text-gold' : 'text-vachanText-muted dark:text-gray-400'
                    }`}
                  >
                    {entry.date}
                  </span>
                  <h4
                    className={`text-sm font-bold leading-tight mb-1 ${
                      isSelected ? 'text-ivory' : 'text-forest-deep dark:text-ivory'
                    }`}
                  >
                    {entry.reference}
                  </h4>
                  <p
                    className={`text-xs line-clamp-2 leading-relaxed ${
                      isSelected ? 'text-ivory/80' : 'text-vachanText-body dark:text-gray-400'
                    }`}
                  >
                    "{entry.text}"
                  </p>
                </div>
                <ChevronRight
                  className={`w-5 h-5 flex-shrink-0 mt-2 ${
                    isSelected ? 'text-gold' : 'text-vachanText-muted'
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
