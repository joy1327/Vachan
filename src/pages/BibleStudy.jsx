import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  ArrowRight,
  Sparkles,
  Compass,
  Heart,
  HelpCircle,
  CheckCircle2,
} from 'lucide-react';
import { BIBLE_STUDIES } from '../data/bibleStudies';
import { useLanguage } from '../context/LanguageContext';

export const BibleStudy = () => {
  const navigate = useNavigate();
  const { isEnglish } = useLanguage();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 font-gujarati animate-fade-in pb-28 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest/10 dark:bg-darkBg text-forest dark:text-gold text-xs font-bold border border-forest/10">
          <BookOpen className="w-3.5 h-3.5 text-gold" />
          <span>{isEnglish ? 'In-Depth Scripture Exploration' : 'ઊંડાણપૂર્વક શાસ્ત્ર મંથન'}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-forest-deep dark:text-ivory">
          {isEnglish ? 'Bible Study Modules' : 'બાઇબલ અભ્યાસ (Bible Study Modules)'}
        </h1>
        <p className="text-xs sm:text-base text-vachanText-body dark:text-gray-400 leading-relaxed">
          {isEnglish
            ? 'Structured biblical exploration of Christ’s teachings, parables, miracles, and the foundation of Christian faith.'
            : 'ઈસુ ખ્રિસ્તના જીવન, દૃષ્ટાંતો, ચમત્કારો અને ખ્રિસ્તી વિશ્વાસના મૂળભૂત સત્યોનું વ્યવસ્થિત શાસ્ત્રીય અધ્યયન.'}
        </p>
      </div>

      {/* Grid of Bible Studies */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {BIBLE_STUDIES.map((study) => (
          <div
            key={study.id}
            onClick={() => navigate(`/study/${study.slug}`)}
            className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border hover:border-gold hover:shadow-soft-lg transition-all cursor-pointer group flex flex-col justify-between shadow-card"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-sans font-bold bg-forest/10 dark:bg-darkBg text-forest dark:text-gold px-3 py-1 rounded-full border border-forest/10">
                  {study.badge}
                </span>
                <span className="text-xs text-vachanText-muted dark:text-gray-400 font-sans font-medium">
                  {study.englishTitle}
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-forest-deep dark:text-ivory group-hover:text-gold transition-colors">
                  {isEnglish ? study.englishTitle : study.title}
                </h3>
                <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-300 mt-2 line-clamp-3 leading-relaxed">
                  {study.intro}
                </p>
              </div>

              {/* References Preview */}
              <div className="pt-2">
                <span className="text-xs font-bold text-vachanText-main dark:text-gray-400 block mb-1.5">
                  {isEnglish ? 'Key Scripture Verses:' : 'મુખ્ય શાસ્ત્ર કલમો:'}
                </span>
                <div className="flex flex-wrap gap-2">
                  {study.references.map((r, i) => (
                    <span
                      key={i}
                      className="text-xs font-semibold font-sans bg-slate-100 dark:bg-darkBg text-forest-deep dark:text-gold px-2.5 py-1 rounded-lg border border-stone-200/70 dark:border-darkBg-border"
                    >
                      {r.ref}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-100 dark:border-darkBg-border flex items-center justify-between text-sm font-bold text-forest dark:text-gold group-hover:underline">
              <span>{isEnglish ? 'Begin Study Module' : 'સંપૂર્ણ અભ્યાસ શરૂ કરો'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
