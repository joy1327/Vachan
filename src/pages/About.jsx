import React, { useState } from 'react';
import {
  BookOpen,
  Heart,
  Shield,
  Send,
  Sparkles,
  Info,
  CheckCircle2,
  Mail,
  HelpCircle,
  Award,
} from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';

export const About = () => {
  const { addToast } = useToast();
  const { t, formatNumber } = useLanguage();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'validation.nameRequired';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'validation.emailRequired';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'validation.emailInvalid';
    }
    if (!formData.message.trim()) {
      nextErrors.message = 'validation.messageRequired';
    } else if (formData.message.trim().length < 10) {
      nextErrors.message = 'validation.messageTooShort';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstKey = nextErrors.name || nextErrors.email || nextErrors.message;
      addToast(t(firstKey), 'error');
      return;
    }

    setErrors({});
    setSubmitted(true);
    addToast(t('toasts.contactSent'), 'success');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 font-gujarati animate-fade-in pb-32 space-y-16">
      {/* Header & Mission Statement */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest/10 dark:bg-darkBg text-forest dark:text-gold text-xs font-bold border border-forest/10">
          <BookOpen className="w-4 h-4 text-gold" aria-hidden="true" />
          <span>{t('about.badge')}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-forest-deep dark:text-ivory leading-tight">
          {t('about.title')}
        </h1>

        <blockquote className="text-base sm:text-lg italic text-vachanText-main dark:text-gray-200 border-l-4 border-gold pl-5 py-2 text-left bg-white dark:bg-darkBg-card p-5 rounded-r-2xl border border-stone-200/80 dark:border-darkBg-border shadow-card">
          {t('about.quote')}
          <span className="block mt-1.5 font-normal font-gujarati text-xs sm:text-sm text-vachanText-body dark:text-gray-400">
            {t('about.quoteSub')}
          </span>
        </blockquote>
      </div>

      {/* Mission & Vision Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-card space-y-3">
          <div className="w-11 h-11 rounded-2xl bg-forest/10 dark:bg-darkBg text-forest dark:text-gold flex items-center justify-center border border-forest/10 dark:border-darkBg-border">
            <Heart className="w-5 h-5 text-rose-500 fill-current" aria-hidden="true" />
          </div>
          <h2 className="text-xl font-bold text-forest-deep dark:text-ivory">
            {t('about.missionTitle')}
          </h2>
          <p className="text-xs sm:text-sm text-vachanText-body dark:text-darkBg-muted leading-[1.8]">
            {t('about.missionBody')}
          </p>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-card space-y-3">
          <div className="w-11 h-11 rounded-2xl bg-gold/15 dark:bg-darkBg text-gold-dark dark:text-gold flex items-center justify-center border border-gold/30">
            <Sparkles className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="text-xl font-bold text-forest-deep dark:text-ivory">
            {t('about.visionTitle')}
          </h2>
          <p className="text-xs sm:text-sm text-vachanText-body dark:text-darkBg-muted leading-[1.8]">
            {t('about.visionBody')}
          </p>
        </div>
      </div>

      {/* How the Platform Works */}
      <div className="rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border p-6 sm:p-10 shadow-card space-y-6">
        <h2 className="text-2xl font-bold text-forest-deep dark:text-ivory">
          {t('about.howItWorks')}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-vachanText-body dark:text-darkBg-muted">
          <div className="space-y-2">
            <div className="w-8 h-8 rounded-xl bg-forest text-gold flex items-center justify-center font-bold text-sm shadow-xs border border-gold/30">
              {formatNumber(1)}
            </div>
            <h3 className="font-bold text-forest-deep dark:text-ivory">
              {t('about.step1Title')}
            </h3>
            <p className="text-xs leading-relaxed">
              {t('about.step1Desc')}
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-8 h-8 rounded-xl bg-forest text-gold flex items-center justify-center font-bold text-sm shadow-xs border border-gold/30">
              {formatNumber(2)}
            </div>
            <h3 className="font-bold text-forest-deep dark:text-ivory">
              {t('about.step2Title')}
            </h3>
            <p className="text-xs leading-relaxed">
              {t('about.step2Desc')}
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-8 h-8 rounded-xl bg-forest text-gold flex items-center justify-center font-bold text-sm shadow-xs border border-gold/30">
              {formatNumber(3)}
            </div>
            <h3 className="font-bold text-forest-deep dark:text-ivory">
              {t('about.step3Title')}
            </h3>
            <p className="text-xs leading-relaxed">
              {t('about.step3Desc')}
            </p>
          </div>
        </div>
      </div>

      {/* Bible Translation & Attribution Notice */}
      <div id="licensing" className="p-6 sm:p-8 rounded-3xl bg-forest/5 dark:bg-darkBg border border-forest/15 dark:border-darkBg-border space-y-4 shadow-card">
        <div className="flex items-center gap-2 text-forest dark:text-gold font-bold text-lg">
          <Shield className="w-5 h-5 text-gold" aria-hidden="true" />
          <span>{t('about.licensingTitle')}</span>
        </div>
        <div className="space-y-3 text-xs sm:text-sm text-vachanText-body dark:text-gray-300 leading-relaxed">
          <p>
            <strong className="text-forest dark:text-gold">{t('about.gujBibleLabel')}</strong>
            {t('about.gujBibleDesc')}
          </p>
          <p>
            <strong className="text-forest dark:text-gold">{t('about.engBibleLabel')}</strong>
            {t('about.engBibleDesc')}
          </p>
        </div>
        <p className="text-xs text-vachanText-muted dark:text-gray-400">
          {t('about.licensingFootnote')}
        </p>
      </div>

      {/* Contact Form UI */}
      <div id="contact" className="rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border p-6 sm:p-10 shadow-card space-y-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-forest-deep dark:text-ivory">
            {t('about.contactTitle')}
          </h2>
          <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-400">
            {t('about.contactSubtitle')}
          </p>
        </div>

        {submitted ? (
          <div className="p-6 rounded-2xl bg-forest/10 dark:bg-darkBg border border-forest/20 text-center space-y-3">
            <CheckCircle2 className="w-8 h-8 text-forest dark:text-gold mx-auto" aria-hidden="true" />
            <h3 className="text-base font-bold text-forest-deep dark:text-ivory">
              {t('about.thankYouTitle')}
            </h3>
            <p className="text-xs text-vachanText-secondary dark:text-darkBg-muted">
              {t('about.thankYouSubtitle')}
            </p>
            <button
              type="button"
              onClick={() => {
                setFormData({ name: '', email: '', message: '' });
                setErrors({});
                setSubmitted(false);
              }}
              className="px-4 py-2 min-h-[38px] rounded-xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border text-xs font-bold text-forest-deep dark:text-gold hover:border-gold transition-colors"
            >
              {t('about.sendAnother')}
            </button>
          </div>
        ) : (
          <form noValidate onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="about-contact-name" className="block text-xs font-bold text-vachanText-main dark:text-gray-300 mb-1">
                  {t('about.nameLabel')}
                </label>
                <input
                  id="about-contact-name"
                  type="text"
                  value={formData.name}
                  aria-invalid={Boolean(errors.name)}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: '' });
                  }}
                  placeholder={t('about.namePlaceholder')}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200/70 dark:border-darkBg-border bg-slate-50 dark:bg-darkBg text-base sm:text-sm focus:ring-2 focus:ring-gold"
                />
                {errors.name && (
                  <p role="alert" className="text-xs text-rose-600 dark:text-rose-400 mt-1 font-semibold">
                    {t(errors.name)}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="about-contact-email" className="block text-xs font-bold text-vachanText-main dark:text-gray-300 mb-1">
                  {t('about.emailLabel')}
                </label>
                <input
                  id="about-contact-email"
                  type="email"
                  value={formData.email}
                  aria-invalid={Boolean(errors.email)}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: '' });
                  }}
                  placeholder={t('about.emailPlaceholder')}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200/70 dark:border-darkBg-border bg-slate-50 dark:bg-darkBg text-base sm:text-sm focus:ring-2 focus:ring-gold"
                />
                {errors.email && (
                  <p role="alert" className="text-xs text-rose-600 dark:text-rose-400 mt-1 font-semibold">
                    {t(errors.email)}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="about-contact-message" className="block text-xs font-bold text-vachanText-main dark:text-gray-300 mb-1">
                {t('about.messageLabel')}
              </label>
              <textarea
                id="about-contact-message"
                rows={4}
                value={formData.message}
                aria-invalid={Boolean(errors.message)}
                onChange={(e) => {
                  setFormData({ ...formData, message: e.target.value });
                  if (errors.message) setErrors({ ...errors, message: '' });
                }}
                placeholder={t('about.messagePlaceholder')}
                className="w-full p-4 rounded-xl border border-stone-200/70 dark:border-darkBg-border bg-slate-50 dark:bg-darkBg text-base sm:text-sm focus:ring-2 focus:ring-gold"
              />
              {errors.message && (
                <p role="alert" className="text-xs text-rose-600 dark:text-rose-400 mt-1 font-semibold">
                  {t(errors.message)}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto justify-center px-6 py-3 min-h-[44px] rounded-xl bg-forest dark:bg-forest-light text-ivory text-xs sm:text-sm font-bold hover:brightness-110 transition-all shadow-sm flex items-center gap-2 border border-gold/30"
            >
              <Send className="w-4 h-4 text-gold" aria-hidden="true" />
              <span>{t('about.sendBtn')}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
