import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Sun,
  Compass,
  ArrowRight,
  Heart,
  Shield,
  Sparkles,
  Users,
  Calendar,
  Layers,
  ChevronRight,
  Bookmark,
  CheckCircle2,
  Music,
} from 'lucide-react';
import { DailyVerseCard } from '../components/verses/DailyVerseCard';
import { bibleService } from '../services/bibleService';
import { POPULAR_PASSAGES } from '../data/sampleBibleData';
import { BIBLE_TOPICS } from '../data/topicsData';
import { READING_PLANS } from '../data/readingPlans';
import { useLanguage } from '../context/LanguageContext';

export const Home = () => {
  const navigate = useNavigate();
  const { language, isEnglish, t } = useLanguage();
  const dailyVerse = bibleService.getDailyVerse(null, language);

  return (
    <div className="space-y-12 sm:space-y-20 pb-24 font-gujarati animate-fade-in">
      {/* A. Hero Section - Calm Editorial */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0F2236] via-[#102A43] to-[#153450] text-ivory pt-14 sm:pt-24 pb-20 sm:pb-32 px-4 sm:px-6 lg:px-8 border-b border-forest-light/30">
        {/* Ambient Sacred Lighting Backdrop */}
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold via-forest to-forest-dark" />
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-gold/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-scripture-light/30 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center space-y-5 sm:space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-gold/30 text-gold text-xs sm:text-sm font-semibold shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span>
              {isEnglish
                ? 'Holy Bible & Christian Spiritual Growth Platform'
                : 'ગુજરાતી બાઇબલ અને ખ્રિસ્તી આત્મિક વિકાસ પ્લેટફોર્મ'}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight drop-shadow-xs">
            {isEnglish ? 'Life in the Word of God' : 'ઈશ્વરના વચનમાં જીવન'}
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-ivory/85 max-w-2xl mx-auto font-normal leading-relaxed">
            {isEnglish
              ? 'Read the Holy Bible in your language, reflect on Scripture, pray, and draw closer to God in faith.'
              : 'તમારી ગુજરાતી ભાષામાં પવિત્ર બાઇબલ વાંચો, ઈશ્વરના વચનને સમજો અને પ્રભુની નજીક આવો.'}
          </p>

          <p className="text-xs sm:text-sm font-serif italic text-gold-light tracking-wider">
            “Read. Reflect. Pray. Grow in Faith.”
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5">
            <Link
              to="/read"
              className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-gold to-gold-dark hover:brightness-105 text-forest-deep font-extrabold text-sm sm:text-base shadow-md hover:shadow-glow-gold transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              <BookOpen className="w-4 h-4 stroke-[2.3]" />
              <span>{isEnglish ? 'Read Bible' : 'બાઇબલ વાંચો'}</span>
            </Link>

            <Link
              to="/daily-verse"
              className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 backdrop-blur-md border border-gold/40 text-white font-bold text-sm sm:text-base transition-all active:scale-95 flex items-center justify-center gap-2 shadow-xs"
            >
              <Sun className="w-4 h-4 text-gold" />
              <span>{isEnglish ? 'Verse of the Day' : 'આજનું વચન'}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
        {/* B. Verse of the Day Section */}
        <section className="-mt-14 sm:-mt-20 relative z-20">
          <DailyVerseCard verseData={dailyVerse} className="max-w-3xl mx-auto shadow-soft-lg" />
        </section>

        {/* C. Browse the Bible (Old & New Testament) */}
        <section className="space-y-6 sm:space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-1.5">
            <span className="text-[11px] uppercase tracking-wider font-sans font-extrabold text-gold">
              {isEnglish ? 'Canonical Scripture' : 'પવિત્ર શાસ્ત્ર પરિચય'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-forest-deep dark:text-ivory">
              {isEnglish ? 'The Holy Scriptures' : 'પવિત્ર શાસ્ત્રના બે કરાર'}
            </h2>
            <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-400">
              {isEnglish
                ? 'God’s eternal covenants in the Old Testament and salvation through Jesus Christ in the New Testament.'
                : 'જૂના કરારમાં ઈશ્વરની કરારબદ્ધ યોજના અને નવા કરારમાં ખ્રિસ્ત દ્વારા મુક્તિનું પ્રગટીકરણ.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {/* Old Testament Card */}
            <div className="relative overflow-hidden rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border p-6 sm:p-8 shadow-xs hover:shadow-soft hover:border-gold/50 transition-all group flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-forest/10 dark:bg-darkBg text-forest dark:text-gold flex items-center justify-center mb-4 group-hover:scale-105 transition-transform border border-forest/10">
                  <Layers className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div className="flex items-center justify-between mb-2.5">
                  <h3 className="text-xl sm:text-2xl font-bold text-forest-deep dark:text-ivory">
                    {isEnglish ? 'Old Testament' : 'જૂનો કરાર'}
                  </h3>
                  <span className="text-xs font-sans font-bold bg-stone-100 dark:bg-darkBg text-forest-deep dark:text-gold px-2.5 py-0.5 rounded-full border border-stone-200 dark:border-darkBg-border">
                    {isEnglish ? '39 Books' : '૩૯ પુસ્તકો'}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-300 leading-relaxed mb-6">
                  {isEnglish
                    ? 'Creation, God’s covenants, the Law, the history of Israel, Psalms, Proverbs, and the prophetic promises of the Messiah.'
                    : 'સૃષ્ટિની ઉત્પત્તિ, ઈશ્વરના કરાર, નિયમશાસ્ત્ર, ઈસ્રાએલનો ઇતિહાસ, ગીતો, શાણપણ અને મસીહાના આગમનની પ્રબોધકીય ભવિષ્યવાણીઓ.'}
                </p>
              </div>
              <Link
                to="/read/GEN/1"
                className="inline-flex items-center gap-2 text-sm font-bold text-forest dark:text-gold hover:underline group-hover:text-gold transition-colors"
              >
                <span>{isEnglish ? 'Start Reading (Genesis 1)' : 'જૂનો કરાર વાંચવાનું શરૂ કરો (ઉત્પત્તિ ૧)'}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* New Testament Card */}
            <div className="relative overflow-hidden rounded-3xl bg-white dark:bg-darkBg-card border border-slate-200/90 dark:border-darkBg-border p-7 sm:p-9 shadow-soft hover:shadow-soft-lg hover:border-gold/60 transition-all group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-gold/15 dark:bg-darkBg text-gold-dark dark:text-gold flex items-center justify-center mb-5 group-hover:scale-105 transition-transform border border-gold/30">
                  <BookOpen className="w-6 h-6 stroke-[2.2]" />
                </div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-2xl font-bold text-forest-deep dark:text-ivory">
                    {isEnglish ? 'New Testament' : 'નવો કરાર'}
                  </h3>
                  <span className="text-xs font-sans font-bold bg-gold/15 dark:bg-darkBg text-gold-dark dark:text-gold px-3 py-1 rounded-full border border-gold/30">
                    {isEnglish ? '27 Books' : '૨૭ પુસ્તકો'}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-300 leading-relaxed mb-6">
                  {isEnglish
                    ? 'The birth, teachings, miracles, crucifixion, resurrection of Jesus Christ, Acts of the Apostles, and the Gospel of everlasting life.'
                    : 'પ્રભુ ઈસુ ખ્રિસ્તનો જન્મ, જીવન, સેવા, ચમત્કારો, વધસ્તંભ પરનું બલિદાન, પુનરુત્થાન, પ્રેરિતોનાં કાર્યો અને શાશ્વત જીવનની સુવાર્તા.'}
                </p>
              </div>
              <Link
                to="/read/MAT/1"
                className="inline-flex items-center gap-2 text-sm font-bold text-forest dark:text-gold hover:underline group-hover:text-gold transition-colors"
              >
                <span>{isEnglish ? 'Start Reading (Matthew 1)' : 'નવો કરાર વાંચવાનું શરૂ કરો (માથ્થી ૧)'}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="text-center pt-2">
            <Link
              to="/read"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-forest dark:bg-forest-light text-ivory text-sm font-bold hover:bg-forest-light transition-all shadow-soft"
            >
              <span>{isEnglish ? 'View All 66 Books' : 'સર્વ ૬૬ પુસ્તકોની સૂચિ જુઓ (View All Books)'}</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* D. Popular Bible Passages */}
        <section className="space-y-8 sm:space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200/80 dark:border-darkBg-border pb-4">
            <div>
              <span className="text-xs uppercase tracking-wider font-sans font-extrabold text-gold">
                {isEnglish ? 'Scripture Gems' : 'શાસ્ત્રના રત્નો'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-forest-deep dark:text-ivory mt-1">
                {isEnglish ? 'Popular Bible Passages & Chapters' : 'લોકપ્રિય બાઇબલ વચનો અને અધ્યાયો'}
              </h2>
            </div>
            <Link
              to="/read"
              className="text-xs sm:text-sm font-bold text-forest dark:text-gold hover:underline flex items-center gap-1"
            >
              <span>{isEnglish ? 'View All Chapters' : 'બધા અધ્યાયો જુઓ'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {POPULAR_PASSAGES.map((item) => (
              <div
                key={item.id}
                onClick={() => navigate(`/read/${item.bookId}/${item.chapter}`)}
                className="p-6 rounded-2xl bg-white dark:bg-darkBg-card border border-slate-200/90 dark:border-darkBg-border hover:border-gold hover:shadow-soft-lg transition-all cursor-pointer group flex flex-col justify-between shadow-card"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-sans font-bold bg-forest/10 dark:bg-darkBg text-forest dark:text-gold px-2.5 py-1 rounded-lg border border-forest/10">
                      {item.theme}
                    </span>
                    <span className="text-xs text-vachanText-muted dark:text-gray-400 font-sans font-medium">
                      {item.subTitle}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-forest-deep dark:text-ivory group-hover:text-gold transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-300 line-clamp-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 dark:border-darkBg-border flex items-center justify-between text-xs font-bold text-forest dark:text-gold group-hover:underline">
                  <span>{isEnglish ? 'Read Chapter' : 'આ અધ્યાય વાંચો'}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* E. Explore by Topic */}
        <section className="space-y-8 sm:space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs uppercase tracking-wider font-sans font-extrabold text-gold">
              {isEnglish ? 'Scripture for Life' : 'જીવનની પરિસ્થિતિઓ માટે'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-forest-deep dark:text-ivory">
              {isEnglish ? 'Explore Bible by Topic' : 'વિષય અનુસાર વચન શોધો (Explore by Topic)'}
            </h2>
            <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-400">
              {isEnglish
                ? 'Love, hope, peace, or forgiveness — find Divine wisdom for your everyday life.'
                : 'પ્રેમ, આશા, શાંતિ કે ક્ષમા — તમારા જીવનની દરેક જરૂરિયાત માટે ઈશ્વરીય માર્ગદર્શન.'}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
            {BIBLE_TOPICS.map((topic) => (
              <Link
                key={topic.id}
                to={`/study/${topic.slug}`}
                className="p-5 rounded-2xl bg-white dark:bg-darkBg-card border border-slate-200/90 dark:border-darkBg-border hover:border-gold hover:shadow-soft-lg transition-all text-center group flex flex-col items-center justify-center space-y-2 shadow-card"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner-soft border border-black/5"
                  style={{ backgroundColor: `${topic.color}15`, color: topic.color }}
                >
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-forest-deep dark:text-ivory group-hover:text-gold transition-colors">
                  {topic.title}
                </h3>
                <span className="text-[11px] text-vachanText-muted dark:text-gray-400 font-sans">
                  {topic.englishTitle}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Song Sangrah Featured Showcase */}
        <section className="rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border p-7 sm:p-10 shadow-soft">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="md:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 text-gold-dark dark:text-gold text-xs font-bold border border-gold/30">
                <Music className="w-3.5 h-3.5" />
                <span>{isEnglish ? 'Gujarati Christian Worship & Hymns' : 'ગુજરાતી ખ્રિસ્તી સંગીત અને સ્તોત્રો'}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-forest-deep dark:text-ivory">
                ગુજરાતી ખ્રિસ્તી ગીતોનો સંગ્રહ (Song Sangrah)
              </h2>
              <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-300 leading-relaxed">
                {isEnglish
                  ? 'Browse authentic Gujarati Christian worship songs, praise hymns, prayer songs, Christmas carols, and Easter resurrection songs with complete lyrics and audio.'
                  : 'આરાધના, સ્તુતિ, પ્રાર્થના, પરંપરાગત સ્તોત્રો, નાતાલ અને ઈસ્ટરનાં શુદ્ધ ગુજરાતી ખ્રિસ્તી ગીતો સ્પષ્ટ લખાણ અને ઓડિયો સાથે માણો.'}
              </p>
            </div>
            <div className="md:col-span-4 flex flex-col gap-2.5">
              <Link
                to="/songs"
                className="w-full py-3.5 rounded-2xl bg-forest hover:bg-forest-light text-ivory text-center font-bold text-sm transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <Music className="w-4 h-4 text-gold" />
                <span>{isEnglish ? 'Open Song Sangrah' : 'ગીત સંગ્રહ ખોલો'}</span>
              </Link>
              <Link
                to="/songs/admin"
                className="w-full py-3 rounded-2xl bg-stone-100 dark:bg-darkBg text-forest-deep dark:text-gray-200 text-center font-bold text-xs hover:bg-stone-200 transition-all border border-stone-200/80 dark:border-darkBg-border"
              >
                {isEnglish ? 'Song Admin Panel' : 'સંચાલક પેનલ (Admin)'}
              </Link>
            </div>
          </div>
        </section>

        {/* F. Daily Spiritual Growth Highlights */}
        <section className="rounded-3xl bg-gradient-to-br from-[#102A43] via-[#1A334E] to-[#102A43] text-ivory p-8 sm:p-12 relative overflow-hidden border border-gold/30 shadow-soft-lg">
          <div className="relative z-10 max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-gold text-xs font-bold border border-gold/30">
              <Calendar className="w-3.5 h-3.5" />
              <span>{isEnglish ? 'Spiritual Discipline' : 'આત્મિક પરિપક્વતા માટે'}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight text-white">
              {isEnglish
                ? 'Daily Bible Reading Plans & In-Depth Study'
                : 'દૈનિક વાંચન યોજનાઓ અને શાસ્ત્ર અધ્યયન'}
            </h2>
            <p className="text-xs sm:text-sm text-ivory/85 leading-relaxed">
              {isEnglish
                ? 'Build a consistent reading habit with curated schedules, from 7-day foundational plans to 21-day spiritual growth paths.'
                : '૭ દિવસીય પરિચયથી માંડીને ૨૧ દિવસની આત્મિક વૃદ્ધિ સુધીના વ્યવસ્થિત વાંચન કાર્યક્રમો સાથે તમારી આધ્યાત્મિક યાત્રાને નિયમિત બનાવો.'}
            </p>
            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link
                to="/plans"
                className="px-6 py-3 rounded-xl bg-gold hover:bg-gold-light text-forest-deep font-extrabold text-sm transition-all shadow-md active:scale-95"
              >
                {isEnglish ? 'Start Reading Plans' : 'વાંચન યોજનાઓ શરૂ કરો'}
              </Link>
              <Link
                to="/study"
                className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-sm transition-all border border-gold/40 shadow-soft active:scale-95"
              >
                {isEnglish ? 'Bible Study Topics' : 'બાઇબલ અભ્યાસ વિષયો'}
              </Link>
            </div>
          </div>
        </section>

        {/* G. Community Invitation */}
        <section className="rounded-3xl bg-white dark:bg-darkBg-card border border-slate-200/90 dark:border-darkBg-border p-8 sm:p-12 shadow-soft">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/10 dark:bg-darkBg text-forest dark:text-gold text-xs font-bold border border-forest/10">
                <Users className="w-3.5 h-3.5" />
                <span>{isEnglish ? 'Christian Fellowship' : 'ખ્રિસ્તી સંગત અને પ્રાર્થના'}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-forest-deep dark:text-ivory">
                {isEnglish
                  ? 'Encourage One Another and Unite in Prayer'
                  : 'એકબીજાને ઉત્તેજન આપો અને પ્રાર્થનામાં જોડાઓ'}
              </h2>
              <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-300 leading-relaxed">
                {isEnglish
                  ? 'Read inspiring testimonies of faith, pray for the needs of brothers and sisters, and share encouraging scripture.'
                  : 'વિશ્વાસની સાક્ષીઓ વાંચો, અન્ય ભાઈ-બહેનોની જરૂરિયાત માટે પ્રાર્થના કરો અને શાસ્ત્ર મંથન જૂથોમાં ભાગ લો.'}
              </p>
              <div className="text-xs text-vachanText-muted dark:text-gray-400 bg-slate-50 dark:bg-darkBg p-3 rounded-xl border border-slate-200/70 dark:border-darkBg-border">
                🛡️ {isEnglish ? 'Privacy Notice: All prayer requests are handled with confidentiality.' : 'ગોપનીયતા નોટિસ: પ્રાર્થના વિનંતીઓ હંમેશાં સ્પષ્ટ સંમતિ સાથે રજૂ થાય છે અને અંગત માહિતી સુરક્ષિત રહે છે.'}
              </div>
            </div>
            <div className="md:col-span-4 flex flex-col gap-3">
              <Link
                to="/community"
                className="w-full py-3.5 rounded-xl bg-forest dark:bg-forest-light text-ivory text-center font-bold text-sm hover:bg-forest-light transition-all shadow-soft"
              >
                {isEnglish ? 'Join Community' : 'સંગતમાં જોડાઓ'}
              </Link>
              <Link
                to="/prayer"
                className="w-full py-3.5 rounded-xl bg-slate-100 dark:bg-darkBg text-forest-deep dark:text-gray-200 text-center font-bold text-sm hover:bg-slate-200 transition-all border border-slate-200 dark:border-darkBg-border"
              >
                {isEnglish ? 'Visit Prayer Room' : 'પ્રાર્થના કક્ષ જુઓ'}
              </Link>
            </div>
          </div>
        </section>

        {/* H. Final Call to Action */}
        <section className="text-center py-12 sm:py-16 px-6 rounded-3xl bg-ivory dark:bg-darkBg-surface border border-slate-200/90 dark:border-darkBg-border space-y-5 shadow-card">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-forest-deep dark:text-ivory">
            {isEnglish ? 'Spend Time in the Word of God Today' : 'આજે ઈશ્વરના વચન સાથે સમય વિતાવો.'}
          </h2>
          <p className="text-xs sm:text-base text-vachanText-body dark:text-gray-400 max-w-xl mx-auto leading-relaxed">
            {isEnglish
              ? 'God’s Word is a lamp unto our feet and a light unto our path. Begin reading Scripture now and grow in faith.'
              : 'પ્રભુનું વચન આપણા માર્ગ માટે દીવો છે. અત્યારે જ વાંચન શરૂ કરો અને આશીર્વાદ પામો.'}
          </p>
          <div className="pt-2">
            <Link
              to="/read"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-forest dark:bg-forest-light text-ivory font-extrabold text-sm sm:text-base hover:bg-forest-light transition-all shadow-soft active:scale-95"
            >
              <span>{isEnglish ? 'Start Reading Now' : 'વાંચવાનું શરૂ કરો'}</span>
              <ArrowRight className="w-5 h-5 text-gold" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};
