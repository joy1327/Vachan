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

const LIKES_KEY = 'vachan_community_likes_v1';
const REPLIES_KEY = 'vachan_community_replies_v1';
const GROUPS_KEY = 'vachan_community_groups_v1';

export const Community = () => {
  const { addToast } = useToast();
  const { isEnglish, t, formatDate, formatNumber } = useLanguage();
  const [activeTab, setActiveTab] = useState('testimonies'); // 'testimonies' | 'discussions' | 'groups'
  const [likedIds, setLikedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(LIKES_KEY) || '[]');
    } catch {
      return [];
    }
  });
  const [repliesByDisc, setRepliesByDisc] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(REPLIES_KEY) || '{}');
    } catch {
      return {};
    }
  });
  const [joinedGroupIds, setJoinedGroupIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(GROUPS_KEY) || '[]');
    } catch {
      return [];
    }
  });
  const [replyInput, setReplyInput] = useState('');
  const [selectedDiscId, setSelectedDiscId] = useState(COMMUNITY_DISCUSSIONS[0].id);
  const selectedDiscussion = COMMUNITY_DISCUSSIONS.find((d) => d.id === selectedDiscId) || COMMUNITY_DISCUSSIONS[0];

  const testimonies = COMMUNITY_TESTIMONIES.map((item) => ({
    ...item,
    likes: item.likes + (likedIds.includes(item.id) ? 1 : 0),
    isLiked: likedIds.includes(item.id),
  }));

  const handleLikeTestimony = (id) => {
    const already = likedIds.includes(id);
    const next = already ? likedIds.filter((x) => x !== id) : [...likedIds, id];
    setLikedIds(next);
    try {
      localStorage.setItem(LIKES_KEY, JSON.stringify(next));
    } catch {}
    addToast(
      already ? t('toasts.encouragementRemoved') : t('toasts.encouragementSent'),
      'success'
    );
  };

  const handleShare = async (title, content) => {
    const shareText = `${title}\n\n${content}\n\n— ${t('community.title')}`;
    const result = await shareContent({
      title,
      text: shareText,
      url: window.location.href,
    });
    if (result === 'copied') {
      addToast(t('toasts.testimonyCopied'), 'success');
    } else if (result === 'failed') {
      addToast(t('toasts.shareFailed'), 'error');
    }
  };

  const handleAddReply = (e) => {
    e.preventDefault();
    const trimmed = replyInput.trim();
    if (!trimmed) return;
    const discId = selectedDiscussion.id;
    const newReply = {
      id: Date.now(),
      text: trimmed,
      createdAt: new Date().toISOString(),
    };
    const next = {
      ...repliesByDisc,
      [discId]: [...(repliesByDisc[discId] || []), newReply],
    };
    setRepliesByDisc(next);
    try {
      localStorage.setItem(REPLIES_KEY, JSON.stringify(next));
    } catch {}
    addToast(t('toasts.replyAdded'), 'success');
    setReplyInput('');
  };

  const handleToggleGroup = (groupId) => {
    const joined = joinedGroupIds.includes(groupId);
    const next = joined ? joinedGroupIds.filter((x) => x !== groupId) : [...joinedGroupIds, groupId];
    setJoinedGroupIds(next);
    try {
      localStorage.setItem(GROUPS_KEY, JSON.stringify(next));
    } catch {}
    addToast(
      joined ? t('toasts.groupLeft') : t('toasts.groupJoined'),
      'success'
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 font-gujarati animate-fade-in pb-28 space-y-10">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest/10 dark:bg-darkBg text-forest dark:text-gold text-xs font-bold border border-forest/10">
          <Users className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
          <span>{t('community.badge')}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-forest-deep dark:text-ivory">
          {t('community.title')}
        </h1>
        <p className="text-xs sm:text-base text-vachanText-body dark:text-gray-400">
          {t('community.subtitle')}
        </p>
      </div>

      {/* Backend & Demonstration Notice Banner */}
      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-darkBg-card border border-stone-200/70 dark:border-darkBg-border flex items-start gap-3 text-xs leading-relaxed text-vachanText-body dark:text-gray-300 shadow-2xs">
        <Shield className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <strong className="text-forest dark:text-gold">
            {t('community.noticeTitle')}
          </strong>
          {t('community.noticeBody')}
        </div>
      </div>

      {/* Tab Navigation */}
      <div
        role="tablist"
        aria-label={t('community.tabsLabel')}
        className="flex items-center sm:justify-center gap-2 border-b border-stone-200/70 dark:border-darkBg-border pb-4 overflow-x-auto scrollbar-none"
      >
        {[
          { id: 'testimonies', label: t('community.tabTestimonies') },
          { id: 'discussions', label: t('community.tabDiscussions') },
          { id: 'groups', label: t('community.tabGroups') },
        ].map((tab) => (
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`whitespace-nowrap shrink-0 px-4 sm:px-6 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm font-bold transition-all ${
              activeTab === tab.id
                ? 'bg-forest text-gold-light dark:bg-forest-light dark:text-ivory shadow-soft font-bold'
                : 'bg-white dark:bg-darkBg text-vachanText-body dark:text-darkBg-muted hover:bg-slate-100 dark:hover:bg-darkBg-hover border border-stone-200/70 dark:border-darkBg-border'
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
            {testimonies.map((item) => {
              const titleText = isEnglish ? (item.englishTitle || item.title) : item.title;
              const contentText = isEnglish ? (item.englishContent || item.content) : item.content;
              return (
                <div
                  key={item.id}
                  className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-card flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <h2 className="text-sm font-bold text-forest-deep dark:text-ivory">
                          {isEnglish ? (item.englishAuthor || item.author) : item.author}
                        </h2>
                        <p className="text-xs text-vachanText-secondary dark:text-darkBg-muted font-sans font-medium">
                          {isEnglish ? (item.englishRole || item.role) : item.role} • {isEnglish ? (item.englishCity || item.city) : item.city}
                        </p>
                      </div>
                      <span className="text-xs font-sans text-vachanText-secondary dark:text-darkBg-muted">
                        {isEnglish ? (item.englishDate || item.date) : item.date}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-forest dark:text-gold leading-snug">
                      {titleText}
                    </h3>

                    <p className="text-xs sm:text-sm text-vachanText-body dark:text-darkBg-muted leading-relaxed font-gujarati">
                      "{contentText}"
                    </p>

                    <div className="text-xs font-bold font-sans text-gold-dark dark:text-gold bg-gold/10 inline-block px-2.5 py-1 rounded-md border border-gold/20">
                      {t('community.refPrefix')}{isEnglish ? (item.englishVerseRef || item.verseRef) : item.verseRef}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-darkBg-border flex items-center justify-between text-xs text-vachanText-secondary dark:text-darkBg-muted">
                    <button
                      type="button"
                      aria-pressed={item.isLiked}
                      onClick={() => handleLikeTestimony(item.id)}
                      className={`flex items-center gap-1.5 py-1.5 px-2.5 rounded-lg transition-colors font-bold ${
                        item.isLiked ? 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/30' : 'hover:text-rose-500'
                      }`}
                    >
                      <Heart className="w-4 h-4 text-rose-500 fill-current" aria-hidden="true" />
                      <span>{t('community.encouragements', { count: formatNumber(item.likes) })}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleShare(titleText, contentText)}
                      className="flex items-center gap-1.5 py-1.5 px-2.5 rounded-lg hover:text-forest dark:hover:text-gold transition-colors font-bold"
                    >
                      <Share2 className="w-4 h-4" aria-hidden="true" />
                      <span>{t('common.share')}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: DISCUSSIONS */}
      {activeTab === 'discussions' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Discussions List */}
            <div className="md:col-span-5 space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-vachanText-secondary dark:text-darkBg-muted font-sans px-1">
                {t('community.activeTopics')}
              </h2>
              {COMMUNITY_DISCUSSIONS.map((disc) => {
                const isSelected = selectedDiscussion.id === disc.id;
                const extraReplies = (repliesByDisc[disc.id] || []).length;
                return (
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    key={disc.id}
                    onClick={() => setSelectedDiscId(disc.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all shadow-2xs ${
                      isSelected
                        ? 'bg-forest text-ivory border-gold dark:bg-forest-light shadow-soft font-bold'
                        : 'bg-white dark:bg-darkBg-card border-stone-200/80 dark:border-darkBg-border hover:border-gold'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      {disc.pinned && (
                        <Pin className="w-3.5 h-3.5 text-gold flex-shrink-0" aria-hidden="true" />
                      )}
                      <span className="text-[10px] font-sans opacity-80">
                        {isEnglish ? (disc.englishLastActive || disc.lastActive) : disc.lastActive}
                      </span>
                    </div>
                    <h3
                      className={`text-sm font-bold leading-snug line-clamp-2 ${
                        isSelected ? 'text-ivory' : 'text-forest-deep dark:text-ivory'
                      }`}
                    >
                      {isEnglish ? (disc.englishTitle || disc.title) : disc.title}
                    </h3>
                    <span
                      className={`text-xs block mt-2 font-sans ${
                        isSelected ? 'text-gold-light' : 'text-vachanText-secondary dark:text-darkBg-muted'
                      }`}
                    >
                      {t('community.repliesCount', { count: formatNumber(disc.repliesCount + extraReplies) })} • {isEnglish ? (disc.englishAuthor || disc.author) : disc.author}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Discussion Thread */}
            <div className="md:col-span-7 rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border p-6 sm:p-8 space-y-5 shadow-card">
              <div className="pb-3 border-b border-stone-200/70 dark:border-darkBg-border">
                <span className="text-xs text-gold-dark dark:text-gold font-sans font-bold">
                  {t('community.startedBy')}{isEnglish ? (selectedDiscussion.englishAuthor || selectedDiscussion.author) : selectedDiscussion.author}
                </span>
                <h2 className="text-xl font-bold text-forest-deep dark:text-ivory mt-1">
                  {isEnglish ? (selectedDiscussion.englishTitle || selectedDiscussion.title) : selectedDiscussion.title}
                </h2>
              </div>

              <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-200 leading-relaxed bg-slate-50 dark:bg-darkBg p-4 rounded-2xl border border-stone-200/70 dark:border-darkBg-border">
                {isEnglish ? (selectedDiscussion.englishSummary || selectedDiscussion.summary) : selectedDiscussion.summary}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {((isEnglish && selectedDiscussion.englishTags) ? selectedDiscussion.englishTags : selectedDiscussion.tags).map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-forest/10 dark:bg-darkBg text-forest dark:text-gold px-2.5 py-0.5 rounded-lg font-sans font-bold"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {(repliesByDisc[selectedDiscussion.id] || []).length > 0 && (
                <div className="space-y-2 pt-2 border-t border-stone-100 dark:border-darkBg-border">
                  <p className="text-xs font-bold text-forest-deep dark:text-gold">
                    {t('community.yourResponses')}
                  </p>
                  {repliesByDisc[selectedDiscussion.id].map((rep) => (
                    <div
                      key={rep.id}
                      className="p-3 rounded-xl bg-ivory dark:bg-darkBg border border-stone-200/70 dark:border-darkBg-border text-xs sm:text-sm text-vachanText-main dark:text-gray-200 flex items-start justify-between gap-2"
                    >
                      <span>{rep.text}</span>
                      <span className="text-[11px] text-vachanText-secondary dark:text-darkBg-muted shrink-0 font-sans">
                        {formatDate(rep.createdAt)}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Reply Input Form */}
              <form onSubmit={handleAddReply} className="pt-4 space-y-3">
                <label htmlFor="community-reply-input" className="block text-xs font-bold text-vachanText-main dark:text-gray-300">
                  {t('community.postResponseLabel')}
                </label>
                <div className="flex gap-2">
                  <input
                    id="community-reply-input"
                    type="text"
                    value={replyInput}
                    onChange={(e) => setReplyInput(e.target.value)}
                    placeholder={t('community.replyPlaceholder')}
                    className="flex-1 min-w-0 px-3.5 sm:px-4 py-2.5 rounded-xl border border-stone-200/70 dark:border-darkBg-border bg-slate-50 dark:bg-darkBg text-base sm:text-sm focus:ring-2 focus:ring-gold"
                  />
                  <button
                    type="submit"
                    disabled={!replyInput.trim()}
                    className="px-4 sm:px-5 py-2.5 min-h-[42px] rounded-xl bg-forest dark:bg-forest-light text-ivory text-xs font-bold flex items-center gap-1.5 shadow-sm border border-gold/30 shrink-0 disabled:opacity-45 disabled:pointer-events-none"
                  >
                    <Send className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                    <span>{t('community.replyBtn')}</span>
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
          {STUDY_GROUPS.map((grp) => {
            const isJoined = joinedGroupIds.includes(grp.id);
            return (
              <div
                key={grp.id}
                className="p-6 rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-card flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <span className="text-[11px] font-sans font-bold bg-forest/10 dark:bg-darkBg text-forest dark:text-gold px-2.5 py-1 rounded-full border border-forest/10 dark:border-darkBg-border">
                    {isEnglish ? (grp.englishFormat || grp.format) : grp.format}
                  </span>

                  <h2 className="text-lg font-bold text-forest-deep dark:text-ivory leading-snug">
                    {isEnglish ? (grp.englishName || grp.name) : grp.name}
                  </h2>

                  <p className="text-xs text-vachanText-body dark:text-darkBg-muted leading-relaxed">
                    {isEnglish ? (grp.englishDescription || grp.description) : grp.description}
                  </p>

                  <div className="text-xs space-y-1.5 text-vachanText-main dark:text-darkBg-muted font-sans pt-2 border-t border-slate-100 dark:border-darkBg-border">
                    <div><span aria-hidden="true">⏰ </span><strong>{t('community.timeLabel')}</strong> {isEnglish ? (grp.englishSchedule || grp.schedule) : grp.schedule}</div>
                    <div><span aria-hidden="true">🗣️ </span><strong>{t('community.languageLabel')}</strong> {isEnglish ? (grp.englishLanguage || grp.language) : grp.language}</div>
                    <div><span aria-hidden="true">👥 </span><strong>{t('community.membersLabel')}</strong> {t('community.membersJoined', { count: formatNumber(grp.membersCount + (isJoined ? 1 : 0)) })}</div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    aria-pressed={isJoined}
                    onClick={() => handleToggleGroup(grp.id)}
                    className={`w-full py-2.5 min-h-[42px] rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm border ${
                      isJoined
                        ? 'bg-emerald-600 text-white border-emerald-500'
                        : 'bg-forest dark:bg-forest-light text-ivory hover:brightness-110 border-gold/30'
                    }`}
                  >
                    <Users className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                    <span>
                      {isJoined ? t('community.joinedGroup') : t('community.joinGroup')}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
