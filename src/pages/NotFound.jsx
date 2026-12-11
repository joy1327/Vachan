import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Home, Search, Compass, BookMarked, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const NotFound = () => {
  const { t, formatNumber } = useLanguage();

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-16 font-gujarati">
      <div className="max-w-lg w-full bg-white dark:bg-darkBg-card rounded-3xl p-8 sm:p-10 border border-sage/60 dark:border-darkBg-border shadow-soft-lg text-center space-y-6">
        
        {/* Icon Badge */}
        <div className="relative inline-flex mx-auto">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-forest-deep to-forest text-gold flex items-center justify-center shadow-soft">
            <Compass className="w-10 h-10 stroke-[1.6] animate-pulse" aria-hidden="true" />
          </div>
          <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-gold text-forest-deep flex items-center justify-center text-xs font-bold shadow-sm">
            {formatNumber(404)}
          </div>
        </div>

        {/* Headings */}
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sage/60 dark:bg-darkBg text-forest dark:text-gold">
            <Sparkles className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
            <span>{t('notFound.badge')}</span>
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-forest-deep dark:text-ivory">
            {t('notFound.title')}
          </h1>
          <p className="text-sm text-vachanText-secondary dark:text-gray-400 max-w-sm mx-auto leading-relaxed">
            {t('notFound.description')}
          </p>
        </div>

        {/* Scripture Quote */}
        <div className="p-4 rounded-2xl bg-ivory dark:bg-darkBg border border-sage/50 dark:border-darkBg-border/80 text-left">
          <p className="text-xs sm:text-sm text-forest-deep dark:text-ivory italic leading-relaxed">
            {t('notFound.quote')}
          </p>
          <p className="text-[11px] text-gold dark:text-gold-light font-semibold mt-1">
            {t('notFound.quoteRef')}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <Link
            to="/"
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-forest hover:bg-forest-light text-ivory text-xs font-semibold transition-all shadow-sm group"
          >
            <Home className="w-4 h-4 text-gold group-hover:scale-110 transition-transform" aria-hidden="true" />
            <span>{t('notFound.homeBtn')}</span>
          </Link>
          <Link
            to="/read"
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-sage/40 hover:bg-sage/70 dark:bg-darkBg dark:hover:bg-darkBg-surface text-forest-deep dark:text-ivory text-xs font-semibold border border-sage dark:border-darkBg-border transition-all"
          >
            <BookOpen className="w-4 h-4 text-forest dark:text-gold" aria-hidden="true" />
            <span>{t('notFound.readBtn')}</span>
          </Link>
        </div>

        {/* Quick Links */}
        <div className="pt-2 border-t border-sage/40 dark:border-darkBg-border flex items-center justify-center gap-4 text-xs text-vachanText-secondary dark:text-gray-400">
          <Link to="/search" className="hover:text-forest dark:hover:text-gold flex items-center gap-1 transition-colors">
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t('notFound.searchLink')}</span>
          </Link>
          <span aria-hidden="true">•</span>
          <Link to="/daily-verse" className="hover:text-forest dark:hover:text-gold flex items-center gap-1 transition-colors">
            <BookMarked className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t('notFound.dailyLink')}</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

