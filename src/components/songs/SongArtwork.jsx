import React, { useState } from 'react';
import { Music } from 'lucide-react';
import { useSongs } from '../../context/SongContext';
import { useLanguage } from '../../context/LanguageContext';

const CATEGORY_GRADIENTS = {
  worship: 'from-[#102A43] via-[#243B53] to-[#334E68]',
  praise: 'from-[#8C6A2E] via-[#C6A15B] to-[#1E3A5F]',
  prayer: 'from-[#1B4332] via-[#2D6A4F] to-[#102A43]',
  hymns: 'from-[#2C254A] via-[#4A3E78] to-[#1D2D44]',
  christmas: 'from-[#6B1D1D] via-[#9B2C2C] to-[#102A43]',
  easter: 'from-[#7B4F12] via-[#B7791F] to-[#243B53]',
  devotional: 'from-[#1D3557] via-[#2B6CB0] to-[#102A43]',
};

export const SongArtwork = ({
  song,
  size = 'md',
  fit = 'cover',
  showOverlay = true,
  className = '',
}) => {
  const { getThumbnailSrc } = useSongs();
  const { isEnglish, t, formatNumber } = useLanguage();
  const [imgFailed, setImgFailed] = useState(false);

  const thumbnailSrc = getThumbnailSrc(song);
  const gradient = CATEGORY_GRADIENTS[song?.category] || CATEGORY_GRADIENTS.worship;
  const altTitle = (isEnglish && song?.englishTitle ? song.englishTitle : song?.title) || t('songs.artworkFallbackAlt');

  if (thumbnailSrc && !imgFailed) {
    const isContain = fit === 'contain';
    return (
      <div
        className={`relative overflow-hidden ${
          isContain ? 'bg-white dark:bg-darkBg-surface' : 'bg-forest-deep'
        } ${className}`}
      >
        <img
          src={thumbnailSrc}
          alt={altTitle}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className={`w-full h-full ${
            isContain ? 'object-contain p-2' : 'object-cover'
          }`}
        />
        {showOverlay && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
        )}
        {song?.songNumber && (
          <span
            className={`absolute top-2.5 left-2.5 px-2 py-0.5 rounded-lg text-[11px] font-sans font-bold border ${
              isContain && !showOverlay
                ? 'bg-forest text-gold-light border-forest-light shadow-xs'
                : 'bg-black/55 backdrop-blur-sm text-gold-light border-gold/30'
            }`}
          >
            #{song.songNumber}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${gradient} flex items-center justify-center text-ivory ${className}`}
    >
      {/* Subtle Sacred Cross Watermark */}
      <svg
        viewBox="0 0 64 64"
        className="w-24 h-24 text-gold/15 absolute -bottom-3 -right-3 pointer-events-none"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M28 6h8v18h18v8H36v26h-8V32H10v-8h18V6z" />
      </svg>

      <div className="relative z-10 flex flex-col items-center justify-center gap-1.5 p-3 text-center">
        <div
          className={`rounded-2xl bg-white/10 backdrop-blur-sm border border-gold/35 flex items-center justify-center text-gold shadow-sm ${
            size === 'lg' ? 'w-14 h-14' : size === 'sm' ? 'w-9 h-9' : 'w-11 h-11'
          }`}
        >
          <Music className={size === 'lg' ? 'w-7 h-7' : size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'} />
        </div>
        {song?.songNumber && (
          <span className="text-[11px] font-sans font-bold tracking-wider text-gold-light/95 bg-black/25 px-2 py-0.5 rounded-full border border-gold/25">
            {t('songs.songHash', { num: formatNumber(song.songNumber) })}
          </span>
        )}
      </div>
    </div>
  );
};
