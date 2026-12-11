import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Users, Send, ShieldCheck, AlertCircle } from 'lucide-react';
import { storageService } from '../../services/storageService';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../context/LanguageContext';

export const PrayerRequestModal = ({ isOpen, onClose, onAdded }) => {
  const { addToast } = useToast();
  const { t } = useLanguage();
  const rawCats = t('prayer.requestCategories');
  const categories = Array.isArray(rawCats) ? rawCats : [];

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [consent, setConsent] = useState(false);
  const [errorKey, setErrorKey] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setErrorKey('');
    setTitle('');
    setAuthor('');
    setLocation('');
    setCategory(categories[0] || '');
    setDescription('');
    setConsent(false);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setErrorKey('validation.prayerTitleDescRequired');
      addToast(t('validation.prayerTitleDescRequired'), 'error');
      return;
    }
    if (!consent) {
      setErrorKey('validation.prayerConsentRequired');
      addToast(t('validation.prayerConsentRequired'), 'error');
      return;
    }

    setErrorKey('');
    const newReq = {
      title: title.trim(),
      author: author.trim() || t('prayer.requestDefaultAuthor'),
      location: location.trim() || t('prayer.requestDefaultLocation'),
      category: category || categories[0] || '',
      description: description.trim(),
      consentVerified: true,
    };

    storageService.addCommunityPrayer(newReq);
    addToast(t('toasts.communityPrayerAdded'), 'success');
    if (onAdded) onAdded();
    onClose();
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in font-gujarati"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-darkBg-card max-w-lg w-full max-h-[92dvh] rounded-t-3xl sm:rounded-3xl border border-sage/60 dark:border-darkBg-border shadow-soft-lg flex flex-col overflow-hidden animate-slide-up sm:animate-scale-up pb-safe"
      >
        <div className="p-4 sm:p-5 border-b border-sage/40 dark:border-darkBg-border flex items-center justify-between bg-ivory dark:bg-darkBg shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-forest-deep text-gold flex items-center justify-center shadow-sm">
              <Users className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-bold text-forest-deep dark:text-ivory leading-tight">
                {t('prayer.requestModalTitle')}
              </h3>
              <p className="text-xs text-vachanText-secondary dark:text-gray-400 font-sans">
                {t('prayer.requestModalSub')}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('common.close')}
            title={t('common.close')}
            className="p-1.5 rounded-xl text-vachanText-muted hover:text-vachanText-main hover:bg-sage/40 dark:hover:bg-darkBg transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form noValidate onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 overflow-y-auto flex-1 min-h-0">
          {errorKey && (
            <div role="alert" className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs font-semibold">
              {t(errorKey)}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label htmlFor="req-prayer-title" className="block text-xs font-bold text-forest-deep dark:text-gray-200 mb-1.5">
                {t('prayer.requestTitleLabel')}
              </label>
              <input
                id="req-prayer-title"
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (errorKey) setErrorKey('');
                }}
                placeholder={t('prayer.requestTitlePlaceholder')}
                className="w-full px-4 py-2.5 rounded-2xl border border-sage/80 dark:border-darkBg-border bg-ivory/50 dark:bg-darkBg text-forest-deep dark:text-white text-base sm:text-sm focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
              />
            </div>
            <div>
              <label htmlFor="req-prayer-category" className="block text-xs font-bold text-forest-deep dark:text-gray-200 mb-1.5">
                {t('prayer.requestCategoryLabel')}
              </label>
              <select
                id="req-prayer-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2.5 rounded-2xl border border-sage/80 dark:border-darkBg-border bg-ivory/50 dark:bg-darkBg text-forest-deep dark:text-white text-base sm:text-sm focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="req-prayer-author" className="block text-xs font-bold text-forest-deep dark:text-gray-200 mb-1.5">
                {t('prayer.requestAuthorLabel')}
              </label>
              <input
                id="req-prayer-author"
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder={t('prayer.requestAuthorPlaceholder')}
                className="w-full px-4 py-2.5 sm:py-2 rounded-2xl border border-sage/80 dark:border-darkBg-border bg-ivory/50 dark:bg-darkBg text-forest-deep dark:text-white text-base sm:text-sm focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
              />
            </div>
            <div>
              <label htmlFor="req-prayer-location" className="block text-xs font-bold text-forest-deep dark:text-gray-200 mb-1.5">
                {t('prayer.requestLocationLabel')}
              </label>
              <input
                id="req-prayer-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder={t('prayer.requestLocationPlaceholder')}
                className="w-full px-4 py-2.5 sm:py-2 rounded-2xl border border-sage/80 dark:border-darkBg-border bg-ivory/50 dark:bg-darkBg text-forest-deep dark:text-white text-base sm:text-sm focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
              />
            </div>
          </div>

          <div>
            <label htmlFor="req-prayer-description" className="block text-xs font-bold text-forest-deep dark:text-gray-200 mb-1.5">
              {t('prayer.requestDescLabel')}
            </label>
            <textarea
              id="req-prayer-description"
              rows={3}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (errorKey) setErrorKey('');
              }}
              placeholder={t('prayer.requestDescPlaceholder')}
              className="w-full p-4 rounded-2xl border border-sage/80 dark:border-darkBg-border bg-ivory/50 dark:bg-darkBg text-forest-deep dark:text-white text-base sm:text-sm focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
            />
          </div>

          {/* Consent Checkbox */}
          <div className="flex items-start gap-2.5 pt-1">
            <input
              type="checkbox"
              id="prayer-consent"
              checked={consent}
              onChange={(e) => {
                setConsent(e.target.checked);
                if (errorKey) setErrorKey('');
              }}
              className="mt-1 rounded text-forest focus:ring-gold accent-forest h-4 w-4 cursor-pointer"
            />
            <label htmlFor="prayer-consent" className="text-xs text-vachanText-secondary dark:text-gray-300 leading-snug cursor-pointer select-none">
              {t('prayer.requestConsent')}
            </label>
          </div>

          <div className="text-[11px] bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 p-3 rounded-2xl text-amber-900 dark:text-amber-200 flex items-start gap-2 leading-relaxed">
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-700 dark:text-amber-300" aria-hidden="true" />
            <span>
              {t('prayer.requestDemoNote')}
            </span>
          </div>

          <div className="pt-2 flex items-center justify-end gap-3 border-t border-sage/30 dark:border-darkBg-border/60">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-2xl text-xs font-semibold text-vachanText-secondary hover:text-forest-deep dark:hover:text-ivory hover:bg-sage/40 dark:hover:bg-darkBg transition-colors"
            >
              {t('common.cancel')}
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-2xl text-xs font-semibold bg-forest text-ivory hover:bg-forest-light flex items-center gap-2 shadow-sm transition-all"
            >
              <Send className="w-4 h-4 text-gold" aria-hidden="true" />
              <span>{t('prayer.submitRequestAction')}</span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};
