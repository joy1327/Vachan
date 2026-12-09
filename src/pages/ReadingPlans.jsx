import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, CheckCircle2, ArrowRight, Award, Clock } from 'lucide-react';
import { READING_PLANS } from '../data/readingPlans';
import { useBible } from '../context/BibleContext';
import { useLanguage } from '../context/LanguageContext';

export const ReadingPlans = () => {
  const navigate = useNavigate();
  const { planProgress } = useBible();
  const { isEnglish } = useLanguage();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 font-gujarati animate-fade-in pb-28 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest/10 dark:bg-darkBg text-forest dark:text-gold text-xs font-bold border border-forest/10">
          <Calendar className="w-3.5 h-3.5 text-gold" />
          <span>{isEnglish ? 'Systematic Scripture Reading' : 'વ્યવસ્થિત શાસ્ત્ર વાંચન'}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-forest-deep dark:text-ivory">
          {isEnglish ? 'Bible Reading Plans' : 'બાઇબલ વાંચન યોજનાઓ (Reading Plans)'}
        </h1>
        <p className="text-xs sm:text-base text-vachanText-body dark:text-gray-400">
          {isEnglish
            ? 'Build a consistent daily Bible reading habit and mature in faith through guided plans.'
            : 'દરરોજ પ્રભુના વચનનું નિયમિત અધ્યયન કરીને તમારા વિશ્વાસમાં પરિપક્વ બનો.'}
        </p>
      </div>

      {/* Plans List */}
      <div className="space-y-6">
        {READING_PLANS.map((plan) => {
          const completedDays = planProgress[plan.id] || [];
          const progressPercent = Math.round((completedDays.length / plan.duration) * 100);
          const isCompleted = progressPercent >= 100;

          return (
            <div
              key={plan.id}
              onClick={() => navigate(`/plans/${plan.id}`)}
              className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border hover:border-gold hover:shadow-soft-lg transition-all cursor-pointer group flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-card"
            >
              <div className="space-y-3 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-sans font-bold bg-forest/10 dark:bg-darkBg text-forest dark:text-gold px-3 py-0.5 rounded-full border border-forest/10">
                    {plan.badge}
                  </span>
                  <span className="text-xs text-vachanText-muted font-sans font-medium">
                    {plan.category}
                  </span>
                  {isCompleted && (
                    <span className="text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" />
                      <span>{isEnglish ? 'Completed!' : 'પૂર્ણ થયું!'}</span>
                    </span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-forest-deep dark:text-ivory group-hover:text-gold transition-colors">
                  {isEnglish ? plan.englishTitle : plan.title}
                </h3>

                <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-300 leading-relaxed">
                  {plan.description}
                </p>

                {/* Progress Bar */}
                <div className="pt-2 max-w-md">
                  <div className="flex items-center justify-between text-xs text-vachanText-secondary dark:text-gray-400 mb-1.5 font-sans font-semibold">
                    <span>
                      {isEnglish ? 'Progress: ' : 'પ્રગતિ: '}
                      {completedDays.length} / {plan.duration} {isEnglish ? 'days' : 'દિવસ'}
                    </span>
                    <span className="font-bold text-gold">{progressPercent}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-darkBg overflow-hidden border border-stone-200/70/60 dark:border-darkBg-border">
                    <div
                      className="h-full bg-gradient-to-r from-forest to-gold rounded-full transition-all duration-500"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="flex-shrink-0">
                <button className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-forest dark:bg-forest-light text-ivory text-xs sm:text-sm font-bold group-hover:brightness-110 transition-all shadow-sm flex items-center justify-center gap-2 border border-gold/30">
                  <span>
                    {completedDays.length > 0
                      ? (isEnglish ? 'Continue Plan' : 'વાંચન ચાલુ રાખો')
                      : (isEnglish ? 'Start Plan' : 'યોજના શરૂ કરો')}
                  </span>
                  <ArrowRight className="w-4 h-4 text-gold group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
