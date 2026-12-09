import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  SkipBack,
  SkipForward,
  Square,
  Music,
  Mic,
  ShieldCheck,
} from 'lucide-react';
import { useSongs } from '../../context/SongContext';
import { useToast } from '../../context/ToastContext';

const formatTime = (secs) => {
  if (!Number.isFinite(secs) || secs < 0) return '0:00';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
};

export const SongAudioPlayer = ({ song, onActiveStanzaChange }) => {
  const { getMediaUrl } = useSongs();
  const { addToast } = useToast();

  const [resolvedAudioUrl, setResolvedAudioUrl] = useState(null);
  const [playerMode, setPlayerMode] = useState('speech'); // 'recorded' | 'speech'

  // Recorded audio states
  const audioRef = useRef(null);
  const [isRecPlaying, setIsRecPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [speed, setSpeed] = useState(1);

  // Gujarati vocal recitation states
  const [isSpeechPlaying, setIsSpeechPlaying] = useState(false);
  const [isSpeechPaused, setIsSpeechPaused] = useState(false);
  const [activeStanzaIdx, setActiveStanzaIdx] = useState(-1);

  const isSpeechPlayingRef = useRef(false);
  const isSpeechPausedRef = useRef(false);
  const speedRef = useRef(1);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  const stanzas = useMemo(() => {
    if (!song?.lyrics) return [];
    return song.lyrics
      .split(/\n\s*\n/)
      .map((s) => s.trim())
      .filter(Boolean);
  }, [song?.lyrics]);

  // Resolve uploaded audio blob URL or external URL when song changes
  useEffect(() => {
    let active = true;

    // Reset players on song change
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsSpeechPlaying(false);
    setIsSpeechPaused(false);
    isSpeechPlayingRef.current = false;
    isSpeechPausedRef.current = false;
    setActiveStanzaIdx(-1);
    onActiveStanzaChange?.(-1);
    setIsRecPlaying(false);
    setCurrentTime(0);
    setDuration(0);

    const resolve = async () => {
      if (song?.audioMediaId) {
        const url = await getMediaUrl(song.audioMediaId);
        if (active && url) {
          setResolvedAudioUrl(url);
          setPlayerMode('recorded');
          return;
        }
      }
      if (song?.audioUrl) {
        if (active) {
          setResolvedAudioUrl(song.audioUrl);
          setPlayerMode('recorded');
          return;
        }
      }
      if (active) {
        setResolvedAudioUrl(null);
        setPlayerMode('speech');
      }
    };

    resolve();

    return () => {
      active = false;
    };
  }, [song?.id, song?.audioMediaId, song?.audioUrl, getMediaUrl]);

  // Stop speech synthesis on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Recorded audio controls
  const toggleRecordedAudio = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      // Stop speech if running
      stopSpeech();
      el.play().catch(() => {
        addToast('ઓડિયો ફાઇલ ચલાવવામાં સમસ્યા થઈ', 'error');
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
    speedRef.current = nextSpeed;
    if (audioRef.current) {
      audioRef.current.playbackRate = nextSpeed;
    }
    if (isSpeechPlaying && !isSpeechPaused && activeStanzaIdx >= 0) {
      speakStanza(activeStanzaIdx, nextSpeed);
    }
  };

  // Speech recitation helpers
  const pickGujaratiVoice = () => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return null;
    const voices = window.speechSynthesis.getVoices();
    return (
      voices.find(
        (v) =>
          v.lang.startsWith('gu') ||
          v.lang.includes('GUJ') ||
          v.name.toLowerCase().includes('gujarati')
      ) ||
      voices.find((v) => v.lang.startsWith('hi-IN') || v.lang.includes('-IN')) ||
      voices[0] ||
      null
    );
  };

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    isSpeechPlayingRef.current = false;
    isSpeechPausedRef.current = false;
    setIsSpeechPlaying(false);
    setIsSpeechPaused(false);
    setActiveStanzaIdx(-1);
    onActiveStanzaChange?.(-1);
  };

  const speakStanza = (idx, rateOverride) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      addToast('આ બ્રાઉઝરમાં ગુજરાતી ઓડિયો પઠન સપોર્ટેડ નથી', 'error');
      return;
    }
    if (!stanzas.length || idx >= stanzas.length) {
      stopSpeech();
      addToast('ગીતનું પઠન પૂર્ણ થયું', 'success');
      return;
    }

    // Pause recorded audio if active
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
    }

    window.speechSynthesis.cancel();

    isSpeechPlayingRef.current = true;
    isSpeechPausedRef.current = false;
    setIsSpeechPlaying(true);
    setIsSpeechPaused(false);
    setActiveStanzaIdx(idx);
    onActiveStanzaChange?.(idx);

    const utterance = new SpeechSynthesisUtterance(stanzas[idx]);
    utterance.lang = 'gu-IN';
    const voice = pickGujaratiVoice();
    if (voice) utterance.voice = voice;
    utterance.rate = rateOverride || speedRef.current || 1;

    utterance.onend = () => {
      if (!isSpeechPlayingRef.current || isSpeechPausedRef.current) return;
      const next = idx + 1;
      if (next < stanzas.length) {
        speakStanza(next, rateOverride);
      } else {
        stopSpeech();
        addToast('ગીતનું શ્રવણ પૂર્ણ થયું', 'success');
      }
    };

    utterance.onerror = (err) => {
      if (err.error !== 'canceled' && err.error !== 'interrupted') {
        console.warn('Song recitation error:', err);
      }
    };

    window.speechSynthesis.speak(utterance);
  };

  const toggleSpeech = () => {
    if (!isSpeechPlaying) {
      speakStanza(0);
    } else if (!isSpeechPaused) {
      window.speechSynthesis.pause();
      isSpeechPausedRef.current = true;
      setIsSpeechPaused(true);
    } else {
      window.speechSynthesis.resume();
      isSpeechPausedRef.current = false;
      setIsSpeechPaused(false);
    }
  };

  const speeds = [0.75, 1, 1.25];

  return (
    <div className="rounded-3xl bg-[#102A43] dark:bg-[#0B1526] text-ivory border border-gold/40 shadow-soft-lg p-5 sm:p-6 space-y-4 font-gujarati">
      {/* Mode Switcher Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gold/15 border border-gold/40 flex items-center justify-center text-gold">
            {playerMode === 'recorded' ? <Music className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </div>
          <div>
            <h3 className="text-sm font-bold text-white leading-tight">
              {playerMode === 'recorded'
                ? 'અધિકૃત ઓડિયો રેકોર્ડિંગ (Recorded Audio)'
                : 'ગુજરાતી ગીત પઠન (Gujarati Vocal Recitation)'}
            </h3>
            <p className="text-[11px] text-ivory/70">
              {song?.audioLicenseNote || 'અધિકૃત અને કાયદેસર પરવાનગી પ્રાપ્ત ઓડિયો'}
            </p>
          </div>
        </div>

        {/* If uploaded/external audio exists, allow switching between track & vocal lyrics reading */}
        {resolvedAudioUrl && (
          <div className="flex items-center bg-white/10 p-1 rounded-xl border border-white/15 text-xs">
            <button
              onClick={() => {
                stopSpeech();
                setPlayerMode('recorded');
              }}
              className={`px-3 py-1 rounded-lg font-bold transition-all ${
                playerMode === 'recorded'
                  ? 'bg-gold text-forest-deep'
                  : 'text-ivory/80 hover:text-white'
              }`}
            >
              ઓડિયો ટ્રેક
            </button>
            <button
              onClick={() => {
                if (audioRef.current && !audioRef.current.paused) audioRef.current.pause();
                setPlayerMode('speech');
              }}
              className={`px-3 py-1 rounded-lg font-bold transition-all ${
                playerMode === 'speech'
                  ? 'bg-gold text-forest-deep'
                  : 'text-ivory/80 hover:text-white'
              }`}
            >
              ગીત પઠન
            </button>
          </div>
        )}
      </div>

      {/* Mode 1: Recorded Audio File Player */}
      {playerMode === 'recorded' && resolvedAudioUrl && (
        <div className="space-y-3">
          <audio
            ref={audioRef}
            src={resolvedAudioUrl}
            onLoadedMetadata={(e) => setDuration(e.target.duration || 0)}
            onTimeUpdate={(e) => setCurrentTime(e.target.currentTime || 0)}
            onPlay={() => setIsRecPlaying(true)}
            onPause={() => setIsRecPlaying(false)}
            onEnded={() => setIsRecPlaying(false)}
          />

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={toggleRecordedAudio}
              className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gold to-gold-dark text-forest-deep flex items-center justify-center shadow-glow-gold hover:brightness-105 active:scale-95 transition-all shrink-0"
              aria-label={isRecPlaying ? 'Pause' : 'Play'}
            >
              {isRecPlaying ? (
                <Pause className="w-5 h-5 fill-current" />
              ) : (
                <Play className="w-5 h-5 fill-current ml-0.5" />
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
                aria-label="Audio progress"
              />
              <div className="flex items-center justify-between text-[11px] font-sans text-ivory/75">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            <button
              onClick={() => {
                if (audioRef.current) {
                  audioRef.current.muted = !isMuted;
                  setIsMuted(!isMuted);
                }
              }}
              className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/15 flex items-center justify-center text-ivory transition-colors"
              aria-label="Toggle Mute"
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-rose-300" /> : <Volume2 className="w-4 h-4 text-gold" />}
            </button>
          </div>
        </div>
      )}

      {/* Mode 2: Gujarati Lyrics Vocal Recitation Player */}
      {playerMode === 'speech' && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={toggleSpeech}
              className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gold to-gold-dark text-forest-deep flex items-center justify-center shadow-glow-gold hover:brightness-105 active:scale-95 transition-all shrink-0"
              aria-label={isSpeechPlaying && !isSpeechPaused ? 'Pause' : 'Play Gujarati Recitation'}
            >
              {isSpeechPlaying && !isSpeechPaused ? (
                <Pause className="w-5 h-5 fill-current" />
              ) : (
                <Play className="w-5 h-5 fill-current ml-0.5" />
              )}
            </button>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => speakStanza(Math.max(0, activeStanzaIdx - 1))}
                disabled={!isSpeechPlaying || activeStanzaIdx <= 0}
                className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-35 flex items-center justify-center transition-colors"
                title="પાછલો અંતરો"
              >
                <SkipBack className="w-4 h-4" />
              </button>
              <button
                onClick={() => speakStanza(activeStanzaIdx + 1)}
                disabled={!isSpeechPlaying || activeStanzaIdx >= stanzas.length - 1}
                className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-35 flex items-center justify-center transition-colors"
                title="આગળનો અંતરો"
              >
                <SkipForward className="w-4 h-4" />
              </button>
              {isSpeechPlaying && (
                <button
                  onClick={stopSpeech}
                  className="w-8 h-8 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 text-rose-200 flex items-center justify-center transition-colors"
                  title="બંધ કરો"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                </button>
              )}
            </div>

            <div className="text-xs text-ivory/85">
              {isSpeechPlaying ? (
                <span>
                  અંતરો <strong className="text-gold font-sans">{activeStanzaIdx + 1}</strong> / {stanzas.length}
                </span>
              ) : (
                <span>ગુજરાતી ગીત શ્રવણ શરૂ કરવા Play દબાવો</span>
              )}
            </div>
          </div>

          {/* Speed Selector */}
          <div className="flex items-center gap-1.5 self-end sm:self-auto">
            <span className="text-[11px] text-ivory/60 mr-1">ગતિ:</span>
            {speeds.map((s) => (
              <button
                key={s}
                onClick={() => handleSpeedChange(s)}
                className={`px-2.5 py-1 rounded-lg text-xs font-sans font-bold transition-all ${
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
      )}

      {/* Trust Note */}
      <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2 text-[11px] text-ivory/65">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-gold shrink-0" />
          <span>સંચાલક પેનલમાંથી કાયદેસર પરવાનગી પ્રાપ્ત MP3 / ઓડિયો ફાઇલ અપલોડ કરી શકાય છે.</span>
        </span>
      </div>
    </div>
  );
};
