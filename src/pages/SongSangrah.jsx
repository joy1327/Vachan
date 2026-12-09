import React, { useState, useMemo, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Music,
  Search,
  Heart,
  Share2,
  ArrowRight,
  Volume2,
  X,
  Settings,
  FileAudio,
  ChevronDown,
} from 'lucide-react';
import { useSongs } from '../context/SongContext';
import { useToast } from '../context/ToastContext';
import { SongArtwork } from '../components/songs/SongArtwork';
import { EmptyState } from '../components/common/EmptyState';
import { SkeletonLoader } from '../components/common/SkeletonLoader';

const PAGE_SIZE = 36;

export const SongSangrah = () => {
  const navigate = useNavigate();
  const {
    songs,
    isLoadingSongs,
    categories,
    favoriteIds,
    isFavorite,
    toggleFavorite,
    getCategoryById,
  } = useSongs();
  const { addToast } = useToast();

  const [selectedCategory, setSelectedCategory] = useState('all'); // 'all' | 'favorites' | 'mp3' | categoryId
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleLimit(PAGE_SIZE);
  }, [selectedCategory, searchQuery]);

  // Filter & sort songs
  const filteredSongs = useMemo(() => {
    let list = [...songs];

    if (selectedCategory === 'favorites') {
      list = list.filter((s) => favoriteIds.includes(s.id));
    } else if (selectedCategory === 'mp3') {
      list = list.filter((s) => Boolean(s.audioMediaId || s.audioUrl));
    } else if (selectedCategory !== 'all') {
      list = list.filter((s) => s.category === selectedCategory);
    }

    const q = searchQuery.toLowerCase().trim();
    if (q) {
      const numericQ = /^\d+$/.test(q) ? Number(q) : null;
      list = list.filter(
        (s) =>
          (numericQ !== null && Number(s.songNumber) === numericQ) ||
          String(s.songNumber || '').includes(q) ||
          s.title?.toLowerCase().includes(q) ||
          s.englishTitle?.toLowerCase().includes(q) ||
          s.lyrics?.toLowerCase().includes(q) ||
          s.authorOrSource?.toLowerCase().includes(q)
      );

      // Put exact song number match at the top when searching a number
      if (numericQ !== null) {
        return list.sort((a, b) => {
          const aExact = Number(a.songNumber) === numericQ ? 0 : 1;
          const bExact = Number(b.songNumber) === numericQ ? 0 : 1;
          if (aExact !== bExact) return aExact - bExact;
          return (Number(a.songNumber) || 999) - (Number(b.songNumber) || 999);
        });
      }
    }

    return list.sort((a, b) => (Number(a.songNumber) || 999) - (Number(b.songNumber) || 999));
  }, [songs, selectedCategory, searchQuery, favoriteIds]);

  const visibleSongs = useMemo(
    () => filteredSongs.slice(0, visibleLimit),
    [filteredSongs, visibleLimit]
  );

  const mp3Count = useMemo(
    () => songs.filter((s) => Boolean(s.audioMediaId || s.audioUrl)).length,
    [songs]
  );

  const handleShareSong = async (e, song) => {
    e.stopPropagation();
    const shareUrl = `${window.location.origin}/songs/${song.id}`;
    const shareText = `✝️ #${song.songNumber} ${song.title}\n\n${song.lyrics}\n\n— ગુજરાતી ખ્રિસ્તી ભજન સંગ્રહ (વચન)\n${shareUrl}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${song.title} — ભજન સંગ્રહ #${song.songNumber}`,
          text: shareText,
          url: shareUrl,
        });
      } catch {
        // cancelled
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareText);
        addToast('ગીતનું લખાણ શેર કરવા માટે કોપી થયું!', 'success');
      } catch {
        addToast('કોપી કરવામાં અસમર્થ', 'error');
      }
    }
  };

  return (
    <div className="font-gujarati animate-fade-in pb-28">
      {/* Christian Editorial Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0F2236] via-[#102A43] to-[#173652] text-ivory py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-forest-light/40">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-gold/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-gold/30 text-gold text-xs font-bold">
              <Music className="w-3.5 h-3.5" />
              <span>ભજન સંગ્રહ • ગુજરાતી ખ્રિસ્તી ગીતો</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              ગુજરાતી ખ્રિસ્તી ગીતોનો સંગ્રહ
            </h1>

            <p className="text-xs sm:text-base text-ivory/80 leading-relaxed">
              ભજન સંગ્રહના પરંપરાગત ખ્રિસ્તી સ્તોત્રો, આરાધના, સ્તુતિ, પ્રાર્થના, નાતાલ અને ઈસ્ટર ગીતો — ગીત નંબર અથવા શબ્દો વડે શોધો, વાંચો અને સાંભળો.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => setSelectedCategory(selectedCategory === 'favorites' ? 'all' : 'favorites')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all border ${
                selectedCategory === 'favorites'
                  ? 'bg-gold text-forest-deep border-gold shadow-glow-gold'
                  : 'bg-white/10 text-white border-gold/35 hover:bg-white/15'
              }`}
            >
              <Heart className={`w-4 h-4 ${selectedCategory === 'favorites' ? 'fill-forest-deep' : 'text-gold'}`} />
              <span>મનપસંદ ({favoriteIds.length})</span>
            </button>

            <Link
              to="/songs/admin"
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-ivory text-xs sm:text-sm font-bold border border-white/20 flex items-center gap-2 transition-all"
            >
              <Settings className="w-4 h-4 text-gold" />
              <span>સંચાલક પેનલ (Admin)</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Search & Category Filter Card */}
        <div className="bg-white dark:bg-darkBg-card rounded-3xl border border-stone-200/80 dark:border-darkBg-border p-4 sm:p-6 shadow-xs space-y-4">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-vachanText-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ભજન નંબર (દા.ત. 1, 6, 263), ગીતનું નામ અથવા શબ્દો લખીને શોધો..."
              className="w-full pl-11 pr-10 py-3 rounded-2xl border border-stone-200/80 dark:border-darkBg-border bg-stone-50 dark:bg-darkBg text-forest-deep dark:text-white placeholder:text-vachanText-muted text-sm focus:outline-none focus:ring-2 focus:ring-gold/60 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-vachanText-muted hover:text-forest-deep dark:hover:text-white"
                aria-label="Clear Search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === 'all'
                  ? 'bg-forest text-ivory dark:bg-forest-light shadow-xs'
                  : 'bg-stone-100 dark:bg-darkBg text-vachanText-body dark:text-gray-300 hover:bg-stone-200/70'
              }`}
            >
              બધાં ગીતો ({songs.length})
            </button>

            <button
              onClick={() => setSelectedCategory('mp3')}
              className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                selectedCategory === 'mp3'
                  ? 'bg-forest text-ivory dark:bg-forest-light shadow-xs'
                  : 'bg-stone-100 dark:bg-darkBg text-vachanText-body dark:text-gray-300 hover:bg-stone-200/70'
              }`}
            >
              <FileAudio className="w-3.5 h-3.5 text-gold" />
              <span>ઓડિયો MP3 ({mp3Count})</span>
            </button>

            <button
              onClick={() => setSelectedCategory('favorites')}
              className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                selectedCategory === 'favorites'
                  ? 'bg-gold text-forest-deep shadow-xs'
                  : 'bg-stone-100 dark:bg-darkBg text-vachanText-body dark:text-gray-300 hover:bg-stone-200/70'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${selectedCategory === 'favorites' ? 'fill-forest-deep' : 'text-rose-500'}`} />
              <span>મનપસંદ ({favoriteIds.length})</span>
            </button>

            {categories.map((cat) => {
              const count = songs.filter((s) => s.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-forest text-ivory dark:bg-forest-light shadow-xs'
                      : 'bg-stone-100 dark:bg-darkBg text-vachanText-body dark:text-gray-300 hover:bg-stone-200/70'
                  }`}
                >
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Info Bar */}
        <div className="flex items-center justify-between text-xs text-vachanText-secondary dark:text-gray-400 px-1">
          <span>
            કુલ <strong className="text-forest-deep dark:text-gold font-sans">{filteredSongs.length}</strong> ભજન સંગ્રહ ગીતો મળી આવ્યા (દર્શિત: {visibleSongs.length})
          </span>
          {(selectedCategory !== 'all' || searchQuery) && (
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="text-gold-dark dark:text-gold font-bold hover:underline"
            >
              ફિલ્ટર સાફ કરો
            </button>
          )}
        </div>

        {/* Loading State or Songs Grid */}
        {isLoadingSongs ? (
          <SkeletonLoader count={6} />
        ) : filteredSongs.length === 0 ? (
          <EmptyState
            icon={Music}
            title={
              selectedCategory === 'favorites'
                ? 'મનપસંદ યાદીમાં કોઈ ગીત નથી'
                : 'કોઈ મેળ ખાતું ગીત મળ્યું નથી'
            }
            description={
              selectedCategory === 'favorites'
                ? 'કોઈપણ ગીત પર હાર્ટ (❤️) આઇકન દબાવીને તેને તમારા મનપસંદ સંગ્રહમાં ઉમેરી શકો છો.'
                : 'કૃપા કરીને અન્ય ગીત નંબર અથવા શબ્દ વડે શોધો અથવા બધી શ્રેણીઓ પસંદ કરો.'
            }
            actionText="બધાં ગીતો જુઓ"
            onAction={() => {
              setSelectedCategory('all');
              setSearchQuery('');
            }}
          />
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {visibleSongs.map((song) => {
                const cat = getCategoryById(song.category);
                const fav = isFavorite(song.id);
                const hasUploadedTrack = Boolean(song.audioMediaId || song.audioUrl);

                return (
                  <div
                    key={song.id}
                    onClick={() => navigate(`/songs/${song.id}`)}
                    className="rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border hover:border-gold/70 hover:shadow-soft-lg transition-all cursor-pointer group overflow-hidden flex flex-col shadow-xs"
                  >
                    {/* Artwork Header */}
                    <div className="relative h-32">
                      <SongArtwork song={song} className="w-full h-full" />

                      {/* Top Right Quick Actions */}
                      <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 z-10">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(song.id);
                          }}
                          className={`w-8 h-8 rounded-xl backdrop-blur-md flex items-center justify-center transition-all border ${
                            fav
                              ? 'bg-rose-500/90 text-white border-rose-400 shadow-sm'
                              : 'bg-black/45 text-white/90 border-white/20 hover:bg-black/65'
                          }`}
                          title={fav ? 'મનપસંદમાંથી દૂર કરો' : 'મનપસંદમાં ઉમેરો'}
                          aria-label="Toggle Favorite"
                        >
                          <Heart className={`w-4 h-4 ${fav ? 'fill-current' : ''}`} />
                        </button>

                        <button
                          onClick={(e) => handleShareSong(e, song)}
                          className="w-8 h-8 rounded-xl bg-black/45 hover:bg-black/65 backdrop-blur-md text-white/90 border border-white/20 flex items-center justify-center transition-all"
                          title="ગીત શેર કરો"
                          aria-label="Share Song"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Category Pill Bottom Left */}
                      <span className="absolute bottom-2.5 left-3 px-2.5 py-0.5 rounded-lg bg-black/55 backdrop-blur-sm text-ivory text-[11px] font-bold border border-white/15">
                        {cat?.name}
                      </span>

                      {/* Audio Badge Bottom Right */}
                      <span
                        className={`absolute bottom-2.5 right-3 px-2 py-0.5 rounded-lg text-[10px] font-bold flex items-center gap-1 shadow-xs ${
                          hasUploadedTrack
                            ? 'bg-gold text-forest-deep'
                            : 'bg-white/20 backdrop-blur-sm text-ivory border border-white/20'
                        }`}
                      >
                        <Volume2 className="w-3 h-3" />
                        {hasUploadedTrack ? 'ઓડિયો MP3' : 'પઠન'}
                      </span>
                    </div>

                    {/* Card Body */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div className="space-y-1">
                        <h2 className="text-lg font-bold text-forest-deep dark:text-ivory group-hover:text-gold transition-colors leading-snug line-clamp-2">
                          {song.title}
                        </h2>
                        {song.englishTitle && (
                          <p className="text-xs font-sans text-vachanText-muted dark:text-gray-400 truncate">
                            {song.englishTitle}
                          </p>
                        )}
                        <p className="text-xs text-vachanText-body dark:text-gray-300 line-clamp-3 leading-relaxed pt-1">
                          {song.lyrics}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-stone-100 dark:border-darkBg-border flex items-center justify-between text-xs">
                        <span className="text-vachanText-muted dark:text-gray-400 font-sans truncate max-w-[55%]">
                          ભજન #{song.songNumber}
                        </span>
                        <span className="font-bold text-forest dark:text-gold flex items-center gap-1 group-hover:underline">
                          વાંચો અને સાંભળો
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Load More Button */}
            {visibleLimit < filteredSongs.length && (
              <div className="text-center pt-4">
                <button
                  onClick={() => setVisibleLimit((prev) => prev + PAGE_SIZE)}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border hover:border-gold text-forest-deep dark:text-gold font-bold text-sm shadow-xs transition-all"
                >
                  <span>
                    વધુ ગીતો બતાવો ({filteredSongs.length - visibleLimit} બાકી)
                  </span>
                  <ChevronDown className="w-4 h-4 text-gold" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
