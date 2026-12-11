import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { useLanguage } from './LanguageContext';
import { useToast } from './ToastContext';

const PWAContext = createContext();

const DISMISS_STORAGE_KEY = 'vachan_pwa_banner_dismissed_at';
const DISMISS_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function detectIsIOS() {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent || '';
  const isAppleDevice = /iPad|iPhone|iPod/.test(ua);
  const isIPadDesktopMode = window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1;
  return (isAppleDevice || isIPadDesktopMode) && !window.MSStream;
}

function detectIsStandalone() {
  if (typeof window === 'undefined') return false;
  const displayStandalone = window.matchMedia && window.matchMedia('(display-mode: standalone)').matches;
  const iosStandalone = window.navigator.standalone === true;
  return Boolean(displayStandalone || iosStandalone);
}

function getInitialDismissed() {
  try {
    const raw = localStorage.getItem(DISMISS_STORAGE_KEY);
    if (!raw) return false;
    const timestamp = Number(raw);
    if (!Number.isFinite(timestamp)) return false;
    return Date.now() - timestamp < DISMISS_TTL_MS;
  } catch {
    return false;
  }
}

export const PWAProvider = ({ children }) => {
  const { t } = useLanguage();
  const { addToast } = useToast();
  const tRef = useRef(t);

  useEffect(() => {
    tRef.current = t;
  }, [t]);

  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [isInstalled, setIsInstalled] = useState(detectIsStandalone);
  const [isIOS] = useState(detectIsIOS);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showIOSModal, setShowIOSModal] = useState(false);
  const [isBannerDismissed, setIsBannerDismissed] = useState(getInitialDismissed);
  const [bannerReady, setBannerReady] = useState(false);

  const [registration, setRegistration] = useState(null);
  const [waitingWorker, setWaitingWorker] = useState(null);
  const [needsUpdate, setNeedsUpdate] = useState(false);
  const [isCachingOffline, setIsCachingOffline] = useState(false);

  // Subtle delay before displaying the floating install banner on initial page load
  useEffect(() => {
    const timer = setTimeout(() => setBannerReady(true), 3500);
    return () => clearTimeout(timer);
  }, []);

  // Track online / offline connectivity transitions
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      addToast(tRef.current('pwa.backOnlineToast'), 'success', 3000);
    };
    const handleOffline = () => {
      setIsOnline(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [addToast]);

  // Listen for browser installability & installed events + standalone media changes
  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setIsInstalled(true);
      setShowIOSModal(false);
      addToast(tRef.current('pwa.installedToast'), 'success', 4000);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    const mediaQuery = window.matchMedia ? window.matchMedia('(display-mode: standalone)') : null;
    const handleDisplayModeChange = (e) => {
      if (e.matches) {
        setIsInstalled(true);
        setDeferredPrompt(null);
      }
    };
    if (mediaQuery && mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleDisplayModeChange);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      if (mediaQuery && mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleDisplayModeChange);
      }
    };
  }, [addToast]);

  // Register Service Worker and wire update detection
  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
      return;
    }

    let reloading = false;
    const handleControllerChange = () => {
      if (reloading) return;
      reloading = true;
      window.location.reload();
    };

    navigator.serviceWorker.addEventListener('controllerchange', handleControllerChange);

    navigator.serviceWorker
      .register('/sw.js', { scope: '/' })
      .then((reg) => {
        setRegistration(reg);

        if (reg.waiting && navigator.serviceWorker.controller) {
          setWaitingWorker(reg.waiting);
          setNeedsUpdate(true);
        }

        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing;
          if (!newWorker) return;
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              setWaitingWorker(newWorker);
              setNeedsUpdate(true);
            }
          });
        });
      })
      .catch(() => {
        // Ignore silent failure on unsupported private browsing contexts
      });

    return () => {
      navigator.serviceWorker.removeEventListener('controllerchange', handleControllerChange);
    };
  }, []);

  const dismissBanner = useCallback(() => {
    setIsBannerDismissed(true);
    try {
      localStorage.setItem(DISMISS_STORAGE_KEY, String(Date.now()));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const canShowIOSInstall = isIOS && !isInstalled;
  const canInstall = !isInstalled && (Boolean(deferredPrompt) || canShowIOSInstall);

  const promptInstall = useCallback(async () => {
    if (isInstalled) return;

    if (deferredPrompt) {
      deferredPrompt.prompt();
      try {
        const choice = await deferredPrompt.userChoice;
        if (choice && choice.outcome === 'accepted') {
          setDeferredPrompt(null);
          dismissBanner();
        } else {
          addToast(tRef.current('pwa.installCancelledToast'), 'info', 3000);
        }
      } catch {
        // Ignore prompt failure
      }
      return;
    }

    if (canShowIOSInstall) {
      setShowIOSModal(true);
    }
  }, [isInstalled, deferredPrompt, canShowIOSInstall, dismissBanner, addToast]);

  const applyUpdate = useCallback(() => {
    if (waitingWorker) {
      waitingWorker.postMessage({ type: 'SKIP_WAITING' });
      setNeedsUpdate(false);
    } else if (registration && registration.waiting) {
      registration.waiting.postMessage({ type: 'SKIP_WAITING' });
      setNeedsUpdate(false);
    }
  }, [waitingWorker, registration]);

  const cacheOfflinePack = useCallback(() => {
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
      addToast(tRef.current('pwa.cacheOfflineUnavailable'), 'info', 3500);
      return;
    }

    const activeController = navigator.serviceWorker.controller || (registration && registration.active);
    if (!activeController) {
      addToast(tRef.current('pwa.cacheOfflineUnavailable'), 'info', 3500);
      return;
    }

    setIsCachingOffline(true);
    const channel = new MessageChannel();
    channel.port1.onmessage = (event) => {
      setIsCachingOffline(false);
      const count = event.data && event.data.count ? event.data.count : 0;
      addToast(tRef.current('pwa.cacheOfflineSuccess', { count }), 'success', 4500);
    };

    activeController.postMessage({ type: 'CACHE_CORE_OFFLINE' }, [channel.port2]);
  }, [registration, addToast]);

  return (
    <PWAContext.Provider
      value={{
        isOnline,
        isInstalled,
        isIOS,
        canInstall,
        canShowIOSInstall,
        bannerReady,
        isBannerDismissed,
        dismissBanner,
        showIOSModal,
        setShowIOSModal,
        needsUpdate,
        applyUpdate,
        promptInstall,
        cacheOfflinePack,
        isCachingOffline,
        swReady: Boolean(registration),
      }}
    >
      {children}
    </PWAContext.Provider>
  );
};

export const usePWA = () => {
  const ctx = useContext(PWAContext);
  if (!ctx) {
    throw new Error('usePWA must be used within a PWAProvider');
  }
  return ctx;
};
