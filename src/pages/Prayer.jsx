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
  CheckCircle2,
  Sparkles,
  Lock,
  Share2,
  Copy,
} from 'lucide-react';
import { GUIDED_PRAYERS, SAMPLE_COMMUNITY_PRAYERS } from '../data/prayersData';
import { storageService } from '../services/storageService';
import { PrayerJournalModal } from '../components/prayer/PrayerJournalModal';
import { PrayerRequestModal } from '../components/prayer/PrayerRequestModal';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';
import { copyToClipboard } from '../utils/shareUtils';

export const Prayer = () => {
  const { addToast } = useToast();
  const { isEnglish } = useLanguage();
  const [activeTab, setActiveTab] = useState('guided'); // 'guided' | 'journal' | 'community'
  const [selectedGuidedPrayer, setSelectedGuidedPrayer] = useState(GUIDED_PRAYERS[0]);

  // Private journal state
  const [journalPrayers, setJournalPrayers] = useState(() => storageService.getPrayerJournal());
  const [isJournalModalOpen, setIsJournalModalOpen] = useState(false);
  const [editingPrayer, setEditingPrayer] = useState(null);

  // Community requests state
  const [communityPrayers, setCommunityPrayers] = useState(() => {
    const local = storageService.getCommunityPrayers();
    return [...local, ...SAMPLE_COMMUNITY_PRAYERS];
  });
  const [isCommunityModalOpen, setIsCommunityModalOpen] = useState(false);

  // Journal handlers
  const handleSaveJournalPrayer = (prayerItem) => {
    const updated = storageService.savePrayer(prayerItem);
    setJournalPrayers(updated);
    addToast(isEnglish ? 'Prayer saved in your journal!' : 'અંગત પ્રાર્થના સાચવવામાં આવી', 'success');
  };

  const handleDeleteJournalPrayer = (id) => {
    const updated = storageService.deletePrayer(id);
    setJournalPrayers(updated);
    addToast(isEnglish ? 'Prayer removed' : 'પ્રાર્થના કાઢી નાખવામાં આવી', 'info');
  };

  const handleToggleAnswered = (id) => {
    const updated = storageService.togglePrayerAnswered(id);
    setJournalPrayers(updated);
    addToast(isEnglish ? 'Prayer status updated!' : 'પ્રાર્થના સ્થિતિ અપડેટ થઈ!', 'success');
  };

  const handleCopyPrayer = async (text) => {
    const copied = await copyToClipboard(text);
    if (copied) {
      addToast(isEnglish ? 'Prayer copied to clipboard!' : 'પ્રાર્થના કોપી કરવામાં આવી', 'success');
    } else {
      addToast(isEnglish ? 'Unable to copy' : 'કોપી કરવામાં અસમર્થ', 'error');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 font-gujarati animate-fade-in pb-32 space-y-10">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest/10 dark:bg-darkBg text-forest dark:text-gold text-xs font-bold border border-forest/10">
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" />
          <span>{isEnglish ? 'Intimate Communion with God' : 'ઈશ્વર સાથે આત્મીય સંવાદ'}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-forest-deep dark:text-ivory">
          {isEnglish ? 'Prayer Sanctuary' : 'પ્રાર્થના કક્ષ (Prayer Room)'}
        </h1>
        <p className="text-xs sm:text-base text-vachanText-body dark:text-gray-400">
          {isEnglish
            ? 'Guided scriptural prayers, your private prayer journal, and communal intercession.'
            : 'માર્ગદર્શિત પ્રાર્થનાઓ, તમારો અંગત પ્રાર્થના જર્નલ અને વિશ્વાસીઓ સાથે સામૂહિક પ્રાર્થના.'}
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center sm:justify-center gap-2 border-b border-stone-200/70 dark:border-darkBg-border pb-4 overflow-x-auto scrollbar-none">
        {[
          { id: 'guided', label: isEnglish ? 'Guided Prayers' : 'માર્ગદર્શિત પ્રાર્થનાઓ (Guided)' },
          { id: 'journal', label: isEnglish ? 'Private Journal' : 'મારી અંગત જર્નલ (Private Journal)' },
          { id: 'community', label: isEnglish ? 'Community Intercession' : 'સંગત પ્રાર્થના વિનંતીઓ (Community)' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`whitespace-nowrap shrink-0 px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === tab.id
                ? 'bg-forest text-gold-light dark:bg-forest-light dark:text-ivory shadow-soft'
                : 'bg-white dark:bg-darkBg text-vachanText-body dark:text-gray-300 hover:bg-slate-100 border border-stone-200/70 dark:border-darkBg-border'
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
            <h3 className="text-xs uppercase tracking-wider text-vachanText-muted dark:text-gray-400 font-sans font-bold px-1 mb-2">
              {isEnglish ? 'Prayer Topics' : 'પ્રાર્થના વિષયો'}
            </h3>
            {GUIDED_PRAYERS.map((p) => {
              const isSelected = selectedGuidedPrayer.id === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setSelectedGuidedPrayer(p)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between shadow-2xs ${
                    isSelected
                      ? 'bg-forest text-ivory border-gold dark:bg-forest-light shadow-soft font-bold'
                      : 'bg-white dark:bg-darkBg-card border-stone-200/80 dark:border-darkBg-border hover:border-gold'
                  }`}
                >
                  <div>
                    <h4
                      className={`text-sm font-bold ${
                        isSelected ? 'text-ivory' : 'text-forest-deep dark:text-ivory'
                      }`}
                    >
                      {p.gujaratiTitle}
                    </h4>
                    <span
                      className={`text-xs font-sans font-semibold ${
                        isSelected ? 'text-gold' : 'text-vachanText-muted'
                      }`}
                    >
                      {p.category}
                    </span>
                  </div>
                  <span
                    className={`text-xs font-bold ${
                      isSelected ? 'text-gold' : 'text-vachanText-muted'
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
                <span className="text-xs font-sans font-bold text-gold">
                  {selectedGuidedPrayer.category}
                </span>
                <h3 className="text-2xl font-bold text-forest-deep dark:text-ivory">
                  {selectedGuidedPrayer.gujaratiTitle}
                </h3>
              </div>
              <button
                onClick={() => handleCopyPrayer(selectedGuidedPrayer.body)}
                className="p-2 rounded-xl text-vachanText-body dark:text-gray-300 hover:text-forest dark:hover:text-gold hover:bg-slate-100 dark:hover:bg-darkBg transition-colors"
                title={isEnglish ? 'Copy prayer' : 'પ્રાર્થના કોપી કરો'}
              >
                <Copy className="w-5 h-5" />
              </button>
            </div>

            {/* Scripture Anchor */}
            {selectedGuidedPrayer.verseRef && (
              <div className="p-4 rounded-2xl bg-ivory dark:bg-darkBg border border-stone-200/70 dark:border-darkBg-border">
                <span className="text-xs font-bold text-gold font-sans block mb-1">
                  {selectedGuidedPrayer.verseRef}
                </span>
                <p className="text-xs sm:text-sm italic text-vachanText-main dark:text-gray-200 leading-relaxed">
                  "{selectedGuidedPrayer.verseText}"
                </p>
              </div>
            )}

            {/* Prayer Body */}
            <div className="text-sm sm:text-base leading-relaxed text-vachanText-body dark:text-gray-200 whitespace-pre-line font-gujarati">
              {selectedGuidedPrayer.body}
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-darkBg-border flex items-center justify-between text-xs text-vachanText-secondary dark:text-gray-400">
              <span className="font-bold text-forest dark:text-gold">આમીન 🙏 (Amen)</span>
              <span>{isEnglish ? 'The Lord hears your cry' : 'પ્રભુ તમારી પ્રાર્થના સાંભળે છે'}</span>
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
                <Lock className="w-4 h-4 text-gold" />
                <span>{isEnglish ? 'Private Prayer Journal' : 'ખાનગી પ્રાર્થના જર્નલ (Private Journal)'}</span>
              </div>
              <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-400">
                {isEnglish
                  ? 'Keep personal requests, thanksgivings, and record how God answers your prayers.'
                  : 'તમારી અંગત અરજો, આભારસ્તુતિ અને પ્રાર્થનાના જવાબો અહીં લખો.'}
              </p>
            </div>
            <button
              onClick={() => {
                setEditingPrayer(null);
                setIsJournalModalOpen(true);
              }}
              className="px-5 py-2.5 rounded-xl bg-forest dark:bg-forest-light text-ivory text-xs font-bold hover:brightness-110 flex items-center justify-center gap-1.5 shadow-sm border border-gold/30"
            >
              <Plus className="w-4 h-4 text-gold" />
              <span>{isEnglish ? 'New Prayer Entry' : 'નવી પ્રાર્થના લખો'}</span>
            </button>
          </div>

          {/* Privacy Disclaimer */}
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-darkBg border border-stone-200/70 dark:border-darkBg-border text-xs text-vachanText-body dark:text-gray-400 flex items-center gap-2.5">
            <Shield className="w-4 h-4 text-gold flex-shrink-0" />
            <span>
              {isEnglish
                ? 'Your prayer journal data is saved securely and privately inside your browser LocalStorage.'
                : 'આ ડેટા ફક્ત તમારા ઉપકરણના સ્થાનિક મેમરીમાં સંગ્રહિત છે. સુરક્ષિત અને સંપૂર્ણપણે ખાનગી છે.'}
            </span>
          </div>

          {/* Journal Entries List */}
          {journalPrayers.length === 0 ? (
            <div className="text-center py-16 rounded-3xl bg-white dark:bg-darkBg-card border border-dashed border-slate-300 dark:border-darkBg-border space-y-3">
              <Heart className="w-10 h-10 text-vachanText-muted mx-auto stroke-[1.5]" />
              <h3 className="text-base font-bold text-forest-deep dark:text-ivory">
                {isEnglish ? 'Your prayer journal is empty' : 'તમારી જર્નલ હજી ખાલી છે'}
              </h3>
              <p className="text-xs text-vachanText-body dark:text-gray-400 max-w-sm mx-auto">
                {isEnglish
                  ? 'Write your first personal prayer request and witness God answering in faith.'
                  : 'પ્રથમ અંગત પ્રાર્થના ઉમેરો અને ઈશ્વર કેવી રીતે ઉત્તર આપે છે તેનો સાક્ષી બનો.'}
              </p>
              <button
                onClick={() => setIsJournalModalOpen(true)}
                className="px-5 py-2.5 rounded-xl bg-forest text-ivory text-xs font-bold shadow-sm"
              >
                {isEnglish ? 'Add Prayer' : 'પ્રાર્થના ઉમેરો'}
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
                        onClick={() => handleToggleAnswered(prayer.id)}
                        className={`text-xs px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1 transition-colors ${
                          prayer.isAnswered
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-slate-100 dark:bg-darkBg text-vachanText-secondary hover:bg-slate-200'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{prayer.isAnswered ? (isEnglish ? 'Answered' : 'ઉત્તર મળ્યો') : (isEnglish ? 'Praying' : 'પ્રાર્થના ચાલુ')}</span>
                      </button>
                    </div>

                    <h4 className="text-base font-bold text-forest-deep dark:text-ivory leading-snug">
                      {prayer.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-300 leading-relaxed whitespace-pre-line">
                      {prayer.content}
                    </p>
                  </div>

                  <div className="pt-4 mt-3 border-t border-slate-100 dark:border-darkBg-border flex items-center justify-between text-xs text-vachanText-muted">
                    <span>{new Date(prayer.createdAt).toLocaleDateString(isEnglish ? 'en-US' : 'gu-IN')}</span>
                    <button
                      onClick={() => handleDeleteJournalPrayer(prayer.id)}
                      className="text-red-500 hover:text-red-700 p-1 rounded-lg"
                      title={isEnglish ? 'Delete' : 'કાઢી નાખો'}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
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
                <Users className="w-4 h-4 text-gold" />
                <span>{isEnglish ? 'Community Intercession' : 'સામૂહિક પ્રાર્થના વિનંતીઓ (Community Requests)'}</span>
              </div>
              <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-400">
                {isEnglish
                  ? 'Intercede for fellow believers and post your own request with clear consent.'
                  : 'અન્ય વિશ્વાસીઓની જરૂરિયાતો માટે પ્રાર્થના કરો અને તમારી વિનંતી સ્પષ્ટ સંમતિ સાથે શેર કરો.'}
              </p>
            </div>
            <button
              onClick={() => setIsCommunityModalOpen(true)}
              className="px-5 py-2.5 rounded-xl bg-forest dark:bg-forest-light text-ivory text-xs font-bold hover:brightness-110 flex items-center justify-center gap-1.5 shadow-sm border border-gold/30"
            >
              <Plus className="w-4 h-4 text-gold" />
              <span>{isEnglish ? 'Submit Prayer Request' : 'વિનંતી મૂકો'}</span>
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
                      {req.author}
                    </span>
                    <span className="text-xs text-vachanText-muted font-sans font-medium">
                      • {req.location}
                    </span>
                    <span className="text-[10px] bg-forest/10 dark:bg-darkBg text-forest dark:text-gold px-2 py-0.5 rounded-lg font-sans font-bold">
                      {req.category}
                    </span>
                  </div>
                  <span className="text-xs text-vachanText-muted">
                    {req.createdAt || (isEnglish ? 'Recently' : 'હમણાં')}
                  </span>
                </div>

                <h4 className="text-base font-bold text-forest-deep dark:text-ivory">
                  {req.title}
                </h4>

                <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-300 leading-relaxed">
                  {req.description}
                </p>

                {req.isAnswered && req.answeredNote && (
                  <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300 text-xs">
                    🎉 <strong>{isEnglish ? 'Prayer Answered:' : 'પ્રાર્થનાનો ઉત્તર મળ્યો:'}</strong> {req.answeredNote}
                  </div>
                )}

                <div className="pt-2 flex items-center justify-between text-xs text-vachanText-body dark:text-gray-400">
                  <span className="flex items-center gap-1.5 text-gold font-bold">
                    <Heart className="w-3.5 h-3.5 fill-current" />
                    <span>{req.supportCount || 1} {isEnglish ? 'believers praying' : 'લોકો પ્રાર્થના કરી રહ્યા છે'}</span>
                  </span>
                  <span className="text-[11px] text-vachanText-muted">
                    {isEnglish ? 'Verified Consent ✓' : 'સંમતિ પુષ્ટિ ✓'}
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
    </div>
  );
};
