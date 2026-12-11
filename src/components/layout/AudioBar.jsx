import React from 'react';
import {
  Volume2,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  X,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  Mic,
} from 'lucide-react';
import { useBible } from '../../context/BibleContext';
import { useLanguage } from '../../context/LanguageContext';

export const AudioBar = () => {
  const { t } = useLanguage();
  const {
    audioState,
    toggleAudioPlay,
    seekToVerseIndex,
    nextVerse,
    prevVerse,
    nextChapterAudio,
    prevChapterAudio,
    closeAudioBar,
    setAudioSpeed,
    setAudioVoice,
  } = useBible();

  if (!audioState.isAudioBarVisible) return null;

  const speeds = [0.75, 0.9, 1, 1.25, 1.5];
  const isActuallyPlaying = audioState.isPlaying && !audioState.isPaused;
  const isEng = audioState.currentLang === 'eng';
  const showFallbackNotice =
    !isEng && (audioState.voiceMode === 'hindi-phonetic' || audioState.voiceMode === 'unavailable');

  return (
    <div className="fixed bottom-[calc(4rem+env(safe-area-inset-bottom,0px))] lg:bottom-0 left-0 right-0 z-40 bg-forest-deep/95 dark:bg-darkBg/95 backdrop-blur-xl text-ivory border-t-2 border-gold/70 shadow-2xl transition-all animate-fade-in font-gujarati">
      {showFallbackNotice && (
        <div className="bg-amber-900/50 border-b border-gold/30 px-4 py-1.5 text-[11px] text-amber-100 flex items-center justify-center gap-2 text-center">
          <AlertCircle className="w-3.5 h-3.5 text-gold flex-shrink-0" aria-hidden="true" />
          <span>
            {audioState.voiceMode === 'unavailable'
              ? t('audio.fallbackUnavailable')
              : t('audio.fallbackPhonetic')}
          </span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Chapter & Current Verse Info */}
          <div className="flex items-center gap-3 w-full md:w-auto min-w-0">
            <div
              className={`w-10 h-10 sm:w-11 sm:h-11 rounded-2xl flex items-center justify-center flex-shrink-0 transition-transform ${
                isActuallyPlaying
                  ? 'bg-gradient-to-br from-gold to-gold-dark text-forest-deep scale-105 shadow-glow-gold'
                  : 'bg-forest text-gold border border-gold/30'
              }`}
            >
              <Volume2 className={`w-5 h-5 ${isActuallyPlaying ? 'animate-pulse' : ''}`} aria-hidden="true" />
            </div>

            <div className="min-w-0 flex-1 md:flex-none">
              <div className="flex items-center gap-2 flex-wrap">
                <p className="font-gujarati text-xs sm:text-sm font-bold text-ivory truncate">
                  {t('audio.chapterLabel', { book: audioState.bookName, chapter: audioState.chapter })}
                </p>
                <span className="text-[10px] bg-forest-light/60 text-gold-light px-2 py-0.5 rounded-full border border-gold/30 font-sans font-semibold">
                  {t('audio.verseCounter', { current: audioState.currentVerse, total: audioState.totalVerses })}
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-ivory/80 truncate max-w-xs sm:max-w-md font-gujarati">
                {audioState.activeText || t('audio.narrationSubtitle')}
              </p>
            </div>

            {/* Mobile Close Button */}
            <button
              type="button"
              onClick={closeAudioBar}
              className="md:hidden w-10 h-10 flex items-center justify-center text-ivory/75 hover:text-white rounded-xl"
              title={t('audio.closePlayer')}
              aria-label={t('audio.closePlayer')}
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Central Playback Controls & Progress Bar */}
          <div className="flex flex-col items-center gap-1.5 w-full md:max-w-md lg:max-w-lg">
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Prev Chapter */}
              <button
                type="button"
                onClick={prevChapterAudio}
                className="w-9 h-9 flex items-center justify-center rounded-lg text-ivory/75 hover:text-gold transition-colors"
                title={t('audio.prevChapter')}
                aria-label={t('audio.prevChapter')}
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>

              {/* Prev Verse */}
              <button
                type="button"
                onClick={prevVerse}
                className="w-9 h-9 flex items-center justify-center rounded-lg text-ivory/85 hover:text-gold transition-colors"
                title={t('audio.prevVerse')}
                aria-label={t('audio.prevVerse')}
              >
                <SkipBack className="w-4 h-4" aria-hidden="true" />
              </button>

              {/* Play / Pause Primary Button */}
              <button
                type="button"
                onClick={toggleAudioPlay}
                className="w-11 h-11 rounded-full bg-gradient-to-br from-gold to-gold-dark text-forest-deep hover:brightness-110 flex items-center justify-center shadow-lg transition-transform active:scale-95"
                title={isActuallyPlaying ? t('audio.pause') : t('audio.play')}
                aria-label={isActuallyPlaying ? t('audio.pause') : t('audio.play')}
              >
                {isActuallyPlaying ? (
                  <Pause className="w-5 h-5 fill-forest-deep" aria-hidden="true" />
                ) : (
                  <Play className="w-5 h-5 fill-forest-deep ml-0.5" aria-hidden="true" />
                )}
              </button>

              {/* Next Verse */}
              <button
                type="button"
                onClick={nextVerse}
                className="w-9 h-9 flex items-center justify-center rounded-lg text-ivory/85 hover:text-gold transition-colors"
                title={t('audio.nextVerse')}
                aria-label={t('audio.nextVerse')}
              >
                <SkipForward className="w-4 h-4" aria-hidden="true" />
              </button>

              {/* Next Chapter */}
              <button
                type="button"
                onClick={nextChapterAudio}
                className="w-9 h-9 flex items-center justify-center rounded-lg text-ivory/75 hover:text-gold transition-colors"
                title={t('audio.nextChapter')}
                aria-label={t('audio.nextChapter')}
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrub Slider */}
            <div className="flex items-center gap-2.5 w-full">
              <span className="text-[10px] text-ivory/80 font-sans w-5 text-right">
                {audioState.currentVerseIndex + 1}
              </span>
              <input
                type="range"
                min="0"
                max={Math.max(0, audioState.totalVerses - 1)}
                value={audioState.currentVerseIndex}
                onChange={(e) => seekToVerseIndex(parseInt(e.target.value, 10))}
                className="w-full h-1.5 bg-forest-light/80 rounded-lg appearance-none cursor-pointer accent-gold"
                aria-label={t('audio.seekVerse')}
              />
              <span className="text-[10px] text-ivory/80 font-sans w-5 text-left">
                {audioState.totalVerses}
              </span>
            </div>
          </div>

          {/* Right Tools (Desktop & Mobile compact row): Voice Selector, Speed Selector & Desktop Close */}
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-2 w-full md:w-auto flex-shrink-0 pt-1 md:pt-0 border-t border-white/10 md:border-t-0">
            {audioState.selectableVoices?.length > 1 && (
              <div className="flex items-center gap-1.5 bg-forest-light/60 px-2 py-1.5 rounded-xl border border-gold/30 max-w-[165px]">
                <Mic className="w-3.5 h-3.5 text-gold flex-shrink-0" aria-hidden="true" />
                <select
                  value={audioState.selectedVoiceURI || ''}
                  onChange={(e) => setAudioVoice(e.target.value)}
                  className="bg-transparent text-[11px] text-ivory font-sans truncate cursor-pointer min-w-0"
                  aria-label={t('audio.selectVoice')}
                  title={audioState.voiceName || t('audio.selectVoice')}
                >
                  {audioState.selectableVoices.map((v) => (
                    <option key={v.voiceURI} value={v.voiceURI} className="bg-forest-deep text-ivory">
                      {v.name} ({v.lang})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Speed Pills */}
            <div className="flex items-center bg-forest-light/60 p-0.5 rounded-xl border border-gold/30" role="group" aria-label={t('audio.playbackSpeed')}>
              {speeds.map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => setAudioSpeed(s)}
                  aria-pressed={audioState.speed === s}
                  aria-label={t('audio.speedLabel', { speed: s })}
                  title={t('audio.speedLabel', { speed: s })}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-sans font-bold transition-all ${
                    audioState.speed === s
                      ? 'bg-gold text-forest-deep shadow-xs'
                      : 'text-ivory/80 hover:text-gold'
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>

            {/* Close Audio Bar (Desktop) */}
            <button
              type="button"
              onClick={closeAudioBar}
              className="hidden md:flex w-10 h-10 items-center justify-center rounded-xl text-ivory/75 hover:text-white hover:bg-forest transition-colors"
              title={t('audio.closePlayer')}
              aria-label={t('audio.closePlayer')}
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
