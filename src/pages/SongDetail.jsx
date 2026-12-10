import React, { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Heart,
  Share2,
  Copy,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Music,
  Maximize2,
  Minimize2,
  ZoomIn,
  X,
  FileImage,
} from 'lucide-react';
import { useSongs } from '../context/SongContext';
import { useToast } from '../context/ToastContext';
import { SongArtwork } from '../components/songs/SongArtwork';
import { SongAudioPlayer } from '../components/songs/SongAudioPlayer';

import { SkeletonLoader } from '../components/common/SkeletonLoader';
import { copyToClipboard, shareContent } from '../utils/shareUtils';

export const SongDetail = () => {
  const { songId } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const {
    songs,
    isLoadingSongs,
    getCategoryById,
    getThumbnailSrc,
    isFavorite,
    toggleFavorite,
    songFontSize,
    setSongFontSize,
  } = useSongs();

  const [worshipFocusMode, setWorshipFocusMode] = useState(false);
  const [sheetZoomSrc, setSheetZoomSrc] = useState(null);

  useEffect(() => {
    setSheetZoomSrc(null);
  }, [songId]);

  useEffect(() => {
    if (!sheetZoomSrc) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSheetZoomSrc(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sheetZoomSrc]);

  const sortedSongs = useMemo(
    () => [...songs].sort((a, b) => (Number(a.songNumber) || 999) - (Number(b.songNumber) || 999)),
    [songs]
  );

  const currentIdx = sortedSongs.findIndex((s) => s.id === songId);
  const song = currentIdx >= 0 ? sortedSongs[currentIdx] : null;

  const stanzas = useMemo(() => {
    if (!song?.lyrics) return [];
    return song.lyrics
      .split(/\n\s*\n/)
      .map((s) => s.trim())
      .filter(Boolean);
  }, [song?.lyrics]);

  if (isLoadingSongs) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-gujarati">
        <SkeletonLoader count={6} />
      </div>
    );
  }

  if (!song) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center font-gujarati space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-forest/10 dark:bg-darkBg text-forest dark:text-gold flex items-center justify-center mx-auto">
          <Music className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold text-forest-deep dark:text-ivory">
          આ ગીત મળ્યું નથી
        </h1>
        <p className="text-sm text-vachanText-secondary dark:text-gray-400">
          આ ગીત કદાચ દૂર કરવામાં આવ્યું છે અથવા તેનું સરનામું બદલાઈ ગયું છે.
        </p>
        <Link
          to="/songs"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-forest text-ivory text-xs font-bold hover:bg-forest-light transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>ભજન સંગ્રહ પર પાછા જાઓ</span>
        </Link>
      </div>
    );
  }

  const category = getCategoryById(song.category);
  const thumbnailSrc = getThumbnailSrc(song);
  const fav = isFavorite(song.id);
  const prevSong = currentIdx > 0 ? sortedSongs[currentIdx - 1] : null;
  const nextSong = currentIdx < sortedSongs.length - 1 ? sortedSongs[currentIdx + 1] : null;

  const shareText = `✝️ #${song.songNumber} ${song.title}${song.englishTitle ? ` (${song.englishTitle})` : ''}\n\n${song.lyrics}\n\n— વચન • ભજન સંગ્રહ (Bhajan Sangrah)\n${window.location.href}`;

  const handleCopyLyrics = async () => {
    const copied = await copyToClipboard(shareText);
    if (copied) {
      addToast('સંપૂર્ણ ગુજરાતી ગીત ક્લિપબોર્ડ પર કોપી થયું!', 'success');
    } else {
      addToast('કોપી કરવામાં અસમર્થ', 'error');
    }
  };

  const handleShare = async () => {
    const result = await shareContent({
      title: `${song.title} — ભજન સંગ્રહ #${song.songNumber}`,
      text: shareText,
      url: window.location.href,
    });
    if (result === 'copied') {
      addToast('સંપૂર્ણ ગુજરાતી ગીત શેર કરવા માટે કોપી થયું!', 'success');
    } else if (result === 'failed') {
      addToast('શેર અથવા કોપી કરવામાં અસમર્થ', 'error');
    }
  };

  const fontSizeClasses = {
    sm: 'text-base leading-[1.95]',
    base: 'text-lg sm:text-xl leading-[2.05]',
    lg: 'text-xl sm:text-2xl leading-[2.15]',
    xl: 'text-2xl sm:text-3xl leading-[2.25]',
  };

  const fontSizes = [
    { id: 'sm', label: 'A-' },
    { id: 'base', label: 'A' },
    { id: 'lg', label: 'A+' },
    { id: 'xl', label: 'A++' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 font-gujarati animate-fade-in pb-32 space-y-6">
      {/* Top Breadcrumb Bar */}
      {!worshipFocusMode && (
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs border-b border-stone-200/70 dark:border-darkBg-border pb-3">
          <div className="flex items-center gap-2 text-vachanText-secondary dark:text-gray-400">
            <Link
              to="/songs"
              className="inline-flex items-center gap-1.5 font-bold text-forest-deep dark:text-gold hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>ભજન સંગ્રહ</span>
            </Link>
            <span>›</span>
            <span className="font-semibold">{category?.name}</span>
            {song.songNumber && (
              <>
                <span>›</span>
                <span className="font-sans font-bold text-gold-dark dark:text-gold">
                  #{song.songNumber}
                </span>
              </>
            )}
          </div>
        </div>
      )}

      {/* Song Header Card */}
      <div className="rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-soft overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-12">
          {/* Artwork Thumbnail */}
          <div
            onClick={() => thumbnailSrc && setSheetZoomOpen(true)}
            className={`sm:col-span-4 h-52 sm:h-auto min-h-[200px] relative bg-white border-b sm:border-b-0 sm:border-r border-stone-200/80 dark:border-darkBg-border ${
              thumbnailSrc ? 'cursor-zoom-in group' : ''
            }`}
          >
            <SongArtwork
              song={song}
              size="lg"
              fit="contain"
              showOverlay={false}
              className="w-full h-full"
            />
            {thumbnailSrc && (
              <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-xl bg-forest/90 text-ivory text-[11px] font-bold flex items-center gap-1 shadow-xs group-hover:bg-forest transition-colors">
                <ZoomIn className="w-3.5 h-3.5 text-gold" />
                <span>મોટું જુઓ</span>
              </span>
            )}
          </div>

          {/* Info & Action Controls */}
          <div className="sm:col-span-8 p-5 sm:p-7 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-forest/10 dark:bg-darkBg text-forest dark:text-gold text-xs font-bold border border-forest/10">
                  {category?.name}
                </span>
                {song.scriptureRef && (
                  <span className="px-3 py-1 rounded-full bg-gold/15 text-gold-dark dark:text-gold text-xs font-bold border border-gold/30 inline-flex items-center gap-1">
                    <BookOpen className="w-3 h-3" />
                    {song.scriptureRef}
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-deep dark:text-ivory leading-snug">
                {song.title}
              </h1>

              {song.englishTitle && (
                <p className="text-xs sm:text-sm font-sans font-medium text-vachanText-secondary dark:text-gray-400">
                  {song.englishTitle}
                </p>
              )}

              {song.authorOrSource && (
                <p className="text-xs text-vachanText-muted dark:text-gray-400 pt-1">
                  {song.authorOrSource}
                </p>
              )}
            </div>

            {/* Action Buttons: Favorite, Share, Copy */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-stone-100 dark:border-darkBg-border">
              <button
                type="button"
                onClick={() => toggleFavorite(song.id)}
                className={`flex-1 sm:flex-initial justify-center px-3.5 sm:px-4 py-2.5 sm:py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all border whitespace-nowrap ${
                  fav
                    ? 'bg-rose-500 text-white border-rose-500 shadow-sm'
                    : 'bg-stone-50 dark:bg-darkBg text-forest-deep dark:text-gray-200 border-stone-200/80 dark:border-darkBg-border hover:border-rose-400'
                }`}
              >
                <Heart className={`w-4 h-4 ${fav ? 'fill-current' : 'text-rose-500'}`} />
                <span>{fav ? 'મનપસંદ ❤️' : 'મનપસંદમાં ઉમેરો'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyLyrics}
                className="flex-1 sm:flex-initial justify-center px-3.5 sm:px-4 py-2.5 sm:py-2 rounded-xl bg-stone-50 dark:bg-darkBg hover:bg-stone-100 dark:hover:bg-darkBg-surface text-forest-deep dark:text-gray-200 text-xs font-bold border border-stone-200/80 dark:border-darkBg-border flex items-center gap-1.5 transition-all whitespace-nowrap"
              >
                <Copy className="w-3.5 h-3.5 text-gold" />
                <span>ગીત કોપી કરો</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="flex-1 sm:flex-initial justify-center px-3.5 sm:px-4 py-2.5 sm:py-2 rounded-xl bg-forest hover:bg-forest-light text-ivory text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all whitespace-nowrap"
              >
                <Share2 className="w-3.5 h-3.5 text-gold" />
                <span>શેર કરો</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Audio Player Component */}
      <SongAudioPlayer song={song} />

      {/* Lyrics Presentation Container */}
      <div className="bg-white dark:bg-darkBg-card rounded-3xl border border-stone-200/80 dark:border-darkBg-border p-5 sm:p-9 shadow-soft space-y-6">
        {/* Lyrics Toolbar: Font Size Stepper + Focus Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-100 dark:border-darkBg-border">
          <div className="flex items-center gap-2">
            <Music className="w-4 h-4 text-gold" />
            <h2 className="text-sm sm:text-base font-bold text-forest-deep dark:text-ivory">
              સંપૂર્ણ ગુજરાતી ગીત (Complete Gujarati Lyrics)
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center bg-stone-100 dark:bg-darkBg p-0.5 rounded-xl border border-stone-200/70 dark:border-darkBg-border">
              {fontSizes.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setSongFontSize(f.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold font-sans transition-all ${
                    songFontSize === f.id
                      ? 'bg-forest text-gold dark:bg-forest-light dark:text-ivory shadow-2xs'
                      : 'text-vachanText-body dark:text-gray-400 hover:text-forest'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <button
              onClick={() => setWorshipFocusMode(!worshipFocusMode)}
              className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all ${
                worshipFocusMode
                  ? 'bg-gold text-forest-deep border-gold shadow-xs'
                  : 'bg-stone-50 dark:bg-darkBg text-vachanText-body dark:text-gray-300 border-stone-200/70 dark:border-darkBg-border hover:text-forest'
              }`}
              title={worshipFocusMode ? 'સામાન્ય દૃશ્ય' : 'ધ્યાન કેન્દ્રિત વાંચન'}
              aria-label="Toggle Focus Mode"
            >
              {worshipFocusMode ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Rendered Stanzas */}
        <div className="space-y-6 max-w-2xl mx-auto py-2">
          {stanzas.map((stanza, idx) => {
            const isChorus = stanza.startsWith('પલ્લવી') || stanza.startsWith('ટેક') || /^Tek\s*:/i.test(stanza);

            return (
              <div
                key={idx}
                className={`p-4 sm:p-5 rounded-2xl transition-all whitespace-pre-line font-gujarati ${
                  fontSizeClasses[songFontSize] || fontSizeClasses.base
                } ${
                  isChorus
                    ? 'bg-ivory/90 dark:bg-darkBg/80 border border-stone-200/70 dark:border-darkBg-border border-l-4 border-l-gold text-forest-deep dark:text-ivory font-medium'
                    : 'text-vachanText-main dark:text-gray-100'
                }`}
              >
                {stanza}
              </div>
            );
          })}
        </div>
      </div>

      {/* Song Sheet Image Viewer */}
      {thumbnailSrc && !worshipFocusMode && (
        <div className="bg-white dark:bg-darkBg-card rounded-3xl border border-stone-200/80 dark:border-darkBg-border p-5 sm:p-8 shadow-soft space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-100 dark:border-darkBg-border">
            <div className="flex items-center gap-2">
              <FileImage className="w-4 h-4 text-gold" />
              <h2 className="text-sm sm:text-base font-bold text-forest-deep dark:text-ivory">
                ગીત પૃષ્ઠ છબી (Original Song Sheet)
              </h2>
            </div>
            <button
              onClick={() => setSheetZoomSrc(thumbnailSrc)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-50 dark:bg-darkBg hover:bg-stone-100 dark:hover:bg-darkBg-surface text-forest-deep dark:text-ivory text-xs font-bold border border-stone-200/80 dark:border-darkBg-border transition-colors"
            >
              <ZoomIn className="w-3.5 h-3.5 text-gold" />
              <span>પૂર્ણ સ્ક્રીનમાં જુઓ</span>
            </button>
          </div>

          <div className="space-y-4">
            <div
              onClick={() => setSheetZoomSrc(thumbnailSrc)}
              className="bg-white rounded-2xl border border-stone-200/90 p-3 sm:p-5 flex justify-center cursor-zoom-in hover:border-gold/70 transition-colors"
            >
              <img
                src={thumbnailSrc}
                alt={`${song.title} — Song Sheet`}
                className="max-w-full max-h-[680px] w-auto object-contain rounded-lg"
              />
            </div>

            {(() => {
              const extraSheets = [
                ...(song.secondaryThumbnailUrl ? [song.secondaryThumbnailUrl] : []),
                ...(Array.isArray(song.extraThumbnailUrls) ? song.extraThumbnailUrls : []),
              ];
              return extraSheets.map((extraUrl, idx) => (
                <div
                  key={extraUrl}
                  onClick={() => setSheetZoomSrc(extraUrl)}
                  className="bg-white rounded-2xl border border-stone-200/90 p-3 sm:p-5 flex flex-col items-center gap-2 cursor-zoom-in hover:border-gold/70 transition-colors"
                >
                  <span className="text-xs font-bold text-vachanText-secondary self-start">
                    પૃષ્ઠ {idx + 2} (Page {idx + 2})
                  </span>
                  <img
                    src={extraUrl}
                    alt={`${song.title} — Song Sheet Page ${idx + 2}`}
                    className="max-w-full max-h-[680px] w-auto object-contain rounded-lg"
                  />
                </div>
              ));
            })()}
          </div>
        </div>
      )}

      {/* Lightbox Zoom Modal via Portal */}
      {sheetZoomSrc &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
            onClick={() => setSheetZoomSrc(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${song.title} Song Sheet`}
          >
            <div
              className="relative w-full max-w-4xl max-h-[92dvh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-forest-deep text-ivory border-b border-forest-light/30">
                <div className="min-w-0">
                  <span className="text-xs font-sans font-bold text-gold mr-2">
                    #{song.songNumber}
                  </span>
                  <span className="font-gujarati font-bold text-sm sm:text-base truncate">
                    {song.title}
                  </span>
                </div>
                <button
                  onClick={() => setSheetZoomSrc(null)}
                  className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 text-ivory flex items-center justify-center transition-colors shrink-0"
                  aria-label="Close Zoom View"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 overflow-auto p-3 sm:p-6 bg-white flex items-start justify-center">
                <img
                  src={sheetZoomSrc}
                  alt={`${song.title} — Full Song Sheet`}
                  className="max-w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* Bottom Prev / Next Song Navigation */}
      <div className="flex items-center justify-between gap-3 pt-2">
        {prevSong ? (
          <button
            onClick={() => navigate(`/songs/${prevSong.id}`)}
            className="flex-1 py-3.5 px-4 rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border hover:border-gold text-left transition-all shadow-xs group flex items-center gap-2.5 min-w-0"
          >
            <ChevronLeft className="w-4 h-4 text-gold shrink-0 group-hover:-translate-x-0.5 transition-transform" />
            <div className="min-w-0">
              <div className="text-[10px] text-vachanText-muted uppercase font-bold">પાછલું ગીત</div>
              <div className="text-xs sm:text-sm font-bold text-forest-deep dark:text-ivory truncate">
                {prevSong.title}
              </div>
            </div>
          </button>
        ) : (
          <div className="flex-1" />
        )}

        {nextSong ? (
          <button
            onClick={() => navigate(`/songs/${nextSong.id}`)}
            className="flex-1 py-3.5 px-4 rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border hover:border-gold text-right transition-all shadow-xs group flex items-center justify-end gap-2.5 min-w-0"
          >
            <div className="min-w-0">
              <div className="text-[10px] text-vachanText-muted uppercase font-bold">આગળનું ગીત</div>
              <div className="text-xs sm:text-sm font-bold text-forest-deep dark:text-ivory truncate">
                {nextSong.title}
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-gold shrink-0 group-hover:translate-x-0.5 transition-transform" />
          </button>
        ) : (
          <div className="flex-1" />
        )}
      </div>
    </div>
  );
};
