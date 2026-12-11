import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Sun,
  ArrowRight,
  Sparkles,
  Users,
  Calendar,
  Layers,
  ChevronRight,
  Music,
  Heart,
  Volume2,
  Compass,
} from 'lucide-react';
import { DailyVerseCard } from '../components/verses/DailyVerseCard';
import { bibleService } from '../services/bibleService';
import { POPULAR_PASSAGES } from '../data/sampleBibleData';
import { BIBLE_TOPICS } from '../data/topicsData';
import { useLanguage } from '../context/LanguageContext';

const QUICK_BOOK_LINKS = [
  { bookId: 'GEN', chapter: 1, guj: 'ઉત્પત્તિ ૧', eng: 'Genesis 1' },
  { bookId: 'PSA', chapter: 23, guj: 'ગીતશાસ્ત્ર ૨૩', eng: 'Psalms 23' },
  { bookId: 'PRO', chapter: 3, guj: 'નીતિવચનો ૩', eng: 'Proverbs 3' },
  { bookId: 'ISA', chapter: 40, guj: 'યશાયા ૪૦', eng: 'Isaiah 40' },
  { bookId: 'MAT', chapter: 5, guj: 'માથ્થી ૫', eng: 'Matthew 5' },
  { bookId: 'JHN', chapter: 3, guj: 'યોહાન ૩', eng: 'John 3' },
  { bookId: 'ROM', chapter: 8, guj: 'રોમનો ૮', eng: 'Romans 8' },
  { bookId: 'PHP', chapter: 4, guj: 'ફિલિપ્પી ૪', eng: 'Philippians 4' },
];

