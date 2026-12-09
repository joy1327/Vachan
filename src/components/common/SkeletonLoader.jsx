import React from 'react';

export const SkeletonLoader = ({ count = 5 }) => {
  return (
    <div className="space-y-4 animate-pulse">
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          className="p-4 rounded-2xl bg-white/60 dark:bg-darkBg-card border border-sage/40 dark:border-darkBg-border space-y-2.5"
        >
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-sage/50 dark:bg-darkBg" />
            <div className="h-4 bg-sage/50 dark:bg-darkBg rounded w-1/4" />
          </div>
          <div className="h-4 bg-sage/30 dark:bg-darkBg/60 rounded w-full" />
          <div className="h-4 bg-sage/20 dark:bg-darkBg/40 rounded w-5/6" />
        </div>
      ))}
    </div>
  );
};
