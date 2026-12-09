import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, BookOpen, ArrowRight, Heart } from 'lucide-react';
import { BIBLE_TOPICS } from '../data/topicsData';
import { useLanguage } from '../context/LanguageContext';

export const TopicDetail = () => {
  const { slug } = useParams();
  const { isEnglish } = useLanguage();
  const topic = BIBLE_TOPICS.find((t) => t.slug === slug) || BIBLE_TOPICS[0];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 font-gujarati animate-fade-in pb-28 space-y-10">
      {/* Back Link */}
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-forest dark:text-gold hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isEnglish ? 'Back to Home' : 'મુખ્ય પૃષ્ઠ પર પાછા જાઓ'}</span>
        </Link>
      </div>

      {/* Header */}
      <div className="rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border p-6 sm:p-10 shadow-soft space-y-4">
        <div className="flex items-center gap-3">
          <span
            className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-xl shadow-xs"
            style={{ backgroundColor: `${topic.color}15`, color: topic.color }}
          >
            ✦
          </span>
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-forest-deep dark:text-ivory">
              {isEnglish ? topic.englishTitle : topic.title}
            </h1>
            <span className="text-xs text-vachanText-muted font-sans font-bold uppercase tracking-wider">
              {topic.englishTitle} • {isEnglish ? 'Biblical Theme' : 'શાસ્ત્રીય વિષય'}
            </span>
          </div>
        </div>

        <p className="text-xs sm:text-base text-vachanText-body dark:text-gray-300 leading-relaxed">
          {topic.description}
        </p>

        <div className="p-4 rounded-2xl bg-ivory dark:bg-darkBg/60 border border-stone-200/70 dark:border-darkBg-border text-xs sm:text-sm text-vachanText-main dark:text-gray-200 leading-relaxed">
          <strong className="text-forest dark:text-gold">{isEnglish ? 'Spiritual Reflection: ' : 'આત્મિક મનન: '}</strong>
          {topic.reflection}
        </div>
      </div>

      {/* Verses on this Topic */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-forest-deep dark:text-ivory flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-gold" />
          <span>
            {isEnglish ? `Scripture Verses on ${topic.englishTitle}` : `આ વિષય પર શાસ્ત્ર કલમો (${topic.englishTitle})`}
          </span>
        </h2>

        <div className="space-y-3.5">
          {topic.verses.map((v, idx) => (
            <div
              key={idx}
              className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-card flex flex-col justify-between space-y-3 hover:border-gold transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-forest dark:text-gold font-sans bg-forest/10 dark:bg-darkBg px-3 py-1 rounded-lg border border-forest/10">
                  {v.reference}
                </span>
                <Link
                  to={`/read/${v.bookId}/${v.chapter}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-forest dark:text-gold hover:underline"
                >
                  <span>{isEnglish ? 'Read Full Chapter' : 'સંપૂર્ણ અધ્યાય વાંચો'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <blockquote className="text-sm sm:text-base font-semibold text-forest-deep dark:text-gray-100 leading-relaxed">
                “{v.text}”
              </blockquote>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