export const Home = () => {
  const { language, isEnglish, t } = useLanguage();
  const dailyVerse = bibleService.getDailyVerse(null, language);

  return (
    <div className="space-y-14 sm:space-y-20 pb-24 font-gujarati animate-fade-in">
      {/* A. Hero Section - Serene Sanctuary with Bespoke Christian Sunrise & Bible Imagery */}
      <section className="relative overflow-hidden bg-forest-deep text-ivory pt-16 sm:pt-24 pb-24 sm:pb-36 px-4 sm:px-6 lg:px-8 border-b border-gold/25">
        {/* Background Sanctuary Photo */}
        <img
          src="/images/hero-sanctuary.jpg"
          alt={t('hero.imageAlt')}
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
        />
        {/* Deep Forest Green Directional Scrim for High-Contrast Typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b sm:bg-gradient-to-r from-[#0F2A22]/92 via-[#173D32]/80 to-[#0F2A22]/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0F2A22]/85 to-transparent"
        />

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="max-w-2xl space-y-5 sm:space-y-6 text-center sm:text-left mx-auto sm:mx-0">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-gold/40 text-gold-light text-xs sm:text-sm font-semibold shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
              <span>{t('hero.badge')}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white leading-[1.2] drop-shadow-sm">
              {t('hero.title')}
            </h1>

            <p className="text-sm sm:text-lg text-ivory/90 max-w-xl mx-auto sm:mx-0 font-normal leading-[1.8]">
              {t('hero.description')}
            </p>

            <p className="text-xs sm:text-sm font-serif italic text-gold-light tracking-wider">
              {t('hero.motto')}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center sm:items-start justify-center sm:justify-start gap-3 sm:gap-4">
              <Link
                to="/read"
                className="w-full sm:w-auto px-7 py-3.5 min-h-[48px] rounded-2xl bg-gold hover:bg-gold-light text-forest-deep font-extrabold text-sm sm:text-base shadow-lg hover:shadow-glow-gold transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <BookOpen className="w-4 h-4 stroke-[2.3]" aria-hidden="true" />
                <span>{t('hero.ctaRead')}</span>
              </Link>

              <Link
                to="/daily-verse"
                className="w-full sm:w-auto px-7 py-3.5 min-h-[48px] rounded-2xl bg-white/12 hover:bg-white/20 backdrop-blur-md border border-gold/60 text-white font-bold text-sm sm:text-base transition-all active:scale-95 flex items-center justify-center gap-2 shadow-xs"
              >
                <Sun className="w-4 h-4 text-gold" aria-hidden="true" />
                <span>{t('hero.ctaDaily')}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
        {/* B. Verse of the Day Section */}
        <section className="-mt-14 sm:-mt-20 relative z-20">
          <DailyVerseCard verseData={dailyVerse} className="max-w-[760px] mx-auto shadow-soft-lg" />
        </section>

        {/* C. Browse the Bible (Old & New Testament) */}
        <section className="space-y-6 sm:space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-1.5">
            <span className="text-xs uppercase tracking-wider font-sans font-extrabold text-gold-dark dark:text-gold">
              {t('home.canonicalEyebrow')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-forest-deep dark:text-ivory">
              {t('home.scripturesHeading')}
            </h2>
            <p className="text-xs sm:text-sm text-vachanText-body dark:text-darkBg-muted leading-relaxed">
              {t('home.scripturesDesc')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {/* Old Testament Card */}
            <div className="relative overflow-hidden rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/85 dark:border-darkBg-border p-7 sm:p-8 shadow-soft hover:shadow-soft-lg hover:border-gold/60 transition-all group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-forest/10 dark:bg-darkBg text-forest dark:text-gold flex items-center justify-center mb-5 group-hover:scale-105 transition-transform border border-forest/10 dark:border-darkBg-border">
                  <Layers className="w-6 h-6 stroke-[2.2]" aria-hidden="true" />
                </div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="text-xl sm:text-2xl font-bold text-forest-deep dark:text-ivory">
                    {t('home.otTitle')}
                  </h3>
                  <span className="text-xs font-sans font-bold bg-stone-100 dark:bg-darkBg text-forest-deep dark:text-gold px-3 py-1 rounded-full border border-stone-200 dark:border-darkBg-border">
                    {t('home.otBooks')}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-vachanText-body dark:text-darkBg-muted leading-[1.8] mb-6">
                  {t('home.otDesc')}
                </p>
              </div>
              <Link
                to="/read/GEN/1"
                className="inline-flex items-center gap-2 text-sm font-bold text-forest dark:text-gold hover:underline group-hover:text-gold-dark dark:group-hover:text-gold-light transition-colors py-1"
              >
                <span>{t('home.otStart')}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
            </div>

            {/* New Testament Card */}
            <div className="relative overflow-hidden rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/85 dark:border-darkBg-border p-7 sm:p-8 shadow-soft hover:shadow-soft-lg hover:border-gold/60 transition-all group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-gold/15 dark:bg-darkBg text-gold-dark dark:text-gold flex items-center justify-center mb-5 group-hover:scale-105 transition-transform border border-gold/30">
                  <BookOpen className="w-6 h-6 stroke-[2.2]" aria-hidden="true" />
                </div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="text-xl sm:text-2xl font-bold text-forest-deep dark:text-ivory">
                    {t('home.ntTitle')}
                  </h3>
                  <span className="text-xs font-sans font-bold bg-gold/15 dark:bg-darkBg text-gold-dark dark:text-gold px-3 py-1 rounded-full border border-gold/30">
                    {t('home.ntBooks')}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-vachanText-body dark:text-darkBg-muted leading-[1.8] mb-6">
                  {t('home.ntDesc')}
                </p>
              </div>
              <Link
                to="/read/MAT/1"
                className="inline-flex items-center gap-2 text-sm font-bold text-forest dark:text-gold hover:underline group-hover:text-gold-dark dark:group-hover:text-gold-light transition-colors py-1"
              >
                <span>{t('home.ntStart')}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Quick Bible Book & Chapter Navigation */}
          <div className="rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border p-4 sm:p-5 shadow-card space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-forest-deep dark:text-ivory flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-gold-dark dark:text-gold" aria-hidden="true" />
                <span>{t('home.quickJumpTitle')}</span>
              </span>
              <Link
                to="/read"
                className="text-xs font-bold text-forest dark:text-gold hover:underline inline-flex items-center gap-1"
              >
                <span>{t('home.all66Short')}</span>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {QUICK_BOOK_LINKS.map((item) => (
                <Link
                  key={`${item.bookId}-${item.chapter}`}
                  to={`/read/${item.bookId}/${item.chapter}`}
                  className="px-3.5 py-2 min-h-[38px] inline-flex items-center rounded-xl bg-ivory dark:bg-darkBg border border-stone-200/80 dark:border-darkBg-border hover:border-gold hover:bg-gold/15 text-xs font-bold text-forest-deep dark:text-ivory transition-all"
                >
                  {isEnglish ? item.eng : item.guj}
                </Link>
              ))}
            </div>
          </div>

          <div className="text-center pt-1">
            <Link
              to="/read"
              className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[44px] rounded-2xl bg-forest dark:bg-forest-light text-ivory text-sm font-bold hover:bg-forest-light transition-all shadow-soft"
            >
              <span>{t('home.viewAllBooks')}</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* D. Popular Bible Passages */}
        <section className="space-y-8 sm:space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200/80 dark:border-darkBg-border pb-4">
            <div>
              <span className="text-xs uppercase tracking-wider font-sans font-extrabold text-gold-dark dark:text-gold">
                {t('home.gemsEyebrow')}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-forest-deep dark:text-ivory mt-1">
                {t('home.popularHeading')}
              </h2>
            </div>
            <Link
              to="/read"
              className="text-xs sm:text-sm font-bold text-forest dark:text-gold hover:underline flex items-center gap-1 py-1"
            >
              <span>{t('home.viewAllChapters')}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {POPULAR_PASSAGES.map((item) => (
              <Link
                key={item.id}
                to={`/read/${item.bookId}/${item.chapter}`}
                className="p-6 rounded-2xl bg-white dark:bg-darkBg-card border border-slate-200/90 dark:border-darkBg-border hover:border-gold hover:dark:bg-darkBg-hover hover:shadow-soft-lg transition-all group flex flex-col justify-between shadow-card"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-sans font-bold bg-forest/10 dark:bg-darkBg text-forest dark:text-gold px-2.5 py-1 rounded-lg border border-forest/10 dark:border-darkBg-border">
                      {isEnglish ? (item.englishTheme || item.theme) : item.theme}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-forest-deep dark:text-ivory group-hover:text-gold-dark dark:group-hover:text-gold transition-colors mb-2">
                    {isEnglish ? item.subTitle : item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-vachanText-body dark:text-darkBg-muted line-clamp-3 leading-relaxed">
                    {isEnglish ? (item.englishDescription || item.description) : item.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 dark:border-darkBg-border flex items-center justify-between text-xs font-bold text-forest dark:text-gold group-hover:underline">
                  <span>{t('home.readChapter')}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* E. Explore by Topic */}
        <section className="space-y-8 sm:space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs uppercase tracking-wider font-sans font-extrabold text-gold-dark dark:text-gold">
              {t('home.topicsEyebrow')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-forest-deep dark:text-ivory">
              {t('home.topicsHeading')}
            </h2>
            <p className="text-xs sm:text-sm text-vachanText-body dark:text-darkBg-muted">
              {t('home.topicsDesc')}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
            {BIBLE_TOPICS.map((topic) => (
              <Link
                key={topic.id}
                to={`/study/${topic.slug}`}
                className="p-5 rounded-2xl bg-white dark:bg-darkBg-card border border-slate-200/90 dark:border-darkBg-border hover:border-gold hover:dark:bg-darkBg-hover hover:shadow-soft-lg transition-all text-center group flex flex-col items-center justify-center space-y-2 shadow-card"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner-soft border border-black/5"
                  style={{ backgroundColor: `${topic.color}15`, color: topic.color }}
                  aria-hidden="true"
                >
                  <Sparkles className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-forest-deep dark:text-ivory group-hover:text-gold-dark dark:group-hover:text-gold transition-colors">
                  {isEnglish ? topic.englishTitle : topic.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>

        {/* Song Sangrah Featured Showcase */}
        <section className="rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border p-7 sm:p-10 shadow-soft">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="md:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 text-gold-dark dark:text-gold text-xs font-bold border border-gold/30">
                <Music className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('home.songsBadge')}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-forest-deep dark:text-ivory">
                {t('home.songsHeading')}
              </h2>
              <p className="text-xs sm:text-sm text-vachanText-body dark:text-darkBg-muted leading-[1.8]">
                {t('home.songsDesc')}
              </p>
            </div>
            <div className="md:col-span-4 flex flex-col justify-center">
              <Link
                to="/songs"
                className="w-full py-3.5 min-h-[44px] rounded-2xl bg-forest hover:bg-forest-light text-ivory text-center font-bold text-sm transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <Music className="w-4 h-4 text-gold" aria-hidden="true" />
                <span>{t('home.openSongs')}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* F. Daily Spiritual Growth Highlights */}
        <section className="space-y-6">
          <div className="rounded-3xl bg-gradient-to-br from-forest-deep via-forest to-forest-light text-ivory p-8 sm:p-12 relative overflow-hidden border border-gold/35 shadow-soft-lg">
            <div className="relative z-10 max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-gold-light text-xs font-bold border border-gold/30">
                <Calendar className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                <span>{t('home.growthBadge')}</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight text-white">
                {t('home.growthHeading')}
              </h2>
              <p className="text-xs sm:text-sm text-ivory/90 leading-[1.8]">
                {t('home.growthDesc')}
              </p>
              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link
                  to="/plans"
                  className="px-6 py-3 min-h-[44px] inline-flex items-center rounded-xl bg-gold hover:bg-gold-light text-forest-deep font-extrabold text-sm transition-all shadow-md active:scale-95"
                >
                  {t('home.startPlans')}
                </Link>
                <Link
                  to="/study"
                  className="px-6 py-3 min-h-[44px] inline-flex items-center rounded-xl bg-white/12 hover:bg-white/20 text-white font-bold text-sm transition-all border border-gold/50 shadow-soft active:scale-95"
                >
                  {t('home.studyTopics')}
                </Link>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                to: '/daily-verse',
                icon: Sun,
                title: t('home.cardDailyTitle'),
                desc: t('home.cardDailyDesc'),
              },
              {
                to: '/prayer',
                icon: Heart,
                title: t('home.cardPrayerTitle'),
                desc: t('home.cardPrayerDesc'),
              },
              {
                to: '/study',
                icon: Compass,
                title: t('home.cardStudyTitle'),
                desc: t('home.cardStudyDesc'),
              },
              {
                to: '/read',
                icon: Volume2,
                title: t('home.cardAudioTitle'),
                desc: t('home.cardAudioDesc'),
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.to}
                  to={card.to}
                  className="p-5 rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/85 dark:border-darkBg-border hover:border-gold hover:dark:bg-darkBg-hover transition-all group shadow-card space-y-2.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-forest/10 dark:bg-darkBg text-forest dark:text-gold flex items-center justify-center border border-forest/10 dark:border-darkBg-border group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-forest-deep dark:text-ivory group-hover:text-gold-dark dark:group-hover:text-gold transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-vachanText-body dark:text-darkBg-muted leading-relaxed">
                    {card.desc}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* G. Community Invitation */}
        <section className="rounded-3xl bg-white dark:bg-darkBg-card border border-slate-200/90 dark:border-darkBg-border p-8 sm:p-12 shadow-soft">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/10 dark:bg-darkBg text-forest dark:text-gold text-xs font-bold border border-forest/10 dark:border-darkBg-border">
                <Users className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('home.communityBadge')}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-forest-deep dark:text-ivory">
                {t('home.communityHeading')}
              </h2>
              <p className="text-xs sm:text-sm text-vachanText-body dark:text-darkBg-muted leading-[1.8]">
                {t('home.communityDesc')}
              </p>
              <div className="text-xs text-vachanText-secondary dark:text-darkBg-muted bg-slate-50 dark:bg-darkBg p-3.5 rounded-xl border border-slate-200/70 dark:border-darkBg-border">
                <span aria-hidden="true">🛡️ </span>
                {t('home.privacyNotice')}
              </div>
            </div>
            <div className="md:col-span-4 flex flex-col gap-3">
              <Link
                to="/community"
                className="w-full py-3.5 min-h-[44px] flex items-center justify-center rounded-xl bg-forest dark:bg-forest-light text-ivory text-center font-bold text-sm hover:bg-forest-light transition-all shadow-soft"
              >
                {t('home.joinCommunity')}
              </Link>
              <Link
                to="/prayer"
                className="w-full py-3.5 min-h-[44px] flex items-center justify-center rounded-xl bg-slate-100 dark:bg-darkBg text-forest-deep dark:text-gray-200 text-center font-bold text-sm hover:bg-slate-200 dark:hover:bg-darkBg-hover transition-all border border-slate-200 dark:border-darkBg-border"
              >
                {t('home.visitPrayer')}
              </Link>
            </div>
          </div>
        </section>

        {/* H. Final Call to Action */}
        <section className="text-center py-12 sm:py-16 px-6 rounded-3xl bg-ivory dark:bg-darkBg-surface border border-slate-200/90 dark:border-darkBg-border space-y-5 shadow-card">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-forest-deep dark:text-ivory">
            {t('home.finalTitle')}
          </h2>
          <p className="text-xs sm:text-base text-vachanText-body dark:text-darkBg-muted max-w-xl mx-auto leading-relaxed">
            {t('home.finalDesc')}
          </p>
          <div className="pt-2">
            <Link
              to="/read"
              className="inline-flex items-center gap-2 px-8 py-3.5 min-h-[44px] rounded-2xl bg-forest dark:bg-forest-light text-ivory font-extrabold text-sm sm:text-base hover:bg-forest-light transition-all shadow-soft active:scale-95"
            >
              <span>{t('home.startReadingNow')}</span>
              <ArrowRight className="w-5 h-5 text-gold" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};
