import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  Bookmark,
  FileText,
  Highlighter,
  Calendar,
  History,
  Trash2,
  ArrowRight,
  Shield,
  Settings,
  Sparkles,
  ExternalLink,
  Download,
  Wifi,
  WifiOff,
  CheckCircle2,
} from 'lucide-react';
import { useBible } from '../context/BibleContext';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { usePWA } from '../context/PWAContext';
import { LanguageSelector } from '../components/common/LanguageSelector';
import { ConfirmationModal } from '../components/common/ConfirmationModal';
import { EmptyState } from '../components/common/EmptyState';
import { READING_PLANS } from '../data/readingPlans';
import { bibleService } from '../services/bibleService';

export const Dashboard = () => {
  const navigate = useNavigate();
  const {
    bookmarks,
    removeBookmark,
    notes,
    deleteNote,
    highlights,
    lastRead,
    planProgress,
    clearAllData,
  } = useBible();

  const { theme, toggleTheme, fontSize, setFontSize } = useTheme();
  const { isEnglish, t, formatDate, formatNumber } = useLanguage();
  const {
    isOnline,
    isInstalled,
    canInstall,
    promptInstall,
    cacheOfflinePack,
    isCachingOffline,
  } = usePWA();

  const resolveBookName = (bookId, fallbackName) => {
    const found = bookId ? bibleService.getBookById(bookId) : null;
    if (!found) return fallbackName || bookId || '';
    return isEnglish ? found.englishName : found.name;
  };

  const [activeTab, setActiveTab] = useState('bookmarks'); // 'bookmarks' | 'notes' | 'highlights' | 'plans' | 'settings'
  const [isConfirmClearOpen, setIsConfirmClearOpen] = useState(false);

  const highlightList = Object.entries(highlights).map(([key, val]) => {
    const [bookId, chap, verse] = key.split('_');
    return {
      id: key,
      bookId,
      bookName: resolveBookName(bookId, bookId),
      chapter: Number(chap),
      verse: Number(verse),
      color: val.color,
    };
  });

  const lastReadBookName = lastRead ? resolveBookName(lastRead.bookId, lastRead.bookName) : '';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 font-gujarati animate-fade-in pb-32 space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200/70 dark:border-darkBg-border pb-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest/10 dark:bg-darkBg text-forest dark:text-gold text-xs font-bold border border-forest/10">
            <User className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t('dashboard.badge')}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-forest-deep dark:text-ivory">
            {t('dashboard.title')}
          </h1>
          <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-400">
            {t('dashboard.subtitle')}
          </p>
        </div>

        {/* Continue Last Read Button */}
        {lastRead && (
          <button
            type="button"
            onClick={() => navigate(`/read/${lastRead.bookId}/${lastRead.chapter}`)}
            className="px-5 py-3 rounded-2xl bg-forest dark:bg-forest-light text-ivory text-xs sm:text-sm font-bold hover:brightness-110 transition-all shadow-sm flex items-center gap-2 border border-gold/30"
          >
            <History className="w-4 h-4 text-gold" aria-hidden="true" />
            <span>
              {t('dashboard.continueReading', { book: lastReadBookName, chapter: lastRead.chapter })}
            </span>
          </button>
        )}
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label={t('dashboard.tabsLabel')}
        className="flex items-center gap-2 border-b border-stone-200/70 dark:border-darkBg-border pb-4 overflow-x-auto scrollbar-none"
      >
        {[
          {
            id: 'bookmarks',
            label: t('dashboard.tabBookmarks', { count: formatNumber(bookmarks.length) }),
            icon: Bookmark,
          },
          {
            id: 'notes',
            label: t('dashboard.tabNotes', { count: formatNumber(notes.length) }),
            icon: FileText,
          },
          {
            id: 'highlights',
            label: t('dashboard.tabHighlights', { count: formatNumber(highlightList.length) }),
            icon: Highlighter,
          },
          {
            id: 'plans',
            label: t('dashboard.tabPlans'),
            icon: Calendar,
          },
          {
            id: 'settings',
            label: t('dashboard.tabSettings'),
            icon: Settings,
          },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap shrink-0 px-4 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-forest text-gold-light dark:bg-forest-light dark:text-ivory shadow-soft font-bold'
                  : 'bg-white dark:bg-darkBg text-vachanText-body dark:text-darkBg-muted hover:bg-slate-100 dark:hover:bg-darkBg-hover border border-stone-200/70 dark:border-darkBg-border'
              }`}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: BOOKMARKS */}
      {activeTab === 'bookmarks' && (
        <div className="space-y-4">
          {bookmarks.length === 0 ? (
            <EmptyState
              icon={Bookmark}
              title={t('dashboard.emptyBookmarksTitle')}
              description={t('dashboard.emptyBookmarksDesc')}
              actionText={t('dashboard.goToReader')}
              onAction={() => navigate('/read')}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bookmarks.map((b) => {
                const displayBook = resolveBookName(b.bookId, b.bookName);
                return (
                  <div
                    key={b.id}
                    className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-card flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-forest dark:text-gold font-sans bg-forest/10 dark:bg-darkBg px-3 py-1 rounded-lg border border-forest/10">
                          {displayBook} {b.chapter}:{b.verse}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeBookmark(b.id)}
                          className="w-9 h-9 flex items-center justify-center text-vachanText-secondary hover:text-red-500 rounded-lg transition-colors"
                          title={t('common.removeBookmark')}
                          aria-label={`${t('common.removeBookmark')}: ${displayBook} ${b.chapter}:${b.verse}`}
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="text-xs sm:text-sm text-vachanText-main dark:text-gray-200 leading-relaxed font-gujarati">
                        "{b.text}"
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 dark:border-darkBg-border flex items-center justify-end">
                      <Link
                        to={`/read/${b.bookId}/${b.chapter}`}
                        className="text-xs font-bold text-forest dark:text-gold hover:underline flex items-center gap-1"
                      >
                        <span>{t('dashboard.readFullChapter')}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: NOTES */}
      {activeTab === 'notes' && (
        <div className="space-y-4">
          {notes.length === 0 ? (
            <EmptyState
              icon={FileText}
              title={t('dashboard.emptyNotesTitle')}
              description={t('dashboard.emptyNotesDesc')}
              actionText={t('dashboard.goToReader')}
              onAction={() => navigate('/read')}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {notes.map((n) => {
                const displayBook = resolveBookName(n.bookId, n.bookName);
                return (
                  <div
                    key={n.id}
                    className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-card space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-forest dark:text-gold font-sans bg-forest/10 dark:bg-darkBg px-3 py-1 rounded-lg border border-forest/10">
                        {displayBook} {n.chapter}:{n.verse}
                      </span>
                      <button
                        type="button"
                        onClick={() => deleteNote(n.id)}
                        className="w-9 h-9 flex items-center justify-center text-vachanText-secondary hover:text-red-500 rounded-lg transition-colors"
                        title={t('reader.deleteNote')}
                        aria-label={`${t('reader.deleteNote')}: ${displayBook} ${n.chapter}:${n.verse}`}
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="p-3 rounded-xl bg-ivory dark:bg-darkBg text-xs italic text-vachanText-body dark:text-darkBg-muted border border-stone-200/70 dark:border-darkBg-border">
                      "{n.verseText || t('dashboard.scripturePassage')}"
                    </div>

                    <div className="text-xs sm:text-sm font-gujarati text-vachanText-main dark:text-gray-100 whitespace-pre-line leading-relaxed">
                      <strong className="text-forest dark:text-gold">{t('common.noteLabel')} </strong>
                      {n.note}
                    </div>

                    <div className="pt-2 border-t border-slate-100 dark:border-darkBg-border flex items-center justify-between text-[11px] text-vachanText-muted">
                      <span>
                        {n.updatedAt ? formatDate(n.updatedAt) : t('common.recently')}
                      </span>
                      <Link
                        to={`/read/${n.bookId}/${n.chapter}`}
                        className="text-forest dark:text-gold font-bold hover:underline"
                      >
                        {t('dashboard.viewChapter')}
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: HIGHLIGHTS */}
      {activeTab === 'highlights' && (
        <div className="space-y-4">
          {highlightList.length === 0 ? (
            <EmptyState
              icon={Highlighter}
              title={t('dashboard.emptyHighlightsTitle')}
              description={t('dashboard.emptyHighlightsDesc')}
              actionText={t('dashboard.startReading')}
              onAction={() => navigate('/read')}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
              {highlightList.map((h) => (
                <Link
                  key={h.id}
                  to={`/read/${h.bookId}/${h.chapter}`}
                  className="p-4 rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border hover:border-gold hover:dark:bg-darkBg-hover transition-all flex items-center justify-between shadow-2xs"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`w-3.5 h-3.5 rounded-full ${
                        h.color === 'gold'
                          ? 'bg-[#C6A15B]'
                          : h.color === 'sage'
                          ? 'bg-[#6E987B]'
                          : h.color === 'rose'
                          ? 'bg-[#F472B6]'
                          : 'bg-[#38BDF8]'
                      }`}
                    />
                    <span className="text-sm font-bold text-forest-deep dark:text-ivory font-sans">
                      {h.bookName} {h.chapter}:{h.verse}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-vachanText-secondary dark:text-darkBg-muted" aria-hidden="true" />
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: READING PLANS PROGRESS */}
      {activeTab === 'plans' && (
        <div className="space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border space-y-5 shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-forest-deep dark:text-ivory">
                  {t('dashboard.plansHeading')}
                </h2>
                <p className="text-xs sm:text-sm text-vachanText-body dark:text-darkBg-muted mt-1">
                  {t('dashboard.plansSubtitle')}
                </p>
              </div>
              <Link
                to="/plans"
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-xl bg-forest dark:bg-forest-light text-ivory text-xs font-bold hover:brightness-110 transition-all border border-gold/30 shadow-sm"
              >
                <span>{t('dashboard.viewAllPlans')}</span>
                <ArrowRight className="w-4 h-4 text-gold" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {READING_PLANS.map((plan) => {
                const doneDays = planProgress[plan.id] || [];
                const pct = Math.round((doneDays.length / plan.duration) * 100);
                return (
                  <Link
                    key={plan.id}
                    to={`/plans/${plan.id}`}
                    className="p-4 sm:p-5 rounded-2xl bg-ivory/70 dark:bg-darkBg border border-stone-200/80 dark:border-darkBg-border hover:border-gold transition-all space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-forest-deep dark:text-ivory">
                        {isEnglish ? plan.englishTitle : plan.title}
                      </h3>
                      <span className="text-xs font-sans font-bold text-gold-dark dark:text-gold shrink-0">
                        {formatNumber(pct)}%
                      </span>
                    </div>
                    <div
                      role="progressbar"
                      aria-valuenow={pct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="w-full h-2 rounded-full bg-slate-200/80 dark:bg-darkBg-card overflow-hidden"
                    >
                      <div
                        className="h-full bg-gradient-to-r from-forest to-gold rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <p className="text-xs text-vachanText-secondary dark:text-darkBg-muted font-sans">
                      {t('dashboard.daysCompleted', { done: formatNumber(doneDays.length), total: formatNumber(plan.duration) })}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: SETTINGS & DATA PRIVACY */}
      {activeTab === 'settings' && (
        <div className="space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border space-y-6 shadow-soft">
            <h2 className="text-xl font-bold text-forest-deep dark:text-ivory">
              {t('dashboard.settingsHeading')}
            </h2>

            {/* Language Selection Setting */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200/70 dark:border-darkBg-border">
              <div>
                <h3 className="text-sm font-bold text-vachanText-main dark:text-gray-200">
                  {t('dashboard.langSettingTitle')}
                </h3>
                <p className="text-xs text-vachanText-body dark:text-darkBg-muted">
                  {t('dashboard.langSettingDesc')}
                </p>
              </div>
              <LanguageSelector variant="segmented" />
            </div>

            {/* Reading theme setting */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200/70 dark:border-darkBg-border">
              <div>
                <h3 className="text-sm font-bold text-vachanText-main dark:text-gray-200">
                  {t('dashboard.themeSettingTitle')}
                </h3>
                <p className="text-xs text-vachanText-body dark:text-darkBg-muted">
                  {t('dashboard.themeSettingDesc')}
                </p>
              </div>
              <button
                type="button"
                onClick={toggleTheme}
                className="self-start sm:self-auto px-4 py-2 min-h-[40px] rounded-xl bg-slate-100 dark:bg-darkBg text-xs font-bold text-forest-deep dark:text-gold border border-stone-200/70 dark:border-darkBg-border shrink-0"
              >
                {theme === 'dark' ? t('theme.darkMode') : t('theme.lightMode')}
              </button>
            </div>

            {/* Font size */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200/70 dark:border-darkBg-border">
              <div>
                <label htmlFor="dashboard-font-size" className="text-sm font-bold text-vachanText-main dark:text-gray-200 block">
                  {t('dashboard.fontSizeTitle')}
                </label>
                <p className="text-xs text-vachanText-body dark:text-darkBg-muted">
                  {t('dashboard.fontSizeDesc')}
                </p>
              </div>
              <select
                id="dashboard-font-size"
                value={fontSize}
                onChange={(e) => setFontSize(e.target.value)}
                className="self-start sm:self-auto px-3 py-2 min-h-[40px] rounded-xl border border-stone-200/70 dark:border-darkBg-border bg-white dark:bg-darkBg text-base sm:text-xs font-bold shrink-0"
              >
                <option value="sm">{t('dashboard.fontSmallOpt')}</option>
                <option value="base">{t('dashboard.fontBaseOpt')}</option>
                <option value="lg">{t('dashboard.fontLargeOpt')}</option>
                <option value="xl">{t('dashboard.fontXlOpt')}</option>
              </select>
            </div>

            {/* App Installation & Offline Access */}
            <div className="pb-5 border-b border-stone-200/70 dark:border-darkBg-border space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-vachanText-main dark:text-gray-200 flex items-center gap-2">
                    <span>{t('pwa.settingsTitle')}</span>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                        isOnline
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                          : 'bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                      }`}
                    >
                      {isOnline ? <Wifi className="w-3 h-3" aria-hidden="true" /> : <WifiOff className="w-3 h-3" aria-hidden="true" />}
                      {isOnline ? t('pwa.onlineStatus') : t('pwa.offlineStatus')}
                    </span>
                  </h3>
                  <p className="text-xs text-vachanText-body dark:text-darkBg-muted mt-0.5">
                    {t('pwa.settingsDesc')}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {isInstalled ? (
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-xl bg-forest/10 dark:bg-gold/15 text-forest dark:text-gold text-xs font-bold border border-forest/20 dark:border-gold/30">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>{t('pwa.installedBadge')}</span>
                    </span>
                  ) : (
                    canInstall && (
                      <button
                        type="button"
                        onClick={promptInstall}
                        className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-xl bg-forest-deep hover:bg-forest text-ivory text-xs font-bold transition-colors shadow-xs"
                      >
                        <Download className="w-4 h-4 text-gold" aria-hidden="true" />
                        <span>{t('pwa.installApp')}</span>
                      </button>
                    )
                  )}

                  <button
                    type="button"
                    onClick={cacheOfflinePack}
                    disabled={isCachingOffline}
                    className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-xl bg-slate-100 dark:bg-darkBg hover:border-gold text-forest-deep dark:text-gold text-xs font-bold border border-stone-200/70 dark:border-darkBg-border transition-colors disabled:opacity-60"
                  >
                    <Download className="w-4 h-4 text-gold" aria-hidden="true" />
                    <span>
                      {isCachingOffline ? t('pwa.cacheOfflineWorking') : t('pwa.cacheOfflineBtn')}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Privacy notice box */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-darkBg border border-stone-200/70 dark:border-darkBg-border text-xs leading-relaxed text-vachanText-body dark:text-gray-400 flex items-start gap-3">
              <Shield className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <strong className="text-forest dark:text-gold">
                  {t('dashboard.storageNoticeTitle')}
                </strong>
                {t('dashboard.storageNoticeBody')}
              </div>
            </div>

            {/* Clear All Data */}
            <div className="pt-4 border-t border-stone-200/70 dark:border-darkBg-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 className="text-sm font-bold text-red-600 dark:text-red-400">
                  {t('dashboard.clearAllTitle')}
                </h4>
                <p className="text-xs text-vachanText-body dark:text-gray-400">
                  {t('dashboard.clearAllDesc')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsConfirmClearOpen(true)}
                className="self-start sm:self-auto px-4 py-2.5 sm:py-2 rounded-xl bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 hover:bg-red-100 text-xs font-bold transition-colors flex items-center gap-1.5 border border-red-200 dark:border-red-900 shrink-0"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
                <span>{t('dashboard.clearAllBtn')}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal for Clearing Data */}
      <ConfirmationModal
        isOpen={isConfirmClearOpen}
        title={t('dashboard.clearConfirmTitle')}
        message={t('dashboard.clearConfirmMsg')}
        confirmText={t('dashboard.clearConfirmBtn')}
        cancelText={t('common.cancel')}
        isDangerous={true}
        onConfirm={() => {
          clearAllData();
          setIsConfirmClearOpen(false);
        }}
        onCancel={() => setIsConfirmClearOpen(false)}
      />
    </div>
  );
};
