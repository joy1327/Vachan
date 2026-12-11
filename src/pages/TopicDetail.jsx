import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, ArrowRight } from 'lucide-react';
import { BIBLE_TOPICS } from '../data/topicsData';
import { useLanguage } from '../context/LanguageContext';
import { EmptyState } from '../components/common/EmptyState';

export const TopicDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { isEnglish, t } = useLanguage();
  const topic = BIBLE_TOPICS.find((item) => item.slug === slug);

  if (!topic) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 pb-28">
        <EmptyState
          icon={BookOpen}
          title={t('study.topicNotFoundTitle')}
          description={t('study.topicNotFoundDesc')}
          actionText={t('study.backToHome')}
          onAction={() => navigate('/')}
        />
      </div>
    );
  }

  const displayTitle = isEnglish ? topic.englishTitle : topic.title;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 font-gujarati animate-fade-in pb-28 space-y-10">
      {/* Back Link */}
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-forest dark:text-gold hover:underline"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t('study.backToHome')}</span>
        </Link>
      </div>

      {/* Header */}
      <div className="rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border p-6 sm:p-10 shadow-soft space-y-4">
        <div className="flex items-center gap-3">
          <span
            className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-xl shadow-xs flex-shrink-0"
            style={{ backgroundColor: `${topic.color}15`, color: topic.color }}
            aria-hidden="true"
          >
            ✦
          </span>
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-forest-deep dark:text-ivory">
              {displayTitle}
            </h1>
            <span className="text-xs text-vachanText-secondary dark:text-darkBg-muted font-sans font-bold uppercase tracking-wider">
              {t('study.biblicalTheme')}
            </span>
          </div>
        </div>

        <p className="text-xs sm:text-base text-vachanText-body dark:text-gray-300 leading-relaxed">
          {isEnglish ? (topic.englishDescription || topic.description) : topic.description}
        </p>

        <div className="p-4 rounded-2xl bg-ivory dark:bg-darkBg/60 border border-stone-200/70 dark:border-darkBg-border text-xs sm:text-sm text-vachanText-main dark:text-gray-200 leading-relaxed">
          <strong className="text-forest dark:text-gold">{t('study.spiritualReflectionPrefix')}</strong>
          {isEnglish ? (topic.englishReflection || topic.reflection) : topic.reflection}
        </div>
      </div>

      {/* Verses on this Topic */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-forest-deep dark:text-ivory flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-gold" aria-hidden="true" />
          <span>{t('study.versesOnTopic', { topic: displayTitle })}</span>
        </h2>

        <div className="space-y-3.5">
          {topic.verses.map((v, idx) => (
            <div
              key={idx}
              className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-card flex flex-col justify-between space-y-3 hover:border-gold transition-all"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-forest dark:text-gold font-sans bg-forest/10 dark:bg-darkBg px-3 py-1 rounded-lg border border-forest/10 dark:border-darkBg-border">
                  {isEnglish ? (v.englishReference || v.reference) : v.reference}
                </span>
                <Link
                  to={`/read/${v.bookId}/${v.chapter}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-forest dark:text-gold hover:underline py-1"
                >
                  <span>{t('dailyVerse.readFullChapter')}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              <blockquote className="text-sm sm:text-base font-semibold text-forest-deep dark:text-gray-100 leading-relaxed">
                “{isEnglish ? (v.englishText || v.text) : v.text}”
              </blockquote>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
