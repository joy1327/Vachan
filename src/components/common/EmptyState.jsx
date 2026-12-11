import React from 'react';
import { BookOpen } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const EmptyState = ({
  icon: Icon = BookOpen,
  title,
  description,
  actionText,
  onAction,
}) => {
  const { isEnglish } = useLanguage();
  const resolvedTitle = title || (isEnglish ? 'No content available' : 'કોઈ માહિતી ઉપલબ્ધ નથી');
  const resolvedDescription =
    description ||
    (isEnglish
      ? 'Nothing was found in this section right now.'
      : 'હાલમાં આ વિભાગમાં કોઈ સામગ્રી મળી નથી.');

  return (
    <div className="text-center py-12 px-6 rounded-3xl bg-white/75 dark:bg-darkBg-card/75 border border-dashed border-sage/80 dark:border-darkBg-border font-gujarati max-w-lg mx-auto my-6 shadow-soft">
      <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-sage/50 dark:bg-darkBg flex items-center justify-center text-forest dark:text-gold border border-sage/40 dark:border-darkBg-border shadow-sm">
        <Icon className="w-7 h-7 stroke-[1.8]" aria-hidden="true" />
      </div>
      <h3 className="text-base font-bold text-forest-deep dark:text-ivory mb-1">
        {resolvedTitle}
      </h3>
      <p className="text-xs sm:text-sm text-vachanText-secondary dark:text-darkBg-muted mb-5 max-w-sm mx-auto leading-relaxed">
        {resolvedDescription}
      </p>
      {actionText && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-xl bg-forest hover:bg-forest-light text-ivory text-xs sm:text-sm font-semibold transition-all shadow-sm"
        >
          {actionText}
        </button>
      )}
    </div>
  );
};
