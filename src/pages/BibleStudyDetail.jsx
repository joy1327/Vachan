import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  HelpCircle,
  CheckCircle2,
  Save,
} from 'lucide-react';
import { BIBLE_STUDIES } from '../data/bibleStudies';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';
import { EmptyState } from '../components/common/EmptyState';

const STUDY_NOTES_KEY = 'vachan_study_notes_v1';

export const BibleStudyDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const { isEnglish, t, formatNumber } = useLanguage();

  const study = BIBLE_STUDIES.find((s) => s.slug === slug);
  const [reflectionNote, setReflectionNote] = useState('');
  const [savedNote, setSavedNote] = useState(false);

  useEffect(() => {
    if (!study) return;
    try {
      const stored = JSON.parse(localStorage.getItem(STUDY_NOTES_KEY) || '{}');
      const existing = stored[study.slug] || '';
      setReflectionNote(existing);
      setSavedNote(Boolean(existing));
    } catch {
      setReflectionNote('');
      setSavedNote(false);
    }
  }, [study]);

  if (!study) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 pb-28">
        <EmptyState
          icon={BookOpen}
          title={t('study.notFoundTitle')}
          description={t('study.notFoundDesc')}
          actionText={t('study.viewAllModules')}
          onAction={() => navigate('/study')}
        />
      </div>
    );
  }

  const keyLessons = (isEnglish ? study.englishKeyLessons : study.keyLessons) || study.lessons || [];
  const studyQuestions = (isEnglish ? study.englishStudyQuestions : study.studyQuestions) || study.questions || [];
  const practicalApps = (isEnglish ? study.englishPracticalApplications : study.practicalApplications) || [];
  const reflectionPrompt = isEnglish ? (study.englishReflectionPrompt || study.reflectionPrompt) : study.reflectionPrompt;

  const handleSaveReflection = () => {
    if (!reflectionNote.trim()) return;
    try {
      const stored = JSON.parse(localStorage.getItem(STUDY_NOTES_KEY) || '{}');
      stored[study.slug] = reflectionNote.trim();
      localStorage.setItem(STUDY_NOTES_KEY, JSON.stringify(stored));
    } catch {}
    setSavedNote(true);
    addToast(t('toasts.studyNoteSaved'), 'success');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 font-gujarati animate-fade-in pb-28 space-y-10">
      {/* Back button */}
      <div>
        <Link
          to="/study"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-forest dark:text-gold hover:underline"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t('study.backToModules')}</span>
        </Link>
      </div>

      {/* Header */}
      <div className="space-y-3 border-b border-stone-200/70 dark:border-darkBg-border pb-6">
        <div className="flex items-center gap-2">
          <span className="text-xs font-sans font-bold bg-forest/10 dark:bg-darkBg text-forest dark:text-gold px-3 py-1 rounded-full border border-forest/10">
            {isEnglish ? (study.englishBadge || study.badge) : study.badge}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-forest-deep dark:text-ivory">
          {isEnglish ? study.englishTitle : study.title}
        </h1>

        <p className="text-xs sm:text-base text-vachanText-body dark:text-gray-300 leading-relaxed pt-1">
          {isEnglish ? (study.englishIntro || study.intro) : study.intro}
        </p>
      </div>

      {/* Scripture References */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-forest-deep dark:text-ivory flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-gold" aria-hidden="true" />
          <span>{t('study.keyReferences')}</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {study.references.map((r, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border flex flex-col justify-between shadow-card"
            >
              <div>
                <span className="text-sm font-bold text-forest dark:text-gold font-sans block mb-1">
                  {isEnglish ? (r.englishRef || r.ref) : r.ref}
                </span>
                <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-300 leading-relaxed">
                  {isEnglish ? (r.englishNote || r.note) : r.note}
                </p>
              </div>
              <div className="pt-3 mt-3 border-t border-slate-100 dark:border-darkBg-border">
                <Link
                  to={`/read/${r.bookId}/${r.chapter}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-forest dark:text-gold hover:underline"
                >
                  <span>{t('study.readInBible')}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Lessons */}
      {keyLessons.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-forest-deep dark:text-ivory flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-gold" aria-hidden="true" />
            <span>{t('study.coreInsights')}</span>
          </h2>

          <div className="space-y-3">
            {keyLessons.map((lesson, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border flex items-start gap-3 shadow-2xs"
              >
                <div className="w-6 h-6 rounded-lg bg-gold/15 text-gold-dark dark:text-gold flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                  {formatNumber(idx + 1)}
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
      {studyQuestions.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-forest-deep dark:text-ivory flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-gold" aria-hidden="true" />
            <span>{t('study.questionsHeading')}</span>
          </h2>

          <div className="space-y-2.5">
            {studyQuestions.map((q, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-ivory dark:bg-darkBg border border-stone-200/70 dark:border-darkBg-border text-xs sm:text-sm text-vachanText-main dark:text-gray-200 leading-relaxed flex items-start gap-2.5"
              >
                <span className="text-gold font-bold" aria-hidden="true">•</span>
                <span>{q}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Practical Applications */}
      {practicalApps.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-forest-deep dark:text-ivory flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-gold" aria-hidden="true" />
            <span>{t('study.applicationsHeading')}</span>
          </h2>

          <div className="space-y-2.5">
            {practicalApps.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border text-xs sm:text-sm text-vachanText-main dark:text-gray-200 leading-relaxed flex items-start gap-2.5 shadow-2xs"
              >
                <span className="text-gold font-bold" aria-hidden="true">✓</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {reflectionPrompt && (
        <div className="p-5 rounded-2xl bg-forest/5 dark:bg-darkBg border border-forest/15 dark:border-darkBg-border text-xs sm:text-sm italic text-forest-deep dark:text-ivory leading-relaxed">
          “{reflectionPrompt}”
        </div>
      )}

      {/* Personal Reflection Note */}
      <div className="p-6 rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-soft space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="study-reflection-note" className="text-lg font-bold text-forest-deep dark:text-ivory block">
            {t('study.reflectionLabel')}
          </label>
          {savedNote && (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 rounded-full">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t('common.savedInBrowser')}</span>
            </span>
          )}
        </div>
        <textarea
          id="study-reflection-note"
          rows={4}
          value={reflectionNote}
          onChange={(e) => {
            setReflectionNote(e.target.value);
            setSavedNote(false);
          }}
          placeholder={t('study.reflectionPlaceholder')}
          className="w-full p-4 rounded-2xl border border-stone-200/70 dark:border-darkBg-border bg-slate-50 dark:bg-darkBg text-base sm:text-sm text-vachanText-main dark:text-white focus:ring-2 focus:ring-gold"
        />
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleSaveReflection}
            disabled={!reflectionNote.trim()}
            className="px-6 py-2.5 min-h-[44px] rounded-xl bg-forest dark:bg-forest-light text-ivory text-xs font-bold hover:brightness-110 disabled:opacity-45 disabled:pointer-events-none transition-all flex items-center gap-2 shadow-sm border border-gold/30"
          >
            <Save className="w-4 h-4 text-gold" aria-hidden="true" />
            <span>{t('study.saveNote')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
