import React, { useState } from 'react';
import {
  Users,
  MessageSquare,
  Heart,
  Share2,
  Calendar,
  Sparkles,
  Shield,
  Send,
  Pin,
  Clock,
  ExternalLink,
} from 'lucide-react';
import {
  COMMUNITY_TESTIMONIES,
  COMMUNITY_DISCUSSIONS,
  STUDY_GROUPS,
} from '../data/communityData';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';
import { shareContent } from '../utils/shareUtils';

export const Community = () => {
  const { addToast } = useToast();
  const { isEnglish } = useLanguage();
  const [activeTab, setActiveTab] = useState('testimonies'); // 'testimonies' | 'discussions' | 'groups'
  const [testimonies, setTestimonies] = useState(COMMUNITY_TESTIMONIES);
  const [replyInput, setReplyInput] = useState('');
  const [selectedDiscussion, setSelectedDiscussion] = useState(COMMUNITY_DISCUSSIONS[0]);

  const handleLikeTestimony = (id) => {
    setTestimonies((prev) =>
      prev.map((t) => (t.id === id ? { ...t, likes: t.likes + 1 } : t))
    );
    addToast(isEnglish ? 'Encouragement sent!' : 'આભાર! સાક્ષીને ઉત્તેજન આપ્યું', 'success');
  };

  const handleShare = async (title, content) => {
    const shareText = `${title}\n\n${content}\n\n— ${isEnglish ? 'Vachan Christian Community' : 'વચન ખ્રિસ્તી સંગત'}`;
    const result = await shareContent({
      title,
      text: shareText,
      url: window.location.href,
    });
    if (result === 'copied') {
      addToast(isEnglish ? 'Testimony copied to clipboard!' : 'સાક્ષી શેર કરવા માટે કોપી થઈ ગઈ!', 'success');
    } else if (result === 'failed') {
      addToast(isEnglish ? 'Unable to share or copy' : 'શેર અથવા કોપી કરવામાં અસમર્થ', 'error');
    }
  };

  const handleAddReply = (e) => {
    e.preventDefault();
    if (!replyInput.trim()) return;
    addToast(isEnglish ? 'Comment posted (Preview mode)' : 'ચર્ચામાં તમારો વિચાર ઉમેરાયો (ડેમો મોડ)', 'success');
    setReplyInput('');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 font-gujarati animate-fade-in pb-28 space-y-10">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest/10 dark:bg-darkBg text-forest dark:text-gold text-xs font-bold border border-forest/10">
          <Users className="w-3.5 h-3.5 text-gold" />
          <span>{isEnglish ? 'Christian Fellowship & Mutual Care' : 'ખ્રિસ્તી ફેલોશિપ અને સહાય'}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-forest-deep dark:text-ivory">
          {isEnglish ? 'Christian Fellowship' : 'ખ્રિસ્તી સંગત (Christian Community)'}
        </h1>
        <p className="text-xs sm:text-base text-vachanText-body dark:text-gray-400">
          {isEnglish
            ? 'Living testimonies of faith, Scripture reflection, and prayer fellowship.'
            : 'વિશ્વાસની જીવંત સાક્ષીઓ, વચન મંથન અને ગુજરાતી વિશ્વાસીઓની આત્મિક સંગત.'}
        </p>
      </div>

      {/* Backend & Demonstration Notice Banner */}
      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-darkBg-card border border-stone-200/70 dark:border-darkBg-border flex items-start gap-3 text-xs leading-relaxed text-vachanText-body dark:text-gray-300 shadow-2xs">
        <Shield className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
        <div>
          <strong className="text-forest dark:text-gold">
            {isEnglish ? 'Community Notice: ' : 'ડેમોસ્ટ્રેશન પ્લેટફોર્મ સૂચના: '}
          </strong>
          {isEnglish
            ? 'Testimonies and groups in this section are presented for fellowship preview and are architected ready for future cloud sync and authentication.'
            : 'આ વિભાગમાં દર્શાવેલી સાક્ષીઓ અને સંગત જૂથો પ્રદર્શિત નમૂના રૂપ છે. ભવિષ્યમાં સુરક્ષિત પ્રમાણીકરણ (User Authentication) અને ક્લાઉડ ડેટાબેઝ જોડાણ માટે આ આર્કિટેક્ચર તૈયાર કરવામાં આવ્યું છે.'}
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex items-center sm:justify-center gap-2 border-b border-stone-200/70 dark:border-darkBg-border pb-4 overflow-x-auto scrollbar-none">
        {[
          { id: 'testimonies', label: isEnglish ? 'Testimonies of Faith' : 'વિશ્વાસની સાક્ષીઓ (Testimonies)' },
          { id: 'discussions', label: isEnglish ? 'Scripture Discussions' : 'શાસ્ત્ર મંથન (Discussions)' },
          { id: 'groups', label: isEnglish ? 'Online Fellowship Groups' : 'ઓનલાઇન સંગત જૂથો (Study Groups)' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`whitespace-nowrap shrink-0 px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === tab.id
                ? 'bg-forest text-gold-light dark:bg-forest-light dark:text-ivory shadow-soft font-bold'
                : 'bg-white dark:bg-darkBg text-vachanText-body dark:text-gray-300 hover:bg-slate-100 border border-stone-200/70 dark:border-darkBg-border'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: TESTIMONIES */}
      {activeTab === 'testimonies' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonies.map((item) => (
              <div
                key={item.id}
                className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-card flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-forest-deep dark:text-ivory">
                        {item.author}
                      </h4>
                      <p className="text-xs text-vachanText-muted font-sans font-medium">
                        {item.role} • {item.city}
                      </p>
                    </div>
                    <span className="text-xs font-sans text-vachanText-muted">
                      {item.date}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-forest dark:text-gold leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-300 leading-relaxed font-gujarati">
                    "{item.content}"
                  </p>

                  <div className="text-xs font-bold font-sans text-gold bg-gold/10 inline-block px-2.5 py-1 rounded-md border border-gold/20">
                    {isEnglish ? 'Reference: ' : 'સંદર્ભ: '}{item.verseRef}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-darkBg-border flex items-center justify-between text-xs text-vachanText-secondary dark:text-gray-400">
                  <button
                    onClick={() => handleLikeTestimony(item.id)}
                    className="flex items-center gap-1.5 hover:text-red-500 transition-colors font-bold"
                  >
                    <Heart className="w-4 h-4 text-rose-500 fill-current" />
                    <span>{item.likes} {isEnglish ? 'Encouragements' : 'પ્રોત્સાહનો'}</span>
                  </button>

                  <button
                    onClick={() => handleShare(item.title, item.content)}
                    className="flex items-center gap-1.5 hover:text-forest dark:hover:text-gold transition-colors font-bold"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>{isEnglish ? 'Share' : 'શેર કરો'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: DISCUSSIONS */}
      {activeTab === 'discussions' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Discussions List */}
            <div className="md:col-span-5 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-vachanText-muted font-sans px-1">
                {isEnglish ? 'Active Topics' : 'સક્રિય વિષયો'}
              </h3>
              {COMMUNITY_DISCUSSIONS.map((disc) => {
                const isSelected = selectedDiscussion.id === disc.id;
                return (
                  <button
                    key={disc.id}
                    onClick={() => setSelectedDiscussion(disc)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all shadow-2xs ${
                      isSelected
                        ? 'bg-forest text-ivory border-gold dark:bg-forest-light shadow-soft font-bold'
                        : 'bg-white dark:bg-darkBg-card border-stone-200/80 dark:border-darkBg-border hover:border-gold'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      {disc.pinned && (
                        <Pin className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                      )}
                      <span className="text-[10px] font-sans opacity-70">
                        {disc.lastActive}
                      </span>
                    </div>
                    <h4
                      className={`text-sm font-bold leading-snug line-clamp-2 ${
                        isSelected ? 'text-ivory' : 'text-forest-deep dark:text-ivory'
                      }`}
                    >
                      {disc.title}
                    </h4>
                    <span
                      className={`text-xs block mt-2 font-sans ${
                        isSelected ? 'text-gold' : 'text-vachanText-muted'
                      }`}
                    >
                      {disc.repliesCount} {isEnglish ? 'replies' : 'પ્રત્યુત્તરો'} • {disc.author}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Discussion Thread */}
            <div className="md:col-span-7 rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border p-6 sm:p-8 space-y-5 shadow-card">
              <div className="pb-3 border-b border-stone-200/70 dark:border-darkBg-border">
                <span className="text-xs text-gold font-sans font-bold">
                  {isEnglish ? 'Started by: ' : 'શરૂઆત કરનાર: '} {selectedDiscussion.author}
                </span>
                <h3 className="text-xl font-bold text-forest-deep dark:text-ivory mt-1">
                  {selectedDiscussion.title}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-200 leading-relaxed bg-slate-50 dark:bg-darkBg p-4 rounded-2xl border border-stone-200/70 dark:border-darkBg-border">
                {selectedDiscussion.summary}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {selectedDiscussion.tags.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-forest/10 dark:bg-darkBg text-forest dark:text-gold px-2.5 py-0.5 rounded-lg font-sans font-bold"
                  >
                    #{t}
                  </span>
                ))}
              </div>

              {/* Reply Input Form */}
              <form onSubmit={handleAddReply} className="pt-4 space-y-3">
                <label className="block text-xs font-bold text-vachanText-main dark:text-gray-300">
                  {isEnglish ? 'Post your response:' : 'તમારો વિચાર કે જવાબ લખો:'}
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={replyInput}
                    onChange={(e) => setReplyInput(e.target.value)}
                    placeholder={
                      isEnglish
                        ? 'Share scriptural insight or encouragement...'
                        : 'શાસ્ત્રમાંથી ઉત્તેજન આપતો શબ્દ લખો...'
                    }
                    className="flex-1 min-w-0 px-3.5 sm:px-4 py-2.5 rounded-xl border border-stone-200/70 dark:border-darkBg-border bg-slate-50 dark:bg-darkBg text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                  <button
                    type="submit"
                    className="px-4 sm:px-5 py-2.5 rounded-xl bg-forest dark:bg-forest-light text-ivory text-xs font-bold flex items-center gap-1.5 shadow-sm border border-gold/30 shrink-0"
                  >
                    <Send className="w-3.5 h-3.5 text-gold" />
                    <span>{isEnglish ? 'Reply' : 'મોકલો'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: STUDY GROUPS */}
      {activeTab === 'groups' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STUDY_GROUPS.map((grp) => (
            <div
              key={grp.id}
              className="p-6 rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-card flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <span className="text-[11px] font-sans font-bold bg-forest/10 dark:bg-darkBg text-forest dark:text-gold px-2.5 py-1 rounded-full border border-forest/10">
                  {grp.format}
                </span>

                <h3 className="text-lg font-bold text-forest-deep dark:text-ivory leading-snug">
                  {grp.name}
                </h3>

                <p className="text-xs text-vachanText-body dark:text-gray-300 leading-relaxed">
                  {grp.description}
                </p>

                <div className="text-xs space-y-1.5 text-vachanText-main dark:text-gray-400 font-sans pt-2 border-t border-slate-100 dark:border-darkBg-border">
                  <div>⏰ <strong>{isEnglish ? 'Time:' : 'સમય:'}</strong> {grp.schedule}</div>
                  <div>🗣️ <strong>{isEnglish ? 'Language:' : 'ભાષા:'}</strong> {grp.language}</div>
                  <div>👥 <strong>{isEnglish ? 'Members:' : 'સભ્યો:'}</strong> {grp.membersCount} {isEnglish ? 'joined' : 'જોડાઈ ચૂક્યા છે'}</div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => addToast(isEnglish ? 'Group join request sent!' : 'સંગત જૂથ સાથે જોડાવાની વિનંતી મોકલાઈ', 'success')}
                  className="w-full py-2.5 rounded-xl bg-forest dark:bg-forest-light text-ivory text-xs font-bold hover:brightness-110 transition-all flex items-center justify-center gap-1.5 shadow-sm border border-gold/30"
                >
                  <Users className="w-3.5 h-3.5 text-gold" />
                  <span>{isEnglish ? 'Join Group' : 'જૂથમાં જોડાઓ'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
