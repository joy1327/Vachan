import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Music,
  ShieldCheck,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { useSongs } from '../../context/SongContext';
import { useToast } from '../../context/ToastContext';
import { useLanguage } from '../../context/LanguageContext';

const formatTime = (secs) => {
  if (!Number.isFinite(secs) || secs < 0) return '0:00';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
};

export const SongAudioPlayer = ({ song }) => {
  const { getMediaUrl } = useSongs();
  const { addToast } = useToast();
  const { t } = useLanguage();

  const [resolvedAudioUrl, setResolvedAudioUrl] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [audioError, setAudioError] = useState(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [speed, setSpeed] = useState(1);

  const audioRef = useRef(null);

  useEffect(() => {
    let active = true;
    setIsPlaying(false);
    setIsLoading(false);
    setAudioError(null);
    setCurrentTime(0);
    setDuration(0);

    const resolve = async () => {
      if (song?.audioMediaId) {
        const url = await getMediaUrl(song.audioMediaId);
        if (active && url) {
          setResolvedAudioUrl(url);
          return;
        }
      }
      if (song?.audioUrl) {
        if (active) {
          setResolvedAudioUrl(song.audioUrl);
          return;
        }
      }
      if (active) {
        setResolvedAudioUrl(null);
      }
    };

    resolve();

    return () => {
      active = false;
    };
  }, [song?.id, song?.audioMediaId, song?.audioUrl, getMediaUrl]);

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el || !resolvedAudioUrl) return;
    setAudioError(null);

    if (el.paused) {
      setIsLoading(true);
      el.play().catch(() => {
        setIsLoading(false);
        setAudioError(t('songs.audioLoadError'));
        addToast(t('songs.audioPlaybackError'), 'error');
      });
    } else {
      el.pause();
    }
  };

  const handleSeek = (e) => {
    const el = audioRef.current;
    if (!el) return;
    const val = Number(e.target.value);
    el.currentTime = val;
    setCurrentTime(val);
  };

  const handleSpeedChange = (nextSpeed) => {
    setSpeed(nextSpeed);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextSpeed;
    }
  };

  const speeds = [0.75, 1, 1.25, 1.5];

  if (!resolvedAudioUrl) {
    return (
      <div className="rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border p-5 flex items-center gap-3.5 text-vachanText-secondary dark:text-gray-300 font-gujarati shadow-xs">
        <div className="w-10 h-10 rounded-xl bg-stone-100 dark:bg-darkBg text-vachanText-muted dark:text-gold flex items-center justify-center shrink-0">
          <Music className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="text-xs sm:text-sm leading-relaxed">
          <p className="font-bold text-forest-deep dark:text-ivory">
            {t('songs.audioUnavailableTitle')}
          </p>
          <p className="text-xs text-vachanText-muted dark:text-gray-400">
            {t('songs.audioUnavailableDesc')}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-forest-deep dark:bg-darkBg-surface text-ivory border border-gold/40 shadow-soft-lg p-5 sm:p-6 space-y-4 font-gujarati">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gold/15 border border-gold/40 flex items-center justify-center text-gold">
            <Music className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white leading-tight">
              {t('songs.audioPlayerTitle')}
            </h3>
            <p className="text-[11px] text-ivory/70">
              {song?.audioLicenseNote || t('songs.audioDefaultLicense')}
            </p>
          </div>
        </div>

        {/* Playback Speed Selector */}
        <div className="flex items-center gap-1" role="group" aria-label={t('audio.playbackSpeed')}>
          {speeds.map((s) => (
            <button
              type="button"
              key={s}
              onClick={() => handleSpeedChange(s)}
              aria-pressed={speed === s}
              aria-label={t('audio.speedLabel', { speed: s })}
              title={t('audio.speedLabel', { speed: s })}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-sans font-bold transition-all ${
                speed === s
                  ? 'bg-gold text-forest-deep'
                  : 'bg-white/10 text-ivory/80 hover:bg-white/20'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>

      {/* Audio Element & Player Row */}
      <audio
        ref={audioRef}
        src={resolvedAudioUrl}
        preload="metadata"
        onLoadedMetadata={(e) => {
          setDuration(e.target.duration || 0);
          setIsLoading(false);
        }}
        onCanPlay={() => setIsLoading(false)}
        onWaiting={() => setIsLoading(true)}
        onTimeUpdate={(e) => setCurrentTime(e.target.currentTime || 0)}
        onPlay={() => {
          setIsPlaying(true);
          setIsLoading(false);
        }}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onError={() => {
          setIsLoading(false);
          setIsPlaying(false);
          setAudioError(t('songs.audioLoadError'));
        }}
      />

      <div className="flex items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={togglePlay}
          className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gold to-gold-dark text-forest-deep flex items-center justify-center shadow-glow-gold hover:brightness-105 active:scale-95 transition-all shrink-0"
          title={isPlaying ? t('songs.pauseAudio') : t('songs.playAudio')}
          aria-label={isPlaying ? t('songs.pauseAudio') : t('songs.playAudio')}
        >
          {isLoading ? (
            <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
          ) : isPlaying ? (
            <Pause className="w-5 h-5 fill-current" aria-hidden="true" />
          ) : (
            <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
          )}
        </button>

        <div className="flex-1 min-w-0 space-y-1.5">
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={handleSeek}
            className="w-full h-1.5 accent-gold cursor-pointer rounded-lg bg-white/20"
            aria-label={t('songs.audioProgress')}
          />
          <div className="flex items-center justify-between text-[11px] font-sans text-ivory/75">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            if (audioRef.current) {
              audioRef.current.muted = !isMuted;
              setIsMuted(!isMuted);
            }
          }}
          className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/15 flex items-center justify-center text-ivory transition-colors"
          title={t('songs.toggleMute')}
          aria-label={t('songs.toggleMute')}
        >
          {isMuted ? (
            <VolumeX className="w-4 h-4 text-rose-300" aria-hidden="true" />
          ) : (
            <Volume2 className="w-4 h-4 text-gold" aria-hidden="true" />
          )}
        </button>
      </div>

      {audioError && (
        <div className="p-2.5 rounded-xl bg-rose-500/20 border border-rose-400/40 text-rose-100 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{audioError}</span>
        </div>
      )}

      <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2 text-[11px] text-ivory/65">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
          <span>{t('songs.audioLocalNotice')}</span>
        </span>
      </div>
    </div>
  );
};
