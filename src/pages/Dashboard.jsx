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
} from 'lucide-react';
import { useBible } from '../context/BibleContext';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSelector } from '../components/common/LanguageSelector';
import { ConfirmationModal } from '../components/common/ConfirmationModal';
import { EmptyState } from '../components/common/EmptyState';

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
  const { isEnglish, t } = useLanguage();

  const [activeTab, setActiveTab] = useState('bookmarks'); // 'bookmarks' | 'notes' | 'highlights' | 'plans' | 'settings'
  const [isConfirmClearOpen, setIsConfirmClearOpen] = useState(false);

  const highlightList = Object.entries(highlights).map(([key, val]) => {
    const [bookId, chap, verse] = key.split('_');
    return { id: key, bookId, chapter: Number(chap), verse: Number(verse), color: val.color };
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 font-gujarati animate-fade-in pb-32 space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200/70 dark:border-darkBg-border pb-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest/10 dark:bg-darkBg text-forest dark:text-gold text-xs font-bold border border-forest/10">
            <User className="w-3.5 h-3.5" />
            <span>{isEnglish ? 'Personal Dashboard' : 'વ્યક્તિગત ડેશબોર્ડ'}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-forest-deep dark:text-ivory">
            {isEnglish ? 'My Spiritual Dashboard' : 'મારું આત્મિક ડેશબોર્ડ (My Dashboard)'}
          </h1>
          <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-400">
            {isEnglish
              ? 'Your bookmarks, personal reflections, reading progress, and preferences.'
              : 'તમારા બુકમાર્ક્સ, અંગત નોંધો, વાંચન પ્રગતિ અને પસંદગીઓ.'}
          </p>
        </div>

        {/* Continue Last Read Button */}
        {lastRead && (
          <button
            onClick={() => navigate(`/read/${lastRead.bookId}/${lastRead.chapter}`)}
            className="px-5 py-3 rounded-2xl bg-forest dark:bg-forest-light text-ivory text-xs sm:text-sm font-bold hover:brightness-110 transition-all shadow-sm flex items-center gap-2 border border-gold/30"
          >
            <History className="w-4 h-4 text-gold" />
            <span>
              {isEnglish
                ? `Continue: ${lastRead.bookName} ${lastRead.chapter}`
                : `વાંચન ચાલુ રાખો: ${lastRead.bookName} ${lastRead.chapter}`}
            </span>
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-stone-200/70 dark:border-darkBg-border pb-4 overflow-x-auto scrollbar-none">
        {[
          {
            id: 'bookmarks',
            label: isEnglish ? `Saved Verses (${bookmarks.length})` : `મનપસંદ કલમો (${bookmarks.length})`,
            icon: Bookmark,
          },
          {
            id: 'notes',
            label: isEnglish ? `My Notes (${notes.length})` : `મારી નોંધો (${notes.length})`,
            icon: FileText,
          },
          {
            id: 'highlights',
            label: isEnglish ? `Highlights (${highlightList.length})` : `હાઇલાઇટ્સ (${highlightList.length})`,
            icon: Highlighter,
          },
          {
            id: 'plans',
            label: isEnglish ? 'Reading Progress' : 'વાંચન પ્રગતિ',
            icon: Calendar,
          },
          {
            id: 'settings',
            label: isEnglish ? 'Settings' : 'સેટિંગ્સ',
            icon: Settings,
          },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap shrink-0 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-forest text-gold-light dark:bg-forest-light dark:text-ivory shadow-soft font-bold'
                  : 'bg-white dark:bg-darkBg text-vachanText-body dark:text-gray-300 hover:bg-slate-100 border border-stone-200/70 dark:border-darkBg-border'
              }`}
            >
              <Icon className="w-4 h-4" />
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
              title={isEnglish ? 'No saved verses yet' : 'હજુ સુધી કોઈ કલમ સાચવેલ નથી'}
              description={
                isEnglish
                  ? 'Click on any verse while reading the Bible to bookmark it here.'
                  : 'બાઇબલ વાંચતી વખતે કોઈ પણ કલમ પર ક્લિક કરીને તેને અહીં સાચવી શકો છો.'
              }
              actionText={isEnglish ? 'Go to Bible Reader' : 'બાઇબલ વાંચવા જાઓ'}
              onAction={() => navigate('/read')}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bookmarks.map((b) => (
                <div
                  key={b.id}
                  className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-card flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-forest dark:text-gold font-sans bg-forest/10 dark:bg-darkBg px-3 py-1 rounded-lg border border-forest/10">
                        {b.bookName} {b.chapter}:{b.verse}
                      </span>
                      <button
                        onClick={() => removeBookmark(b.id)}
                        className="p-1.5 text-vachanText-muted hover:text-red-500 rounded-lg transition-colors"
                        title={isEnglish ? 'Remove Bookmark' : 'બુકમાર્ક દૂર કરો'}
                      >
                        <Trash2 className="w-4 h-4" />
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
                      <span>{isEnglish ? 'Read Full Chapter' : 'આખો અધ્યાય વાંચો'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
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
              title={isEnglish ? 'No personal reflections yet' : 'કોઈ અંગત નોંધ નથી'}
              description={
                isEnglish
                  ? 'Attach your thoughts, prayers, and reflections to verses while reading.'
                  : 'કલમો વાંચતી વખતે તમે તમારા વિચારો અને પ્રાર્થના નોંધ તરીકે જોડી શકો છો.'
              }
              actionText={isEnglish ? 'Go to Bible Reader' : 'બાઇબલ વાંચવા જાઓ'}
              onAction={() => navigate('/read')}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {notes.map((n) => (
                <div
                  key={n.id}
                  className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-card space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-forest dark:text-gold font-sans bg-forest/10 dark:bg-darkBg px-3 py-1 rounded-lg border border-forest/10">
                      {n.bookName} {n.chapter}:{n.verse}
                    </span>
                    <button
                      onClick={() => deleteNote(n.id)}
                      className="p-1.5 text-vachanText-muted hover:text-red-500 transition-colors"
                      title={isEnglish ? 'Delete Note' : 'નોંધ કાઢી નાખો'}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-3 rounded-xl bg-ivory dark:bg-darkBg text-xs italic text-vachanText-body dark:text-gray-300 border border-stone-200/70/60 dark:border-darkBg-border">
                    "{n.verseText || (isEnglish ? 'Scripture passage' : 'શાસ્ત્ર વચન')}"
                  </div>

                  <div className="text-xs sm:text-sm font-gujarati text-vachanText-main dark:text-gray-100 whitespace-pre-line leading-relaxed">
                    <strong className="text-forest dark:text-gold">{isEnglish ? 'Note: ' : 'નોંધ: '}</strong>
                    {n.note}
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-darkBg-border flex items-center justify-between text-[11px] text-vachanText-muted">
                    <span>
                      {n.updatedAt
                        ? new Date(n.updatedAt).toLocaleDateString(isEnglish ? 'en-US' : 'gu-IN')
                        : isEnglish ? 'Recently' : 'તાજેતરમાં'}
                    </span>
                    <Link
                      to={`/read/${n.bookId}/${n.chapter}`}
                      className="text-forest dark:text-gold font-bold hover:underline"
                    >
                      {isEnglish ? 'View Chapter →' : 'અધ્યાય જુઓ →'}
                    </Link>
                  </div>
                </div>
              ))}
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
              title={isEnglish ? 'No verses highlighted yet' : 'કોઈ કલમ હાઇલાઇટ કરેલ નથી'}
              description={
                isEnglish
                  ? 'Select any verse in the reader to highlight it in Gold, Sage, Rose, or Blue.'
                  : 'કલમ પસંદ કરીને ગોલ્ડ, સેજ, રોઝ કે બ્લુ રંગમાં હાઇલાઇટ કરી શકાય છે.'
              }
              actionText={isEnglish ? 'Start Reading' : 'વાંચન શરૂ કરો'}
              onAction={() => navigate('/read')}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
              {highlightList.map((h) => (
                <div
                  key={h.id}
                  onClick={() => navigate(`/read/${h.bookId}/${h.chapter}`)}
                  className="p-4 rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border hover:border-gold cursor-pointer transition-all flex items-center justify-between shadow-2xs"
                >
                  <div className="flex items-center gap-2.5">
                    <span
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
                      {h.bookId} {h.chapter}:{h.verse}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-vachanText-muted" />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: READING PLANS PROGRESS */}
      {activeTab === 'plans' && (
        <div className="space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border space-y-4 shadow-soft">
            <h3 className="text-lg sm:text-xl font-bold text-forest-deep dark:text-ivory">
              {isEnglish ? 'Your Reading Plan Progress' : 'તમારી વાંચન યોજનાઓની પ્રગતિ'}
            </h3>
            <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-400">
              {isEnglish
                ? 'Track your ongoing Bible reading plans and completed days.'
                : 'તમે શરૂ કરેલી વાંચન યોજનાઓ અને પૂર્ણ થયેલા દિવસોની વિગત.'}
            </p>
            <div className="pt-2">
              <Link
                to="/plans"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-forest dark:bg-forest-light text-ivory text-xs font-bold hover:brightness-110 transition-all border border-gold/30 shadow-sm"
              >
                <span>{isEnglish ? 'View All Reading Plans' : 'બધી વાંચન યોજનાઓ જુઓ'}</span>
                <ArrowRight className="w-4 h-4 text-gold" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: SETTINGS & DATA PRIVACY */}
      {activeTab === 'settings' && (
        <div className="space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border space-y-6 shadow-soft">
            <h3 className="text-xl font-bold text-forest-deep dark:text-ivory">
              {isEnglish ? 'Reading Preferences & Local Storage' : 'વાંચન પસંદગીઓ અને સ્થાનિક સ્ટોરેજ'}
            </h3>

            {/* Language Selection Setting */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200/70 dark:border-darkBg-border">
              <div>
                <h4 className="text-sm font-bold text-vachanText-main dark:text-gray-200">
                  {isEnglish ? 'Bible & Interface Language' : 'ભાષા પસંદગી (Language Selection)'}
                </h4>
                <p className="text-xs text-vachanText-body dark:text-gray-400">
                  {isEnglish
                    ? 'Switch between Gujarati (IRV) and English (KJV) Bible translations.'
                    : 'ગુજરાતી (IRV) અને અંગ્રેજી (KJV) સંપૂર્ણ શાસ્ત્ર અનુવાદ વચ્ચે સરળતાથી પસંદ કરો.'}
                </p>
              </div>
              <LanguageSelector variant="segmented" />
            </div>

            {/* Reading theme setting */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200/70 dark:border-darkBg-border">
              <div>
                <h4 className="text-sm font-bold text-vachanText-main dark:text-gray-200">
                  {isEnglish ? 'Reading Theme' : 'થીમ (Theme)'}
                </h4>
                <p className="text-xs text-vachanText-body dark:text-gray-400">
                  {isEnglish ? 'Light parchment or deep midnight reading appearance' : 'પ્રકાશ અથવા અંધકાર વાંચન મોડ'}
                </p>
              </div>
              <button
                onClick={toggleTheme}
                className="self-start sm:self-auto px-4 py-2 rounded-xl bg-slate-100 dark:bg-darkBg text-xs font-bold text-forest-deep dark:text-gold border border-stone-200/70 dark:border-darkBg-border shrink-0"
              >
                {theme === 'dark'
                  ? (isEnglish ? 'Dark Mode' : 'અંધકાર મોડ (Dark)')
                  : (isEnglish ? 'Light Mode' : 'પ્રકાશ મોડ (Light)')}
              </button>
            </div>

            {/* Font size */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200/70 dark:border-darkBg-border">
              <div>
                <h4 className="text-sm font-bold text-vachanText-main dark:text-gray-200">
                  {isEnglish ? 'Default Font Size' : 'ડિફોલ્ટ અક્ષર કદ (Font Size)'}
                </h4>
                <p className="text-xs text-vachanText-body dark:text-gray-400">
                  {isEnglish ? 'Choose a comfortable reading text size' : 'વાંચન માટે આરામદાયક કદ પસંદ કરો'}
                </p>
              </div>
              <select
                value={fontSize}
                onChange={(e) => setFontSize(e.target.value)}
                className="self-start sm:self-auto px-3 py-2 sm:py-1.5 rounded-xl border border-stone-200/70 dark:border-darkBg-border bg-white dark:bg-darkBg text-sm sm:text-xs font-bold shrink-0"
              >
                <option value="sm">{isEnglish ? 'Small' : 'નાના (Small)'}</option>
                <option value="base">{isEnglish ? 'Medium' : 'સામાન્ય (Medium)'}</option>
                <option value="lg">{isEnglish ? 'Large' : 'મોટા (Large)'}</option>
                <option value="xl">{isEnglish ? 'Extra Large' : 'ખૂબ મોટા (Extra Large)'}</option>
              </select>
            </div>

            {/* Privacy notice box */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-darkBg border border-stone-200/70 dark:border-darkBg-border text-xs leading-relaxed text-vachanText-body dark:text-gray-400 flex items-start gap-3">
              <Shield className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-forest dark:text-gold">
                  {isEnglish ? 'Local Storage Notice: ' : 'સ્થાનિક સંગ્રહણ માહિતી: '}
                </strong>
                {isEnglish
                  ? 'All your personal study data (bookmarks, notes, highlights, and history) is stored privately inside your browser’s LocalStorage. No unauthorized tracking is conducted.'
                  : 'તમારો તમામ ડેટા (બુકમાર્ક્સ, નોંધો, હાઇલાઇટ્સ અને જર્નલ) ફક્ત તમારા વર્તમાન બ્રાઉઝરના LocalStorage માં સાચવવામાં આવે છે. આ ડેટા અન્ય ઉપકરણો પર આપમેળે સમન્વયિત (sync) થતો નથી.'}
              </div>
            </div>

            {/* Clear All Data */}
            <div className="pt-4 border-t border-stone-200/70 dark:border-darkBg-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 className="text-sm font-bold text-red-600 dark:text-red-400">
                  {isEnglish ? 'Clear All Data' : 'તમામ ડેટા સાફ કરો (Clear All Data)'}
                </h4>
                <p className="text-xs text-vachanText-body dark:text-gray-400">
                  {isEnglish
                    ? 'Permanently erase all bookmarks, personal notes, and reading history.'
                    : 'સર્વ બુકમાર્ક્સ, નોંધો અને વાંચન પ્રગતિ કાયમી ધોરણે ભૂંસી નાખો.'}
                </p>
              </div>
              <button
                onClick={() => setIsConfirmClearOpen(true)}
                className="self-start sm:self-auto px-4 py-2.5 sm:py-2 rounded-xl bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 hover:bg-red-100 text-xs font-bold transition-colors flex items-center gap-1.5 border border-red-200 dark:border-red-900 shrink-0"
              >
                <Trash2 className="w-4 h-4" />
                <span>{isEnglish ? 'Clear Data' : 'ડેટા સાફ કરો'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal for Clearing Data */}
      <ConfirmationModal
        isOpen={isConfirmClearOpen}
        title={isEnglish ? 'Clear all personal data?' : 'તમામ ડેટા સાફ કરવાની ખાતરી?'}
        message={
          isEnglish
            ? 'Are you sure you want to permanently delete all bookmarks, notes, highlights, and reading history? This action cannot be undone.'
            : 'શું તમે ખરેખર તમારા તમામ બુકમાર્ક્સ, અંગત નોંધો, હાઇલાઇટ્સ અને વાંચન પ્રગતિ કાઢી નાખવા માંગો છો? આ ક્રિયા પૂર્વવત્ કરી શકાશે નહિ.'
        }
        confirmText={isEnglish ? 'Yes, Delete Everything' : 'હા, બધું ભૂંસી નાખો'}
        cancelText={isEnglish ? 'Cancel' : 'ના, રહેવા દો'}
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
