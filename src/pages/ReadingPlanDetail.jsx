import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  BookOpen,
  Award,
  RotateCcw,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { READING_PLANS } from '../data/readingPlans';
import { useBible } from '../context/BibleContext';
import { useLanguage } from '../context/LanguageContext';
import { ConfirmationModal } from '../components/common/ConfirmationModal';

export const ReadingPlanDetail = () => {
  const { planId } = useParams();
  const navigate = useNavigate();
  const { planProgress, togglePlanDay, resetPlan } = useBible();
  const { isEnglish } = useLanguage();
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const plan = READING_PLANS.find((p) => p.id === planId) || READING_PLANS[0];
  const scheduleDays = plan.days || plan.schedule || [];
  const completedDays = planProgress[plan.id] || [];
  const progressPercent = Math.round((completedDays.length / plan.duration) * 100);
  const isCompleted = progressPercent >= 100;

  // Trigger celebration confetti on completion
  useEffect(() => {
    if (isCompleted && completedDays.length > 0) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  }, [isCompleted, completedDays.length]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 font-gujarati animate-fade-in pb-28 space-y-8">
      {/* Back button */}
      <div>
        <Link
          to="/plans"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-forest dark:text-gold hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isEnglish ? 'Back to All Reading Plans' : 'સર્વ યોજનાઓ પર પાછા જાઓ'}</span>
        </Link>
      </div>

      {/* Plan Header Card */}
      <div className="rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border p-6 sm:p-10 shadow-soft space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-sans font-bold bg-forest/10 dark:bg-darkBg text-forest dark:text-gold px-3 py-1 rounded-full border border-forest/10">
              {plan.badge}
            </span>
            <span className="text-xs text-vachanText-muted font-sans font-medium">
              {plan.englishTitle}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setConfirmResetOpen(true)}
            className="text-xs text-vachanText-muted hover:text-red-500 flex items-center gap-1 font-semibold transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isEnglish ? 'Reset Progress' : 'રીસેટ કરો'}</span>
          </button>
        </div>

        <div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-forest-deep dark:text-ivory leading-tight">
            {isEnglish ? plan.englishTitle : plan.title}
          </h1>
          <p className="text-xs sm:text-base text-vachanText-body dark:text-gray-300 leading-relaxed mt-2">
            {plan.description}
          </p>
        </div>

        {/* Progress Display */}
        <div className="space-y-2 pt-2">
          <div className="flex items-center justify-between text-xs sm:text-sm text-vachanText-main dark:text-gray-300 font-bold font-sans">
            <span>
              {isEnglish ? 'Completed: ' : 'પૂર્ણ: '}
              {completedDays.length} / {plan.duration} {isEnglish ? 'days' : 'દિવસ'}
            </span>
            <span className="text-gold font-bold">{progressPercent}%</span>
          </div>
          <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-darkBg overflow-hidden border border-stone-200/70/60 dark:border-darkBg-border">
            <div
              className="h-full bg-gradient-to-r from-forest via-forest-light to-gold rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Completion Celebration Banner */}
        {isCompleted && (
          <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 flex items-center gap-3">
            <Award className="w-8 h-8 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
            <div>
              <h4 className="font-bold text-sm sm:text-base">
                {isEnglish ? 'Praise God! You completed this reading plan!' : 'પ્રભુની સ્તુતિ હો! તમે આ વાંચન યોજના પૂર્ણ કરી છે!'}
              </h4>
              <p className="text-xs text-emerald-700 dark:text-emerald-300">
                {isEnglish ? 'May God continue to bless your spiritual walk with His Word.' : 'ઈશ્વરનું વચન તમારા જીવનમાં વધુ ફળ આપે.'}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Daily Schedule List */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-forest-deep dark:text-ivory flex items-center gap-2">
          <Calendar className="w-5 h-5 text-gold" />
          <span>{isEnglish ? 'Daily Reading Schedule' : 'દૈનિક વાંચન સૂચિ (Daily Schedule)'}</span>
        </h2>

        <div className="space-y-3">
          {scheduleDays.map((dayItem) => {
            const isDone = completedDays.includes(dayItem.day);
            const passageRef = dayItem.reference || dayItem.passage;
            return (
              <div
                key={dayItem.day}
                className={`p-4 sm:p-5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 shadow-card ${
                  isDone
                    ? 'bg-slate-50 dark:bg-darkBg/60 border-stone-200/70 dark:border-darkBg-border opacity-90'
                    : 'bg-white dark:bg-darkBg-card border-stone-200/80 dark:border-darkBg-border hover:border-gold'
                }`}
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => togglePlanDay(plan.id, dayItem.day)}
                    className={`w-7 h-7 rounded-xl flex items-center justify-center transition-all flex-shrink-0 mt-0.5 ${
                      isDone
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'border-2 border-slate-300 dark:border-darkBg-border hover:border-gold'
                    }`}
                    title={isDone ? (isEnglish ? 'Mark as incomplete' : 'અપૂર્ણ ચિહ્નિત કરો') : (isEnglish ? 'Mark as completed' : 'પૂર્ણ ચિહ્નિત કરો')}
                    aria-label={isDone ? 'Mark day incomplete' : 'Mark day completed'}
                  >
                    {isDone && <CheckCircle2 className="w-4 h-4" />}
                  </button>

                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="text-xs font-sans font-bold text-gold shrink-0">
                        {isEnglish ? `Day ${dayItem.day}` : `દિવસ ${dayItem.day}`}
                      </span>
                      <h4
                        className={`text-sm sm:text-base font-bold ${
                          isDone
                            ? 'line-through text-vachanText-muted'
                            : 'text-forest-deep dark:text-ivory'
                        }`}
                      >
                        {dayItem.title}
                      </h4>
                    </div>
                    {passageRef && (
                      <span className="block text-xs text-vachanText-secondary dark:text-gray-400 font-sans font-semibold">
                        {passageRef}
                      </span>
                    )}
                    {dayItem.thought && (
                      <p className="text-xs text-vachanText-body dark:text-gray-400 leading-relaxed">
                        {dayItem.thought}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 self-stretch sm:self-center shrink-0">
                  <Link
                    to={`/read/${dayItem.bookId}/${dayItem.chapter}`}
                    className="w-full sm:w-auto justify-center inline-flex items-center gap-1.5 px-4 py-2 sm:py-1.5 rounded-xl bg-forest/10 dark:bg-darkBg text-forest dark:text-gold hover:bg-forest hover:text-ivory dark:hover:bg-forest-light text-xs font-bold transition-all whitespace-nowrap"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{isEnglish ? 'Read Chapter' : 'અધ્યાય વાંચો'}</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <ConfirmationModal
        isOpen={confirmResetOpen}
        title={isEnglish ? 'Reset reading plan progress?' : 'યોજના પ્રગતિ રીસેટ કરવી છે?'}
        message={
          isEnglish
            ? 'Are you sure you want to reset completed days for this reading plan?'
            : 'શું તમે આ યોજનાની પૂર્ણ કરેલી પ્રગતિ ફરીથી શરૂ કરવા માંગો છો?'
        }
        confirmText={isEnglish ? 'Yes, Reset' : 'હા, રીસેટ કરો'}
        cancelText={isEnglish ? 'Cancel' : 'રદ કરો'}
        isDangerous={true}
        onConfirm={() => {
          resetPlan(plan.id);
          setConfirmResetOpen(false);
        }}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </div>
  );
};
