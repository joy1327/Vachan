import React from 'react';
import {
  Volume2,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  X,
  Gauge,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { useBible } from '../../context/BibleContext';

export const AudioBar = () => {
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
  } = useBible();

  if (!audioState.isAudioBarVisible) return null;

  const speeds = [0.75, 1, 1.25, 1.5];
  const progressPercent =
    audioState.totalVerses > 0
      ? Math.round(((audioState.currentVerseIndex + 1) / audioState.totalVerses) * 100)
      : 0;

  const isActuallyPlaying = audioState.isPlaying && !audioState.isPaused;
  const isEng = audioState.currentLang === 'eng';

  return (
    <div className="fixed bottom-16 lg:bottom-0 left-0 right-0 z-40 bg-[#102A43]/95 dark:bg-[#070F1E]/95 backdrop-blur-xl text-ivory border-t-2 border-gold/70 shadow-2xl transition-all animate-fade-in font-gujarati">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Chapter & Current Verse Info */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div
              className={`w-10 h-10 sm:w-11 sm:h-11 rounded-2xl flex items-center justify-center flex-shrink-0 transition-transform ${
                isActuallyPlaying
                  ? 'bg-gradient-to-br from-gold to-gold-dark text-forest-deep scale-105 shadow-glow-gold'
                  : 'bg-forest text-gold border border-gold/30'
              }`}
            >
              <Volume2 className={`w-5 h-5 ${isActuallyPlaying ? 'animate-pulse' : ''}`} />
            </div>

            <div className="min-w-0 flex-1 md:flex-none">
              <div className="flex items-center gap-2">
                <h4 className="font-gujarati text-xs sm:text-sm font-bold text-ivory truncate">
                  {audioState.bookName} — {isEng ? 'Chapter' : 'અધ્યાય'} {audioState.chapter}
                </h4>
                <span className="text-[10px] bg-forest-light/60 text-gold-light px-2 py-0.5 rounded-full border border-gold/30 font-sans font-semibold">
                  {isEng ? 'Verse' : 'કલમ'} {audioState.currentVerse} / {audioState.totalVerses}
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-ivory/80 truncate max-w-xs sm:max-w-md font-gujarati">
                {audioState.activeText || (isEng ? 'Scripture Audio Narration' : 'પવિત્ર શાસ્ત્ર શ્રવણ')}
              </p>
            </div>

            {/* Mobile Close Button */}
            <button
              onClick={closeAudioBar}
              className="md:hidden p-1.5 text-ivory/60 hover:text-white rounded-lg"
              aria-label="Close Audio Player"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Central Playback Controls & Progress Bar */}
          <div className="flex flex-col items-center gap-1.5 w-full md:max-w-lg">
            <div className="flex items-center gap-3 sm:gap-4">
              {/* Prev Chapter */}
              <button
                onClick={prevChapterAudio}
                className="p-1.5 text-ivory/60 hover:text-gold transition-colors"
                title={isEng ? 'Previous Chapter' : 'પાછલો અધ્યાય'}
                aria-label="Previous Chapter"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Prev Verse */}
              <button
                onClick={prevVerse}
                className="p-1.5 text-ivory/80 hover:text-gold transition-colors"
                title={isEng ? 'Previous Verse' : 'પાછલી કલમ'}
                aria-label="Previous Verse"
              >
                <SkipBack className="w-4 h-4" />
              </button>

              {/* Play / Pause Primary Button */}
              <button
                onClick={toggleAudioPlay}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-gold to-gold-dark text-forest-deep hover:brightness-110 flex items-center justify-center shadow-lg transition-transform active:scale-95"
                title={isActuallyPlaying ? (isEng ? 'Pause' : 'વિરામ (Pause)') : (isEng ? 'Play' : 'ચાલુ કરો (Play)')}
                aria-label={isActuallyPlaying ? 'Pause' : 'Play'}
              >
                {isActuallyPlaying ? (
                  <Pause className="w-5 h-5 fill-forest-deep" />
                ) : (
                  <Play className="w-5 h-5 fill-forest-deep ml-0.5" />
                )}
              </button>

              {/* Next Verse */}
              <button
                onClick={nextVerse}
                className="p-1.5 text-ivory/80 hover:text-gold transition-colors"
                title={isEng ? 'Next Verse' : 'આગલી કલમ'}
                aria-label="Next Verse"
              >
                <SkipForward className="w-4 h-4" />
              </button>

              {/* Next Chapter */}
              <button
                onClick={nextChapterAudio}
                className="p-1.5 text-ivory/60 hover:text-gold transition-colors"
                title={isEng ? 'Next Chapter' : 'આગલો અધ્યાય'}
                aria-label="Next Chapter"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Scrub Slider */}
            <div className="flex items-center gap-2.5 w-full">
              <span className="text-[10px] text-ivory/70 font-sans w-5 text-right">
                {audioState.currentVerseIndex + 1}
              </span>
              <input
                type="range"
                min="0"
                max={Math.max(0, audioState.totalVerses - 1)}
                value={audioState.currentVerseIndex}
                onChange={(e) => seekToVerseIndex(parseInt(e.target.value, 10))}
                className="w-full h-1.5 bg-forest-light/80 rounded-lg appearance-none cursor-pointer accent-gold focus:outline-none"
                aria-label="Seek Verse"
              />
              <span className="text-[10px] text-ivory/70 font-sans w-5 text-left">
                {audioState.totalVerses}
              </span>
            </div>
          </div>

          {/* Right Tools: Speed Selector & Desktop Close */}
          <div className="hidden md:flex items-center gap-3">
            {/* Speed Pills */}
            <div className="flex items-center bg-forest-light/60 p-0.5 rounded-xl border border-gold/30">
              {speeds.map((s) => (
                <button
                  key={s}
                  onClick={() => setAudioSpeed(s)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-sans font-bold transition-all ${
                    audioState.speed === s
                      ? 'bg-gold text-forest-deep shadow-xs'
                      : 'text-ivory/70 hover:text-gold'
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>

            {/* Close Audio Bar */}
            <button
              onClick={closeAudioBar}
              className="p-2 rounded-xl text-ivory/60 hover:text-white hover:bg-forest transition-colors"
              title={isEng ? 'Close Player' : 'પ્લેયર બંધ કરો'}
              aria-label="Close Audio Player"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
