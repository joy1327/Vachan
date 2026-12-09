import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  HelpCircle,
  CheckCircle2,
  Heart,
  Save,
  Share2,
} from 'lucide-react';
import { BIBLE_STUDIES } from '../data/bibleStudies';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';

export const BibleStudyDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const { isEnglish } = useLanguage();

  const study = BIBLE_STUDIES.find((s) => s.slug === slug) || BIBLE_STUDIES[0];
  const [reflectionNote, setReflectionNote] = useState('');
  const [savedNote, setSavedNote] = useState(false);

  const handleSaveReflection = () => {
    if (!reflectionNote.trim()) return;
    setSavedNote(true);
    addToast(
      isEnglish ? 'Study reflection saved!' : 'અભ્યાસ મનન નોંધ સાચવવામાં આવી!',
      'success'
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 font-gujarati animate-fade-in pb-28 space-y-10">
      {/* Back button */}
      <div>
        <Link
          to="/study"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-forest dark:text-gold hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isEnglish ? 'Back to All Study Modules' : 'સર્વ અભ્યાસ મોડ્યુલ પર પાછા જાઓ'}</span>
        </Link>
      </div>

      {/* Header */}
      <div className="space-y-3 border-b border-stone-200/70 dark:border-darkBg-border pb-6">
        <div className="flex items-center gap-2">
          <span className="text-xs font-sans font-bold bg-forest/10 dark:bg-darkBg text-forest dark:text-gold px-3 py-1 rounded-full border border-forest/10">
            {study.badge}
          </span>
          <span className="text-xs text-vachanText-muted font-sans font-medium">
            {study.englishTitle}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-forest-deep dark:text-ivory">
          {isEnglish ? study.englishTitle : study.title}
        </h1>

        <p className="text-xs sm:text-base text-vachanText-body dark:text-gray-300 leading-relaxed pt-1">
          {study.intro}
        </p>
      </div>

      {/* Scripture References */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-forest-deep dark:text-ivory flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-gold" />
          <span>{isEnglish ? 'Key Scripture References' : 'મુખ્ય શાસ્ત્ર સંદર્ભો (Key Scripture References)'}</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {study.references.map((r, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border flex flex-col justify-between shadow-card"
            >
              <div>
                <span className="text-sm font-bold text-forest dark:text-gold font-sans block mb-1">
                  {r.ref}
                </span>
                <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-300 leading-relaxed">
                  {r.note}
                </p>
              </div>
              <div className="pt-3 mt-3 border-t border-slate-100 dark:border-darkBg-border">
                <Link
                  to={`/read/${r.bookId}/${r.chapter}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-forest dark:text-gold hover:underline"
                >
                  <span>{isEnglish ? 'Read in Bible' : 'બાઇબલમાં વાંચો'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Lessons */}
      {study.lessons && study.lessons.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-forest-deep dark:text-ivory flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-gold" />
            <span>{isEnglish ? 'Core Biblical Insights' : 'મુખ્ય શાસ્ત્રીય બોધપાઠ (Core Insights)'}</span>
          </h2>

          <div className="space-y-3">
            {study.lessons.map((lesson, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border flex items-start gap-3 shadow-2xs"
              >
                <div className="w-6 h-6 rounded-lg bg-gold/15 text-gold-dark dark:text-gold flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                  {idx + 1}
                </div>
                <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-200 leading-relaxed font-gujarati">
                  {lesson}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reflection Questions */}
      {study.questions && study.questions.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-forest-deep dark:text-ivory flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-gold" />
            <span>{isEnglish ? 'Reflection & Group Discussion Questions' : 'આત્મ-મંથન અને ચર્ચા માટે પ્રશ્નો'}</span>
          </h2>

          <div className="space-y-2.5">
            {study.questions.map((q, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-ivory dark:bg-darkBg border border-stone-200/70 dark:border-darkBg-border text-xs sm:text-sm text-vachanText-main dark:text-gray-200 leading-relaxed flex items-start gap-2.5"
              >
                <span className="text-gold font-bold">•</span>
                <span>{q}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Personal Reflection Note */}
      <div className="p-6 rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-soft space-y-4">
        <h3 className="text-lg font-bold text-forest-deep dark:text-ivory">
          {isEnglish ? 'Your Study Notes & Reflection' : 'તમારું વ્યક્તિગત મનન (Study Reflection)'}
        </h3>
        <textarea
          rows={4}
          value={reflectionNote}
          onChange={(e) => setReflectionNote(e.target.value)}
          placeholder={
            isEnglish
              ? 'Record what the Holy Spirit revealed to you through this study module...'
              : 'આ અધ્યયન મોડ્યુલ દ્વારા પવિત્ર આત્માએ તમને શું માર્ગદર્શન આપ્યું તે અહીં લખો...'
          }
          className="w-full p-4 rounded-2xl border border-stone-200/70 dark:border-darkBg-border bg-slate-50 dark:bg-darkBg text-sm focus:outline-none focus:ring-2 focus:ring-gold"
        />
        <div className="flex justify-end">
          <button
            onClick={handleSaveReflection}
            className="px-6 py-2.5 rounded-xl bg-forest dark:bg-forest-light text-ivory text-xs font-bold hover:brightness-110 transition-all flex items-center gap-2 shadow-sm border border-gold/30"
          >
            <Save className="w-4 h-4 text-gold" />
            <span>{isEnglish ? 'Save Note' : 'નોંધ સાચવો'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
