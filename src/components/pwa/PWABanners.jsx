import React from 'react';
import { WifiOff, Download, RefreshCw, X, Share, PlusSquare, Smartphone } from 'lucide-react';
import { usePWA } from '../../context/PWAContext';
import { useLanguage } from '../../context/LanguageContext';

export const PWABanners = () => {
  const {
    isOnline,
    isInstalled,
    canInstall,
    bannerReady,
    isBannerDismissed,
    dismissBanner,
    promptInstall,
    showIOSModal,
    setShowIOSModal,
    needsUpdate,
    applyUpdate,
  } = usePWA();
  const { t } = useLanguage();

  return (
    <>
      {/* Offline Mode Indicator Strip */}
      {!isOnline && (
        <div
          role="status"
          aria-live="polite"
          className="bg-amber-50 dark:bg-amber-950/80 border-b border-amber-200 dark:border-amber-800/70 text-amber-900 dark:text-amber-100 px-4 py-2 text-xs sm:text-sm font-medium flex items-center justify-center gap-2 font-gujarati"
        >
          <WifiOff className="w-4 h-4 text-amber-700 dark:text-amber-300 flex-shrink-0" aria-hidden="true" />
          <span className="text-center">{t('pwa.offlineBanner')}</span>
        </div>
      )}

      {/* Service Worker Update Ready Banner */}
      {needsUpdate && (
        <div
          role="alert"
          className="fixed top-20 left-4 right-4 sm:left-auto sm:right-6 z-50 sm:max-w-sm bg-forest-deep text-ivory border border-gold/40 rounded-2xl p-3.5 shadow-2xl flex items-center justify-between gap-3 animate-fade-in font-gujarati"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <RefreshCw className="w-4 h-4 text-gold flex-shrink-0" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-semibold leading-snug">
              {t('pwa.updateTitle')}
            </span>
          </div>
          <button
            type="button"
            onClick={applyUpdate}
            className="px-3 py-1.5 rounded-xl bg-gold text-forest-deep hover:bg-gold-light text-xs font-bold whitespace-nowrap transition-colors shadow-xs flex-shrink-0"
          >
            {t('pwa.updateButton')}
          </button>
        </div>
      )}

      {/* Non-intrusive Install App Prompt Banner */}
      {canInstall && !isInstalled && bannerReady && !isBannerDismissed && !needsUpdate && (
        <div
          role="region"
          aria-label={t('pwa.installTitle')}
          className="fixed bottom-20 left-3 right-3 sm:left-auto sm:right-6 lg:bottom-6 z-40 sm:max-w-sm bg-white/95 dark:bg-darkBg-card/95 backdrop-blur-md border border-gold/50 dark:border-darkBg-border rounded-2xl p-4 shadow-2xl animate-slide-up font-gujarati"
        >
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-forest-deep border border-gold/40 flex items-center justify-center flex-shrink-0 shadow-sm overflow-hidden">
              <img
                src="/icons/icon-192.png"
                alt=""
                className="w-11 h-11 object-cover"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-bold text-forest-deep dark:text-ivory leading-snug">
                  {t('pwa.installTitle')}
                </h3>
                <button
                  type="button"
                  onClick={dismissBanner}
                  className="p-1 -mr-1 -mt-1 rounded-lg text-vachanText-secondary hover:text-forest dark:hover:text-gold hover:bg-stone-100 dark:hover:bg-darkBg transition-colors"
                  aria-label={t('common.close')}
                  title={t('common.close')}
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <p className="text-xs text-vachanText-body dark:text-darkBg-muted mt-1 leading-relaxed">
                {t('pwa.installSubtitle')}
              </p>

              <div className="flex items-center gap-2 mt-3">
                <button
                  type="button"
                  onClick={promptInstall}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-xl bg-forest-deep hover:bg-forest text-ivory text-xs font-bold transition-colors shadow-xs"
                >
                  <Download className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                  <span>{t('pwa.installButton')}</span>
                </button>
                <button
                  type="button"
                  onClick={dismissBanner}
                  className="px-3 py-2 min-h-[38px] rounded-xl text-xs font-semibold text-vachanText-secondary dark:text-darkBg-muted hover:bg-stone-100 dark:hover:bg-darkBg transition-colors"
                >
                  {t('pwa.dismiss')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* iOS Safari Add to Home Screen Guide Modal */}
      {showIOSModal && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4 animate-fade-in font-gujarati"
          onClick={() => setShowIOSModal(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
            className="w-full max-w-md bg-white dark:bg-darkBg-card rounded-3xl border border-stone-200 dark:border-darkBg-border shadow-2xl p-6 space-y-4 animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-forest-deep text-gold flex items-center justify-center border border-gold/40 flex-shrink-0">
                  <Smartphone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 id="ios-install-title" className="text-base font-bold text-forest-deep dark:text-ivory leading-snug">
                    {t('pwa.iosTitle')}
                  </h2>
                  <p className="text-xs text-vachanText-secondary dark:text-darkBg-muted mt-0.5">
                    {t('pwa.iosSubtitle')}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowIOSModal(false)}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-vachanText-secondary hover:text-forest dark:hover:text-gold hover:bg-stone-100 dark:hover:bg-darkBg transition-colors"
                aria-label={t('common.close')}
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <ol className="space-y-3 text-sm text-vachanText-body dark:text-gray-200">
              <li className="flex items-center gap-3 p-3 rounded-2xl bg-ivory dark:bg-darkBg border border-stone-200/70 dark:border-darkBg-border">
                <span className="w-7 h-7 rounded-lg bg-forest/10 dark:bg-gold/15 text-forest dark:text-gold flex items-center justify-center font-bold text-xs flex-shrink-0">
                  <Share className="w-4 h-4" aria-hidden="true" />
                </span>
                <span>{t('pwa.iosStep1')}</span>
              </li>
              <li className="flex items-center gap-3 p-3 rounded-2xl bg-ivory dark:bg-darkBg border border-stone-200/70 dark:border-darkBg-border">
                <span className="w-7 h-7 rounded-lg bg-forest/10 dark:bg-gold/15 text-forest dark:text-gold flex items-center justify-center font-bold text-xs flex-shrink-0">
                  <PlusSquare className="w-4 h-4" aria-hidden="true" />
                </span>
                <span>{t('pwa.iosStep2')}</span>
              </li>
              <li className="flex items-center gap-3 p-3 rounded-2xl bg-ivory dark:bg-darkBg border border-stone-200/70 dark:border-darkBg-border">
                <span className="w-7 h-7 rounded-lg bg-forest/10 dark:bg-gold/15 text-forest dark:text-gold flex items-center justify-center font-bold text-xs flex-shrink-0">
                  ✓
                </span>
                <span>{t('pwa.iosStep3')}</span>
              </li>
            </ol>

            <button
              type="button"
              onClick={() => setShowIOSModal(false)}
              className="w-full py-2.5 min-h-[44px] rounded-xl bg-forest-deep hover:bg-forest text-ivory text-sm font-bold transition-colors"
            >
              {t('pwa.iosGotIt')}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
