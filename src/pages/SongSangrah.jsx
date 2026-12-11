import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Music,
  Search,
  Heart,
  Share2,
  ArrowRight,
  Volume2,
  X,
  FileAudio,
  ChevronDown,
} from 'lucide-react';
import { useSongs } from '../context/SongContext';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';
import { SongArtwork } from '../components/songs/SongArtwork';
import { EmptyState } from '../components/common/EmptyState';
import { SkeletonLoader } from '../components/common/SkeletonLoader';
import { shareContent } from '../utils/shareUtils';

const PAGE_SIZE = 36;

export const SongSangrah = () => {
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
  const { isEnglish, t, formatNumber } = useLanguage();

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
    e.preventDefault();
    e.stopPropagation();
    const shareUrl = `${window.location.origin}/songs/${song.id}`;
    const displayTitle = isEnglish && song.englishTitle ? song.englishTitle : song.title;
    const shareText = `✝️ #${song.songNumber} ${displayTitle}\n\n${song.lyrics}\n\n— ${t('songs.shareFooter')}\n${shareUrl}`;

    const result = await shareContent({
      title: `${displayTitle} — ${t('songs.songNumber', { num: song.songNumber })}`,
      text: shareText,
      url: shareUrl,
    });

    if (result === 'copied') {
      addToast(t('toasts.songCopied'), 'success');
    } else if (result === 'failed') {
      addToast(t('toasts.shareFailed'), 'error');
    }
  };

  return (
    <div className="font-gujarati animate-fade-in pb-28">
      {/* Christian Editorial Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-forest-deep via-forest to-forest-light text-ivory py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-gold/25">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-gold/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-gold/30 text-gold text-xs font-bold">
              <Music className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t('songs.badge')}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              {t('songs.title')}
            </h1>

            <p className="text-xs sm:text-base text-ivory/80 leading-relaxed">
              {t('songs.subtitle')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSelectedCategory(selectedCategory === 'favorites' ? 'all' : 'favorites')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all border ${
                selectedCategory === 'favorites'
                  ? 'bg-gold text-forest-deep border-gold shadow-glow-gold'
                  : 'bg-white/10 text-white border-gold/35 hover:bg-white/15'
              }`}
            >
              <Heart className={`w-4 h-4 ${selectedCategory === 'favorites' ? 'fill-forest-deep' : 'text-gold'}`} aria-hidden="true" />
              <span>{t('songs.favoritesTab', { count: formatNumber(favoriteIds.length) })}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Search & Category Filter Card */}
        <div className="bg-white dark:bg-darkBg-card rounded-3xl border border-stone-200/80 dark:border-darkBg-border p-4 sm:p-6 shadow-xs space-y-4">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-vachanText-secondary absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label={t('songs.searchLabel')}
              placeholder={t('songs.searchPlaceholder')}
              className="w-full pl-11 pr-12 py-3 rounded-2xl border border-stone-200/80 dark:border-darkBg-border bg-stone-50 dark:bg-darkBg text-forest-deep dark:text-white placeholder:text-vachanText-muted text-base sm:text-sm focus:ring-2 focus:ring-gold/60 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-xl text-vachanText-muted hover:text-forest-deep dark:hover:text-white"
                title={t('common.clearSearch')}
                aria-label={t('common.clearSearch')}
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Category Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1" role="group" aria-label={t('songs.categoriesLabel')}>
            <button
              type="button"
              aria-pressed={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`whitespace-nowrap px-3.5 py-2 min-h-[38px] rounded-xl text-xs font-bold transition-all ${
                selectedCategory === 'all'
                  ? 'bg-forest text-ivory dark:bg-forest-light shadow-xs'
                  : 'bg-stone-100 dark:bg-darkBg text-vachanText-body dark:text-darkBg-muted hover:bg-stone-200/70 dark:hover:bg-darkBg-hover'
              }`}
            >
              {t('songs.allSongsTab', { count: formatNumber(songs.length) })}
            </button>

            <button
              type="button"
              aria-pressed={selectedCategory === 'mp3'}
              onClick={() => setSelectedCategory('mp3')}
              className={`whitespace-nowrap px-3.5 py-2 min-h-[38px] rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                selectedCategory === 'mp3'
                  ? 'bg-forest text-ivory dark:bg-forest-light shadow-xs'
                  : 'bg-stone-100 dark:bg-darkBg text-vachanText-body dark:text-darkBg-muted hover:bg-stone-200/70 dark:hover:bg-darkBg-hover'
              }`}
            >
              <FileAudio className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
              <span>{t('songs.mp3Filter', { count: formatNumber(mp3Count) })}</span>
            </button>

            <button
              type="button"
              aria-pressed={selectedCategory === 'favorites'}
              onClick={() => setSelectedCategory('favorites')}
              className={`whitespace-nowrap px-3.5 py-2 min-h-[38px] rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                selectedCategory === 'favorites'
                  ? 'bg-gold text-forest-deep shadow-xs'
                  : 'bg-stone-100 dark:bg-darkBg text-vachanText-body dark:text-darkBg-muted hover:bg-stone-200/70 dark:hover:bg-darkBg-hover'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${selectedCategory === 'favorites' ? 'fill-forest-deep' : 'text-rose-500'}`} aria-hidden="true" />
              <span>{t('songs.favoritesTab', { count: formatNumber(favoriteIds.length) })}</span>
            </button>

            {categories.map((cat) => {
              const count = songs.filter((s) => s.category === cat.id).length;
              const catLabel = isEnglish ? (cat.englishName || cat.name) : cat.name;
              return (
                <button
                  type="button"
                  key={cat.id}
                  aria-pressed={selectedCategory === cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`whitespace-nowrap px-3.5 py-2 min-h-[38px] rounded-xl text-xs font-bold transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-forest text-ivory dark:bg-forest-light shadow-xs'
                      : 'bg-stone-100 dark:bg-darkBg text-vachanText-body dark:text-darkBg-muted hover:bg-stone-200/70 dark:hover:bg-darkBg-hover'
                  }`}
                >
                  {catLabel} ({formatNumber(count)})
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Info Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-vachanText-secondary dark:text-darkBg-muted px-1">
          <span>
            {t('songs.resultsSummary', {
              total: formatNumber(filteredSongs.length),
              visible: formatNumber(visibleSongs.length),
            })}
          </span>
          {(selectedCategory !== 'all' || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="text-gold-dark dark:text-gold font-bold hover:underline py-1.5 px-2"
            >
              {t('songs.clearFilters')}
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
                ? t('songs.emptyFavTitle')
                : t('songs.emptySearchTitle')
            }
            description={
              selectedCategory === 'favorites'
                ? t('songs.emptyFavDesc')
                : t('songs.emptySearchDesc')
            }
            actionText={t('songs.showAllSongs')}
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
                const catLabel = isEnglish ? (cat?.englishName || cat?.name) : cat?.name;
                const fav = isFavorite(song.id);
                const hasUploadedTrack = Boolean(song.audioMediaId || song.audioUrl);
                const cardTitle = isEnglish && song.englishTitle ? song.englishTitle : song.title;

                return (
                  <article
                    key={song.id}
                    className="rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border hover:border-gold/70 hover:dark:bg-darkBg-hover hover:shadow-soft-lg transition-all group overflow-hidden flex flex-col shadow-xs"
                  >
                    {/* Artwork Header */}
                    <div className="relative h-44 sm:h-48 bg-white dark:bg-darkBg-surface border-b border-stone-200/80 dark:border-darkBg-border">
                      <Link to={`/songs/${song.id}`} className="block w-full h-full" aria-label={cardTitle}>
                        <SongArtwork
                          song={song}
                          fit="contain"
                          showOverlay={false}
                          className="w-full h-full"
                        />
                      </Link>

                      {/* Top Right Quick Actions */}
                      <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 z-10">
                        <button
                          type="button"
                          onClick={() => toggleFavorite(song.id)}
                          aria-pressed={fav}
                          className={`w-10 h-10 rounded-xl backdrop-blur-md flex items-center justify-center transition-all border shadow-xs ${
                            fav
                              ? 'bg-rose-500 text-white border-rose-500'
                              : 'bg-forest/85 text-ivory border-forest/20 hover:bg-forest'
                          }`}
                          title={fav ? t('songs.toggleFavoriteRemove') : t('songs.toggleFavoriteAdd')}
                          aria-label={`${cardTitle} — ${fav ? t('songs.toggleFavoriteRemove') : t('songs.toggleFavoriteAdd')}`}
                        >
                          <Heart className={`w-4 h-4 ${fav ? 'fill-current' : ''}`} aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={(e) => handleShareSong(e, song)}
                          className="w-10 h-10 rounded-xl bg-forest/85 hover:bg-forest backdrop-blur-md text-ivory border border-forest/20 shadow-xs flex items-center justify-center transition-all"
                          title={t('songs.shareSong')}
                          aria-label={`${cardTitle} — ${t('songs.shareSong')}`}
                        >
                          <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      {/* Category Pill Bottom Left */}
                      {catLabel && (
                        <span className="absolute bottom-2.5 left-3 px-2.5 py-0.5 rounded-lg bg-forest/90 backdrop-blur-sm text-ivory text-[11px] font-bold border border-forest-light/40 shadow-xs pointer-events-none">
                          {catLabel}
                        </span>
                      )}

                      {/* Audio Badge Bottom Right (only shown when MP3 is available) */}
                      {hasUploadedTrack && (
                        <span className="absolute bottom-2.5 right-3 px-2 py-0.5 rounded-lg text-[10px] font-bold flex items-center gap-1 shadow-xs bg-gold text-forest-deep pointer-events-none">
                          <Volume2 className="w-3 h-3" aria-hidden="true" />
                          {t('songs.audioMp3')}
                        </span>
                      )}
                    </div>

                    {/* Card Body */}
                    <Link to={`/songs/${song.id}`} className="p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div className="space-y-1">
                        <h2 className="text-lg font-bold text-forest-deep dark:text-ivory group-hover:text-gold-dark dark:group-hover:text-gold transition-colors leading-snug line-clamp-2">
                          {cardTitle}
                        </h2>
                        <p className="text-xs text-vachanText-body dark:text-darkBg-muted line-clamp-3 leading-relaxed pt-1">
                          {song.lyrics}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-stone-100 dark:border-darkBg-border flex items-center justify-between text-xs">
                        <span className="text-vachanText-secondary dark:text-darkBg-muted font-sans truncate max-w-[55%]">
                          {t('songs.songNumber', { num: formatNumber(song.songNumber) })}
                        </span>
                        <span className="font-bold text-forest dark:text-gold flex items-center gap-1 group-hover:underline">
                          {t('songs.readAndListen')}
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>

            {/* Load More Button */}
            {visibleLimit < filteredSongs.length && (
              <div className="text-center pt-4">
                <button
                  type="button"
                  onClick={() => setVisibleLimit((prev) => prev + PAGE_SIZE)}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border hover:border-gold text-forest-deep dark:text-gold font-bold text-sm shadow-xs transition-all"
                >
                  <span>
                    {t('songs.loadMore', { count: formatNumber(filteredSongs.length - visibleLimit) })}
                  </span>
                  <ChevronDown className="w-4 h-4 text-gold" aria-hidden="true" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
