import React, { useState } from 'react';
import {
  Heart,
  Sun,
  Moon,
  Wind,
  Users,
  Shield,
  Plus,
  Trash2,
  Edit3,
  CheckCircle2,
  Lock,
  Copy,
} from 'lucide-react';
import { GUIDED_PRAYERS, SAMPLE_COMMUNITY_PRAYERS } from '../data/prayersData';
import { storageService } from '../services/storageService';
import { PrayerJournalModal } from '../components/prayer/PrayerJournalModal';
import { PrayerRequestModal } from '../components/prayer/PrayerRequestModal';
import { ConfirmationModal } from '../components/common/ConfirmationModal';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';
import { copyToClipboard } from '../utils/shareUtils';

const PRAYED_IDS_KEY = 'vachan_prayed_community_v1';

export const Prayer = () => {
  const { addToast } = useToast();
  const { isEnglish, t, formatDate, formatNumber } = useLanguage();
  const [activeTab, setActiveTab] = useState('guided'); // 'guided' | 'journal' | 'community'
  const [selectedGuidedId, setSelectedGuidedId] = useState(GUIDED_PRAYERS[0].id);
  const selectedGuidedPrayer = GUIDED_PRAYERS.find((p) => p.id === selectedGuidedId) || GUIDED_PRAYERS[0];

  // Private journal state
  const [journalPrayers, setJournalPrayers] = useState(() => storageService.getPrayerJournal());
  const [isJournalModalOpen, setIsJournalModalOpen] = useState(false);
  const [editingPrayer, setEditingPrayer] = useState(null);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);

  // Community requests state
  const [communityPrayers, setCommunityPrayers] = useState(() => {
    const local = storageService.getCommunityPrayers();
    return [...local, ...SAMPLE_COMMUNITY_PRAYERS];
  });
  const [prayedIds, setPrayedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(PRAYED_IDS_KEY) || '[]');
    } catch {
      return [];
    }
  });
  const [isCommunityModalOpen, setIsCommunityModalOpen] = useState(false);

  const handleToggleCommunityPray = (id) => {
    const alreadyPrayed = prayedIds.includes(id);
    const nextIds = alreadyPrayed ? prayedIds.filter((x) => x !== id) : [...prayedIds, id];
    setPrayedIds(nextIds);
    try {
      localStorage.setItem(PRAYED_IDS_KEY, JSON.stringify(nextIds));
    } catch {}
    addToast(
      alreadyPrayed ? t('toasts.communityUnprayed') : t('toasts.communityPrayed'),
      'success'
    );
  };

  // Journal handlers
  const handleSaveJournalPrayer = (prayerItem) => {
    const updated = storageService.savePrayer(prayerItem);
    setJournalPrayers(updated);
    addToast(t('toasts.prayerSaved'), 'success');
  };

  const handleDeleteJournalPrayer = (id) => {
    const updated = storageService.deletePrayer(id);
    setJournalPrayers(updated);
    addToast(t('toasts.prayerDeleted'), 'info');
  };

  const handleToggleAnswered = (id) => {
    const updated = storageService.togglePrayerAnswered(id);
    setJournalPrayers(updated);
    addToast(t('toasts.prayerStatusUpdated'), 'success');
  };

  const handleCopyPrayer = async (text) => {
    const copied = await copyToClipboard(text);
    if (copied) {
      addToast(t('toasts.prayerCopied'), 'success');
    } else {
      addToast(t('toasts.verseCopyFailed'), 'error');
    }
  };

  const activePrayerTitle = isEnglish
    ? (selectedGuidedPrayer.englishTitle || selectedGuidedPrayer.gujaratiTitle)
    : selectedGuidedPrayer.gujaratiTitle;
  const activePrayerCategory = isEnglish
    ? (selectedGuidedPrayer.englishCategory || selectedGuidedPrayer.category)
    : selectedGuidedPrayer.category;
  const activePrayerVerseRef = isEnglish
    ? (selectedGuidedPrayer.englishVerseRef || selectedGuidedPrayer.verseRef)
    : selectedGuidedPrayer.verseRef;
  const activePrayerVerseText = isEnglish
    ? (selectedGuidedPrayer.englishVerseText || selectedGuidedPrayer.verseText)
    : selectedGuidedPrayer.verseText;
  const activePrayerBody = isEnglish
    ? (selectedGuidedPrayer.englishBody || selectedGuidedPrayer.body)
    : selectedGuidedPrayer.body;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 font-gujarati animate-fade-in pb-32 space-y-10">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest/10 dark:bg-darkBg text-forest dark:text-gold text-xs font-bold border border-forest/10">
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" aria-hidden="true" />
          <span>{t('prayer.badge')}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-forest-deep dark:text-ivory">
          {t('prayer.title')}
        </h1>
        <p className="text-xs sm:text-base text-vachanText-body dark:text-gray-400">
          {t('prayer.subtitle')}
        </p>
      </div>

      {/* Navigation Tabs */}
      <div
        role="tablist"
        aria-label={t('prayer.tabsLabel')}
        className="flex items-center sm:justify-center gap-2 border-b border-stone-200/70 dark:border-darkBg-border pb-4 overflow-x-auto scrollbar-none"
      >
        {[
          { id: 'guided', label: t('prayer.tabGuided') },
          { id: 'journal', label: t('prayer.tabJournal') },
          { id: 'community', label: t('prayer.tabCommunity') },
        ].map((tab) => (
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`whitespace-nowrap shrink-0 px-4 sm:px-6 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === tab.id
                ? 'bg-forest text-gold-light dark:bg-forest-light dark:text-ivory shadow-soft'
                : 'bg-white dark:bg-darkBg text-vachanText-body dark:text-darkBg-muted hover:bg-slate-100 dark:hover:bg-darkBg-hover border border-stone-200/70 dark:border-darkBg-border'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: GUIDED PRAYERS */}
      {activeTab === 'guided' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Left: Guided Prayers List */}
          <div className="md:col-span-5 space-y-2">
            <h2 className="text-xs uppercase tracking-wider text-vachanText-secondary dark:text-darkBg-muted font-sans font-bold px-1 mb-2">
              {t('prayer.topicsHeading')}
            </h2>
            {GUIDED_PRAYERS.map((p) => {
              const isSelected = selectedGuidedPrayer.id === p.id;
              return (
                <button
                  type="button"
                  key={p.id}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedGuidedId(p.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between shadow-2xs ${
                    isSelected
                      ? 'bg-forest text-ivory border-gold dark:bg-forest-light shadow-soft font-bold'
                      : 'bg-white dark:bg-darkBg-card border-stone-200/80 dark:border-darkBg-border hover:border-gold'
                  }`}
                >
                  <div>
                    <h3
                      className={`text-sm font-bold ${
                        isSelected ? 'text-ivory' : 'text-forest-deep dark:text-ivory'
                      }`}
                    >
                      {isEnglish ? (p.englishTitle || p.gujaratiTitle) : p.gujaratiTitle}
                    </h3>
                    <span
                      className={`text-xs font-sans font-semibold ${
                        isSelected ? 'text-gold-light' : 'text-vachanText-secondary dark:text-darkBg-muted'
                      }`}
                    >
                      {isEnglish ? (p.englishCategory || p.category) : p.category}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`text-xs font-bold ${
                      isSelected ? 'text-gold' : 'text-vachanText-secondary dark:text-darkBg-muted'
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Selected Guided Prayer Details */}
          <div className="md:col-span-7 rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border p-6 sm:p-8 space-y-6 shadow-soft">
            <div className="flex items-center justify-between pb-3 border-b border-stone-200/70 dark:border-darkBg-border">
              <div>
                <span className="text-xs font-sans font-bold text-gold-dark dark:text-gold">
                  {activePrayerCategory}
                </span>
                <h2 className="text-2xl font-bold text-forest-deep dark:text-ivory">
                  {activePrayerTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => handleCopyPrayer(activePrayerBody)}
                className="w-10 h-10 flex items-center justify-center rounded-xl text-vachanText-body dark:text-gray-300 hover:text-forest dark:hover:text-gold hover:bg-slate-100 dark:hover:bg-darkBg transition-colors"
                title={t('prayer.copyPrayer')}
                aria-label={t('prayer.copyPrayer')}
              >
                <Copy className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scripture Anchor */}
            {activePrayerVerseRef && (
              <div className="p-4 rounded-2xl bg-ivory dark:bg-darkBg border border-stone-200/70 dark:border-darkBg-border">
                <span className="text-xs font-bold text-gold font-sans block mb-1">
                  {activePrayerVerseRef}
                </span>
                <p className="text-xs sm:text-sm italic text-vachanText-main dark:text-gray-200 leading-relaxed">
                  {activePrayerVerseText}
                </p>
              </div>
            )}

            {/* Prayer Body */}
            <div className="text-sm sm:text-base leading-relaxed text-vachanText-body dark:text-gray-200 whitespace-pre-line font-gujarati">
              {activePrayerBody}
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-darkBg-border flex items-center justify-between text-xs text-vachanText-secondary dark:text-gray-400">
              <span className="font-bold text-forest dark:text-gold">{t('prayer.amen')}</span>
              <span>{t('prayer.lordHears')}</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PRIVATE PRAYER JOURNAL */}
      {activeTab === 'journal' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-darkBg-card p-5 sm:p-6 rounded-2xl border border-stone-200/80 dark:border-darkBg-border shadow-card">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-forest-deep dark:text-gold font-bold text-base">
                <Lock className="w-4 h-4 text-gold" aria-hidden="true" />
                <span>{t('prayer.journalTitle')}</span>
              </div>
              <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-400">
                {t('prayer.journalSubtitle')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setEditingPrayer(null);
                setIsJournalModalOpen(true);
              }}
              className="px-5 py-2.5 rounded-xl bg-forest dark:bg-forest-light text-ivory text-xs font-bold hover:brightness-110 flex items-center justify-center gap-1.5 shadow-sm border border-gold/30"
            >
              <Plus className="w-4 h-4 text-gold" aria-hidden="true" />
              <span>{t('prayer.newPrayerBtn')}</span>
            </button>
          </div>

          {/* Privacy Disclaimer */}
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-darkBg border border-stone-200/70 dark:border-darkBg-border text-xs text-vachanText-body dark:text-gray-400 flex items-center gap-2.5">
            <Shield className="w-4 h-4 text-gold flex-shrink-0" aria-hidden="true" />
            <span>{t('prayer.journalPrivacy')}</span>
          </div>

          {/* Journal Entries List */}
          {journalPrayers.length === 0 ? (
            <div className="text-center py-16 rounded-3xl bg-white dark:bg-darkBg-card border border-dashed border-slate-300 dark:border-darkBg-border space-y-3">
              <Heart className="w-10 h-10 text-vachanText-muted mx-auto stroke-[1.5]" aria-hidden="true" />
              <h3 className="text-base font-bold text-forest-deep dark:text-ivory">
                {t('prayer.journalEmptyTitle')}
              </h3>
              <p className="text-xs text-vachanText-body dark:text-gray-400 max-w-sm mx-auto">
                {t('prayer.journalEmptyDesc')}
              </p>
              <button
                type="button"
                onClick={() => setIsJournalModalOpen(true)}
                className="px-5 py-2.5 rounded-xl bg-forest text-ivory text-xs font-bold shadow-sm"
              >
                {t('prayer.addPrayerBtn')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {journalPrayers.map((prayer) => (
                <div
                  key={prayer.id}
                  className={`p-5 rounded-2xl border transition-all flex flex-col justify-between shadow-card ${
                    prayer.isAnswered
                      ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800'
                      : 'bg-white dark:bg-darkBg-card border-stone-200/80 dark:border-darkBg-border'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-sans font-bold bg-forest/10 dark:bg-darkBg text-forest dark:text-gold px-2.5 py-0.5 rounded-full">
                        {prayer.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleToggleAnswered(prayer.id)}
                        className={`text-xs px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1 transition-colors ${
                          prayer.isAnswered
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-slate-100 dark:bg-darkBg text-vachanText-secondary hover:bg-slate-200'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{prayer.isAnswered ? t('prayer.answered') : t('prayer.praying')}</span>
                      </button>
                    </div>

                    <h3 className="text-base font-bold text-forest-deep dark:text-ivory leading-snug">
                      {prayer.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-vachanText-body dark:text-darkBg-muted leading-relaxed whitespace-pre-line">
                      {prayer.content}
                    </p>
                  </div>

                  <div className="pt-4 mt-3 border-t border-slate-100 dark:border-darkBg-border flex items-center justify-between text-xs text-vachanText-secondary dark:text-darkBg-muted">
                    <span>{formatDate(prayer.createdAt)}</span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingPrayer(prayer);
                          setIsJournalModalOpen(true);
                        }}
                        className="w-9 h-9 flex items-center justify-center text-forest dark:text-gold hover:bg-stone-100 dark:hover:bg-darkBg rounded-lg transition-colors"
                        title={t('common.edit')}
                        aria-label={`${t('common.edit')}: ${prayer.title}`}
                      >
                        <Edit3 className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingDeleteId(prayer.id)}
                        className="w-9 h-9 flex items-center justify-center text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors"
                        title={t('common.delete')}
                        aria-label={`${t('common.delete')}: ${prayer.title}`}
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: COMMUNITY PRAYER REQUESTS */}
      {activeTab === 'community' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-darkBg-card p-5 sm:p-6 rounded-2xl border border-stone-200/80 dark:border-darkBg-border shadow-card">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-forest-deep dark:text-gold font-bold text-base">
                <Users className="w-4 h-4 text-gold" aria-hidden="true" />
                <span>{t('prayer.communityTitle')}</span>
              </div>
              <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-400">
                {t('prayer.communitySubtitle')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsCommunityModalOpen(true)}
              className="px-5 py-2.5 rounded-xl bg-forest dark:bg-forest-light text-ivory text-xs font-bold hover:brightness-110 flex items-center justify-center gap-1.5 shadow-sm border border-gold/30"
            >
              <Plus className="w-4 h-4 text-gold" aria-hidden="true" />
              <span>{t('prayer.submitRequestBtn')}</span>
            </button>
          </div>

          {/* Community list */}
          <div className="space-y-4">
            {communityPrayers.map((req) => (
              <div
                key={req.id}
                className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-card space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-forest-deep dark:text-gold">
                      {isEnglish ? (req.englishAuthor || req.author) : req.author}
                    </span>
                    <span className="text-xs text-vachanText-muted font-sans font-medium">
                      • {isEnglish ? (req.englishLocation || req.location) : req.location}
                    </span>
                    <span className="text-[10px] bg-forest/10 dark:bg-darkBg text-forest dark:text-gold px-2 py-0.5 rounded-lg font-sans font-bold">
                      {isEnglish ? (req.englishCategory || req.category) : req.category}
                    </span>
                  </div>
                  <span className="text-xs text-vachanText-muted">
                    {isEnglish
                      ? (req.englishCreatedAt || req.createdAt || t('common.recently'))
                      : (req.createdAt || t('common.recently'))}
                  </span>
                </div>

                <h3 className="text-base font-bold text-forest-deep dark:text-ivory">
                  {isEnglish ? (req.englishTitle || req.title) : req.title}
                </h3>

                <p className="text-xs sm:text-sm text-vachanText-body dark:text-darkBg-muted leading-relaxed">
                  {isEnglish ? (req.englishDescription || req.description) : req.description}
                </p>

                {req.isAnswered && req.answeredNote && (
                  <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300 text-xs">
                    <span aria-hidden="true">🎉 </span>
                    <strong>{t('prayer.prayerAnsweredPrefix')}</strong>{' '}
                    {isEnglish ? (req.englishAnsweredNote || req.answeredNote) : req.answeredNote}
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-vachanText-secondary dark:text-darkBg-muted">
                  <button
                    type="button"
                    aria-pressed={prayedIds.includes(req.id)}
                    onClick={() => handleToggleCommunityPray(req.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-xl border font-bold transition-all ${
                      prayedIds.includes(req.id)
                        ? 'bg-gold/15 border-gold text-gold-dark dark:text-gold'
                        : 'bg-stone-50 dark:bg-darkBg border-stone-200/80 dark:border-darkBg-border text-forest-deep dark:text-ivory hover:border-gold'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${prayedIds.includes(req.id) ? 'fill-current text-rose-500' : 'text-gold'}`} aria-hidden="true" />
                    <span>
                      {t('prayer.believersPraying', {
                        count: formatNumber((req.supportCount || 1) + (prayedIds.includes(req.id) ? 1 : 0)),
                      })}
                    </span>
                  </button>
                  <span className="text-[11px] text-vachanText-secondary dark:text-darkBg-muted">
                    {t('prayer.consentVerified')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modals */}
      <PrayerJournalModal
        isOpen={isJournalModalOpen}
        onClose={() => setIsJournalModalOpen(false)}
        initialData={editingPrayer}
        onSave={handleSaveJournalPrayer}
      />

      <PrayerRequestModal
        isOpen={isCommunityModalOpen}
        onClose={() => setIsCommunityModalOpen(false)}
        onAdded={() => {
          const local = storageService.getCommunityPrayers();
          setCommunityPrayers([...local, ...SAMPLE_COMMUNITY_PRAYERS]);
        }}
      />

      <ConfirmationModal
        isOpen={Boolean(pendingDeleteId)}
        title={t('prayer.deleteConfirmTitle')}
        message={t('prayer.deleteConfirmMsg')}
        confirmText={t('prayer.deleteConfirmBtn')}
        cancelText={t('common.cancel')}
        isDangerous={true}
        onConfirm={() => {
          if (pendingDeleteId) handleDeleteJournalPrayer(pendingDeleteId);
          setPendingDeleteId(null);
        }}
        onCancel={() => setPendingDeleteId(null)}
      />
    </div>
  );
};
