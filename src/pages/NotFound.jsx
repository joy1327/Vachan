import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Home, Search, Compass, BookMarked, Sparkles } from 'lucide-react';

export const NotFound = () => {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-16 font-gujarati">
      <div className="max-w-lg w-full bg-white dark:bg-darkBg-card rounded-3xl p-8 sm:p-10 border border-sage/60 dark:border-darkBg-border shadow-soft-lg text-center space-y-6">
        
        {/* Icon Badge */}
        <div className="relative inline-flex mx-auto">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-forest-deep to-forest text-gold flex items-center justify-center shadow-soft">
            <Compass className="w-10 h-10 stroke-[1.6] animate-pulse" />
          </div>
          <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-gold text-forest-deep flex items-center justify-center text-xs font-bold shadow-sm">
            404
          </div>
        </div>

        {/* Headings */}
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sage/60 dark:bg-darkBg text-forest dark:text-gold">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span>માર્ગ મળ્યો નથી • Page Not Found</span>
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-forest-deep dark:text-ivory">
            આ પૃષ્ઠ ઉપલબ્ધ નથી
          </h1>
          <p className="text-sm text-vachanText-secondary dark:text-gray-400 max-w-sm mx-auto leading-relaxed">
            તમે જે પૃષ્ઠ શોધી રહ્યા છો તે કદાચ ખસેડાઈ ગયું છે અથવા તેનું સરનામું બદલાઈ ગયું છે. નીચેના વિકલ્પોમાંથી આગળ વધી શકો છો:
          </p>
        </div>

        {/* Scripture Quote */}
        <div className="p-4 rounded-2xl bg-ivory dark:bg-darkBg border border-sage/50 dark:border-darkBg-border/80 text-left">
          <p className="text-xs sm:text-sm text-forest-deep dark:text-ivory italic leading-relaxed">
            “તારું વચન મારા પગો માટે દીવો અને મારા માર્ગ માટે અજવાળું છે.”
          </p>
          <p className="text-[11px] text-gold dark:text-gold-light font-semibold mt-1">
            — ગીતશાસ્ત્ર ૧૧૯:૧૦૫ (Psalm 119:105)
          </p>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <Link
            to="/"
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-forest hover:bg-forest-light text-ivory text-xs font-semibold transition-all shadow-sm group"
          >
            <Home className="w-4 h-4 text-gold group-hover:scale-110 transition-transform" />
            <span>મુખ્ય પૃષ્ઠ (Home)</span>
          </Link>
          <Link
            to="/read"
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-sage/40 hover:bg-sage/70 dark:bg-darkBg dark:hover:bg-darkBg-surface text-forest-deep dark:text-ivory text-xs font-semibold border border-sage dark:border-darkBg-border transition-all"
          >
            <BookOpen className="w-4 h-4 text-forest dark:text-gold" />
            <span>બાઇબલ વાંચો (Read)</span>
          </Link>
        </div>

        {/* Quick Links */}
        <div className="pt-2 border-t border-sage/40 dark:border-darkBg-border flex items-center justify-center gap-4 text-xs text-vachanText-secondary dark:text-gray-400">
          <Link to="/search" className="hover:text-forest dark:hover:text-gold flex items-center gap-1 transition-colors">
            <Search className="w-3.5 h-3.5" />
            <span>શોધો (Search)</span>
          </Link>
          <span>•</span>
          <Link to="/daily-verse" className="hover:text-forest dark:hover:text-gold flex items-center gap-1 transition-colors">
            <BookMarked className="w-3.5 h-3.5" />
            <span>આજનું વચન (Daily Verse)</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

