import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AlertTriangle, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const ConfirmationModal = ({
  isOpen,
  title,
  message,
  confirmText,
  cancelText,
  onConfirm,
  onCancel,
  isDangerous = false,
}) => {
  const { t } = useLanguage();
  const resolvedConfirm = confirmText || t('common.confirm');
  const resolvedCancel = cancelText || t('common.cancel');
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in font-gujarati"
      onClick={onCancel}
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-darkBg-card max-w-md w-full rounded-t-3xl sm:rounded-3xl shadow-soft-lg border border-sage/60 dark:border-darkBg-border p-5 sm:p-6 space-y-5 animate-slide-up sm:animate-scale-up pb-safe"
      >
        <div className="flex items-start gap-3.5">
          <div
            className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm ${
              isDangerous
                ? 'bg-rose-500/10 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400 border border-rose-500/20'
                : 'bg-gold/15 text-gold-dark dark:text-gold border border-gold/30'
            }`}
          >
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-bold text-forest-deep dark:text-ivory">
              {title}
            </h3>
            <p className="text-xs sm:text-sm text-vachanText-secondary dark:text-gray-300 mt-1 leading-relaxed">
              {message}
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label={t('common.close')}
            title={t('common.close')}
            className="p-1 rounded-xl text-vachanText-muted hover:text-vachanText-main hover:bg-sage/40 dark:hover:bg-darkBg transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="pt-2 flex items-center justify-end gap-3 border-t border-sage/30 dark:border-darkBg-border/60">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-vachanText-secondary hover:text-forest-deep dark:hover:text-ivory hover:bg-sage/40 dark:hover:bg-darkBg transition-colors"
          >
            {resolvedCancel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`px-5 py-2.5 rounded-xl text-xs font-semibold text-white shadow-sm transition-all ${
              isDangerous
                ? 'bg-rose-600 hover:bg-rose-700 shadow-rose-600/20'
                : 'bg-forest hover:bg-forest-light text-ivory shadow-forest/20'
            }`}
          >
            {resolvedConfirm}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

