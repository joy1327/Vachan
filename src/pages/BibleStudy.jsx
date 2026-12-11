import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight } from 'lucide-react';
import { BIBLE_STUDIES } from '../data/bibleStudies';
import { useLanguage } from '../context/LanguageContext';

export const BibleStudy = () => {
  const { isEnglish, t } = useLanguage();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 font-gujarati animate-fade-in pb-28 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest/10 dark:bg-darkBg text-forest dark:text-gold text-xs font-bold border border-forest/10">
          <BookOpen className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
          <span>{t('study.badge')}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-forest-deep dark:text-ivory">
          {t('study.title')}
        </h1>
        <p className="text-xs sm:text-base text-vachanText-body dark:text-gray-400 leading-relaxed">
          {t('study.subtitle')}
        </p>
      </div>

      {/* Grid of Bible Studies */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {BIBLE_STUDIES.map((study) => (
          <Link
            key={study.id}
            to={`/study/${study.slug}`}
            className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border hover:border-gold hover:dark:bg-darkBg-hover hover:shadow-soft-lg transition-all group flex flex-col justify-between shadow-card"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-sans font-bold bg-forest/10 dark:bg-darkBg text-forest dark:text-gold px-3 py-1 rounded-full border border-forest/10 dark:border-darkBg-border">
                  {isEnglish ? (study.englishBadge || study.badge) : study.badge}
                </span>
              </div>

              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-forest-deep dark:text-ivory group-hover:text-gold-dark dark:group-hover:text-gold transition-colors">
                  {isEnglish ? study.englishTitle : study.title}
                </h2>
                <p className="text-xs sm:text-sm text-vachanText-body dark:text-darkBg-muted mt-2 line-clamp-3 leading-[1.8]">
                  {isEnglish ? (study.englishIntro || study.intro) : study.intro}
                </p>
              </div>

              {/* References Preview */}
              <div className="pt-2">
                <span className="text-xs font-bold text-vachanText-main dark:text-darkBg-muted block mb-1.5">
                  {t('study.keyVerses')}
                </span>
                <div className="flex flex-wrap gap-2">
                  {study.references.map((r, i) => (
                    <span
                      key={i}
                      className="text-xs font-semibold font-sans bg-slate-100 dark:bg-darkBg text-forest-deep dark:text-gold px-2.5 py-1 rounded-lg border border-stone-200/70 dark:border-darkBg-border"
                    >
                      {isEnglish ? (r.englishRef || r.ref) : r.ref}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-100 dark:border-darkBg-border flex items-center justify-between text-sm font-bold text-forest dark:text-gold group-hover:underline">
              <span>{t('study.beginModule')}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
