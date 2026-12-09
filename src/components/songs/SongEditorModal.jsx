import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Music,
  Image as ImageIcon,
  Upload,
  Trash2,
  Save,
  ShieldCheck,
  Sparkles,
  FileAudio,
} from 'lucide-react';
import { useSongs } from '../../context/SongContext';
import { useToast } from '../../context/ToastContext';

export const SongEditorModal = ({ isOpen, onClose, editingSong }) => {
  const { categories, addSong, updateSong, getMediaUrl } = useSongs();
  const { addToast } = useToast();

  const [songNumber, setSongNumber] = useState('');
  const [title, setTitle] = useState('');
  const [englishTitle, setEnglishTitle] = useState('');
  const [category, setCategory] = useState('worship');
  const [authorOrSource, setAuthorOrSource] = useState('');
  const [scriptureRef, setScriptureRef] = useState('');
  const [audioLicenseNote, setAudioLicenseNote] = useState('');
  const [lyrics, setLyrics] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);

  // Audio upload / URL state
  const [audioFile, setAudioFile] = useState(null);
  const [audioPreviewUrl, setAudioPreviewUrl] = useState(null);
  const [audioUrl, setAudioUrl] = useState('');
  const [removeExistingAudio, setRemoveExistingAudio] = useState(false);

  // Thumbnail upload / URL state
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [thumbnailPreviewUrl, setThumbnailPreviewUrl] = useState(null);
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [removeExistingThumb, setRemoveExistingThumb] = useState(false);

  // Verification checkbox for Christian-only + legal audio
  const [complianceConfirmed, setComplianceConfirmed] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const lyricsRef = useRef(null);
  const audioInputRef = useRef(null);
  const thumbInputRef = useRef(null);

  // Populate form when opening for edit or create
  useEffect(() => {
    if (!isOpen) return;

    let active = true;

    const init = async () => {
      if (editingSong) {
        setSongNumber(editingSong.songNumber?.toString() || '');
        setTitle(editingSong.title || '');
        setEnglishTitle(editingSong.englishTitle || '');
        setCategory(editingSong.category || categories[0]?.id || 'worship');
        setAuthorOrSource(editingSong.authorOrSource || '');
        setScriptureRef(editingSong.scriptureRef || '');
        setAudioLicenseNote(editingSong.audioLicenseNote || '');
        setLyrics(editingSong.lyrics || '');
        setIsFeatured(Boolean(editingSong.isFeatured));
        setAudioUrl(editingSong.audioUrl || '');
        setThumbnailUrl(editingSong.thumbnailUrl || '');
        setAudioFile(null);
        setThumbnailFile(null);
        setRemoveExistingAudio(false);
        setRemoveExistingThumb(false);
        setComplianceConfirmed(true);

        if (editingSong.audioMediaId) {
          const url = await getMediaUrl(editingSong.audioMediaId);
          if (active) setAudioPreviewUrl(url);
        } else {
          setAudioPreviewUrl(editingSong.audioUrl || null);
        }

        if (editingSong.thumbnailMediaId) {
          const tUrl = await getMediaUrl(editingSong.thumbnailMediaId);
          if (active) setThumbnailPreviewUrl(tUrl);
        } else {
          setThumbnailPreviewUrl(editingSong.thumbnailUrl || null);
        }
      } else {
        setSongNumber('');
        setTitle('');
        setEnglishTitle('');
        setCategory(categories[0]?.id || 'worship');
        setAuthorOrSource('');
        setScriptureRef('');
        setAudioLicenseNote('સંચાલક દ્વારા ઉમેરેલ કાયદેસર પરવાનગી પ્રાપ્ત ઓડિયો');
        setLyrics('');
        setIsFeatured(false);
        setAudioFile(null);
        setAudioPreviewUrl(null);
        setAudioUrl('');
        setThumbnailFile(null);
        setThumbnailPreviewUrl(null);
        setThumbnailUrl('');
        setRemoveExistingAudio(false);
        setRemoveExistingThumb(false);
        setComplianceConfirmed(false);
      }
    };

    init();

    return () => {
      active = false;
    };
  }, [isOpen, editingSong, categories, getMediaUrl]);

  // Body scroll lock & Escape handler
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleAudioFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('audio/')) {
      addToast('કૃપા કરીને માન્ય ઓડિયો ફાઇલ (MP3, WAV, OGG, M4A) પસંદ કરો', 'error');
      return;
    }
    setAudioFile(file);
    setAudioPreviewUrl(URL.createObjectURL(file));
    setRemoveExistingAudio(false);
  };

  const handleThumbnailFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      addToast('કૃપા કરીને માન્ય છબી ફાઇલ (JPG, PNG, WebP) પસંદ કરો', 'error');
      return;
    }
    setThumbnailFile(file);
    setThumbnailPreviewUrl(URL.createObjectURL(file));
    setRemoveExistingThumb(false);
  };

  const insertLyricsSnippet = (snippet) => {
    const el = lyricsRef.current;
    if (!el) {
      setLyrics((prev) => (prev ? `${prev}\n\n${snippet}` : snippet));
      return;
    }
    const start = el.selectionStart || lyrics.length;
    const end = el.selectionEnd || lyrics.length;
    const nextVal = lyrics.slice(0, start) + snippet + lyrics.slice(end);
    setLyrics(nextVal);
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start + snippet.length, start + snippet.length);
    }, 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !lyrics.trim()) {
      addToast('કૃપા કરીને ગીતનું ગુજરાતી શીર્ષક અને સંપૂર્ણ ગીત લખાણ દાખલ કરો', 'error');
      return;
    }
    if (!complianceConfirmed) {
      addToast('કૃપા કરીને ખ્રિસ્તી ગીત અને કાયદેસર ઓડિયોની ખાતરી પર ટિક કરો', 'error');
      return;
    }

    setIsSaving(true);
    try {
      const songData = {
        songNumber: songNumber ? Number(songNumber) : undefined,
        title: title.trim(),
        englishTitle: englishTitle.trim(),
        category,
        authorOrSource: authorOrSource.trim() || 'ગુજરાતી ખ્રિસ્તી ગીત સંગ્રહ',
        scriptureRef: scriptureRef.trim(),
        audioLicenseNote: audioLicenseNote.trim(),
        lyrics: lyrics.trim(),
        isFeatured,
        audioUrl: audioUrl.trim() || null,
        thumbnailUrl: thumbnailUrl.trim() || null,
      };

      if (editingSong) {
        await updateSong(editingSong.id, {
          songData,
          audioFile,
          thumbnailFile,
          removeAudio: removeExistingAudio && !audioFile && !audioUrl.trim(),
          removeThumbnail: removeExistingThumb && !thumbnailFile && !thumbnailUrl.trim(),
        });
      } else {
        await addSong({
          songData,
          audioFile,
          thumbnailFile,
        });
      }
      onClose();
    } catch (err) {
      console.error(err);
      addToast('ગીત સાચવવામાં ભૂલ આવી. કૃપા કરીને પુનઃ પ્રયાસ કરો.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-sm animate-fade-in font-gujarati"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-darkBg-card w-full max-w-3xl h-[min(90vh,780px)] rounded-2xl sm:rounded-3xl shadow-2xl border border-stone-200/80 dark:border-darkBg-border flex flex-col overflow-hidden animate-scale-up"
      >
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-stone-200/80 dark:border-darkBg-border flex items-center justify-between bg-ivory/80 dark:bg-darkBg-surface shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-forest dark:bg-forest-light text-gold flex items-center justify-center border border-gold/30 shadow-xs">
              <Music className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-forest-deep dark:text-ivory leading-tight">
                {editingSong ? 'ખ્રિસ્તી ગીત સંપાદિત કરો (Edit Song)' : 'નવું ગુજરાતી ખ્રિસ્તી ગીત ઉમેરો'}
              </h2>
              <p className="text-xs text-vachanText-secondary dark:text-gray-400">
                ફક્ત અધિકૃત ગુજરાતી ખ્રિસ્તી ગીતો, સ્તોત્રો અને કાયદેસર ઓડિયો ઉમેરો
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl text-vachanText-secondary hover:text-forest-deep dark:hover:text-ivory hover:bg-stone-200/70 dark:hover:bg-darkBg flex items-center justify-center transition-colors"
            aria-label="Close Editor"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          {/* Basic Song Info */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-forest-deep dark:text-gray-200 mb-1.5">
                ગીત નંબર #
              </label>
              <input
                type="number"
                min="1"
                value={songNumber}
                onChange={(e) => setSongNumber(e.target.value)}
                placeholder="દા.ત. ૧૩"
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200/80 dark:border-darkBg-border bg-stone-50 dark:bg-darkBg text-forest-deep dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-gold/60"
              />
            </div>

            <div className="sm:col-span-6">
              <label className="block text-xs font-bold text-forest-deep dark:text-gray-200 mb-1.5">
                ગુજરાતી ગીત શીર્ષક <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="દા.ત. હે પ્રભુ ઈસુ, તારી સ્તુતિ હો..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200/80 dark:border-darkBg-border bg-stone-50 dark:bg-darkBg text-forest-deep dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-gold/60"
              />
            </div>

            <div className="sm:col-span-4">
              <label className="block text-xs font-bold text-forest-deep dark:text-gray-200 mb-1.5">
                શ્રેણી (Category) <span className="text-rose-500">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200/80 dark:border-darkBg-border bg-stone-50 dark:bg-darkBg text-forest-deep dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-gold/60"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name} ({cat.englishName || cat.id})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-forest-deep dark:text-gray-200 mb-1.5">
                અંગ્રેજી શીર્ષક (વૈકલ્પિક)
              </label>
              <input
                type="text"
                value={englishTitle}
                onChange={(e) => setEnglishTitle(e.target.value)}
                placeholder="English Title (optional)"
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200/80 dark:border-darkBg-border bg-stone-50 dark:bg-darkBg text-forest-deep dark:text-white text-sm font-sans focus:outline-none focus:ring-2 focus:ring-gold/60"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-forest-deep dark:text-gray-200 mb-1.5">
                રચયિતા / સંગીત સ્રોત
              </label>
              <input
                type="text"
                value={authorOrSource}
                onChange={(e) => setAuthorOrSource(e.target.value)}
                placeholder="દા.ત. પરંપરાગત મંડળી ગીત"
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200/80 dark:border-darkBg-border bg-stone-50 dark:bg-darkBg text-forest-deep dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-gold/60"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-forest-deep dark:text-gray-200 mb-1.5">
                બાઇબલ આધાર / સંદર્ભ
              </label>
              <input
                type="text"
                value={scriptureRef}
                onChange={(e) => setScriptureRef(e.target.value)}
                placeholder="દા.ત. ગીતશાસ્ત્ર ૧૦૦:૧-૨"
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200/80 dark:border-darkBg-border bg-stone-50 dark:bg-darkBg text-forest-deep dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-gold/60"
              />
            </div>
          </div>

          {/* Gujarati Lyrics Editor */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-bold text-forest-deep dark:text-gray-200">
                સંપૂર્ણ ગુજરાતી ગીત લખાણ (Gujarati Lyrics) <span className="text-rose-500">*</span>
              </label>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => insertLyricsSnippet('પલ્લવી:\n')}
                  className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-gold/15 text-gold-dark dark:text-gold border border-gold/30 hover:bg-gold/25 transition-colors"
                >
                  + પલ્લવી
                </button>
                <button
                  type="button"
                  onClick={() => insertLyricsSnippet('\n\n૧.\n')}
                  className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-darkBg text-forest-deep dark:text-gray-200 border border-stone-200/80 dark:border-darkBg-border hover:bg-stone-200/70 transition-colors"
                >
                  + અંતરો ૧
                </button>
                <button
                  type="button"
                  onClick={() => insertLyricsSnippet('\n[પલ્લવી]')}
                  className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-darkBg text-forest-deep dark:text-gray-200 border border-stone-200/80 dark:border-darkBg-border hover:bg-stone-200/70 transition-colors"
                >
                  + [પલ્લવી]
                </button>
              </div>
            </div>

            <textarea
              ref={lyricsRef}
              required
              rows={8}
              value={lyrics}
              onChange={(e) => setLyrics(e.target.value)}
              placeholder={`દરેક અંતરા વચ્ચે એક ખાલી લાઇન છોડો જેથી વાંચન અને ઓડિયો પઠન સ્પષ્ટ દેખાય.\n\nપલ્લવી:\n...\n\n૧.\n...`}
              className="w-full p-4 rounded-2xl border border-stone-200/80 dark:border-darkBg-border bg-ivory/40 dark:bg-darkBg text-forest-deep dark:text-white text-base leading-relaxed font-gujarati focus:outline-none focus:ring-2 focus:ring-gold/60"
            />
          </div>

          {/* Media Uploads Grid: Audio & Thumbnail */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Upload Audio File */}
            <div className="p-4 rounded-2xl bg-stone-50 dark:bg-darkBg border border-stone-200/80 dark:border-darkBg-border space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-forest-deep dark:text-ivory flex items-center gap-1.5">
                  <FileAudio className="w-4 h-4 text-gold" />
                  ઓડિયો ફાઇલ અપલોડ (MP3 / WAV)
                </span>
                {(audioPreviewUrl || audioFile) && (
                  <button
                    type="button"
                    onClick={() => {
                      setAudioFile(null);
                      setAudioPreviewUrl(null);
                      setAudioUrl('');
                      setRemoveExistingAudio(true);
                    }}
                    className="text-[11px] text-rose-600 dark:text-rose-400 hover:underline flex items-center gap-1 font-semibold"
                  >
                    <Trash2 className="w-3 h-3" /> દૂર કરો
                  </button>
                )}
              </div>

              <input
                ref={audioInputRef}
                type="file"
                accept="audio/*"
                onChange={handleAudioFileChange}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => audioInputRef.current?.click()}
                className="w-full py-2.5 px-3 rounded-xl border border-dashed border-gold/60 bg-white dark:bg-darkBg-card hover:bg-gold/10 text-xs font-bold text-forest-deep dark:text-gold flex items-center justify-center gap-2 transition-colors"
              >
                <Upload className="w-4 h-4" />
                <span>{audioFile ? audioFile.name : 'ડિવાઇસમાંથી ઓડિયો ફાઇલ પસંદ કરો'}</span>
              </button>

              {audioPreviewUrl && (
                <audio controls src={audioPreviewUrl} className="w-full h-9" />
              )}

              <div>
                <label className="block text-[11px] text-vachanText-secondary dark:text-gray-400 mb-1">
                  અથવા કાયદેસર ઓડિયો URL ઉમેરો:
                </label>
                <input
                  type="url"
                  value={audioUrl}
                  onChange={(e) => {
                    setAudioUrl(e.target.value);
                    if (e.target.value.trim()) setAudioPreviewUrl(e.target.value.trim());
                  }}
                  placeholder="https://example.com/song.mp3"
                  className="w-full px-3 py-1.5 rounded-lg border border-stone-200/80 dark:border-darkBg-border bg-white dark:bg-darkBg-card text-xs font-sans text-forest-deep dark:text-white"
                />
              </div>

              <div>
                <label className="block text-[11px] text-vachanText-secondary dark:text-gray-400 mb-1">
                  ઓડિયો લાયસન્સ / ક્રેડિટ નોંધ:
                </label>
                <input
                  type="text"
                  value={audioLicenseNote}
                  onChange={(e) => setAudioLicenseNote(e.target.value)}
                  placeholder="દા.ત. ચર્ચ કોયર દ્વારા રેકોર્ડેડ"
                  className="w-full px-3 py-1.5 rounded-lg border border-stone-200/80 dark:border-darkBg-border bg-white dark:bg-darkBg-card text-xs text-forest-deep dark:text-white"
                />
              </div>
            </div>

            {/* Upload Thumbnail Image */}
            <div className="p-4 rounded-2xl bg-stone-50 dark:bg-darkBg border border-stone-200/80 dark:border-darkBg-border space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-forest-deep dark:text-ivory flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4 text-gold" />
                  ગીત થંબનેલ છબી (Thumbnail Image)
                </span>
                {(thumbnailPreviewUrl || thumbnailFile) && (
                  <button
                    type="button"
                    onClick={() => {
                      setThumbnailFile(null);
                      setThumbnailPreviewUrl(null);
                      setThumbnailUrl('');
                      setRemoveExistingThumb(true);
                    }}
                    className="text-[11px] text-rose-600 dark:text-rose-400 hover:underline flex items-center gap-1 font-semibold"
                  >
                    <Trash2 className="w-3 h-3" /> દૂર કરો
                  </button>
                )}
              </div>

              <input
                ref={thumbInputRef}
                type="file"
                accept="image/*"
                onChange={handleThumbnailFileChange}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => thumbInputRef.current?.click()}
                className="w-full py-2.5 px-3 rounded-xl border border-dashed border-gold/60 bg-white dark:bg-darkBg-card hover:bg-gold/10 text-xs font-bold text-forest-deep dark:text-gold flex items-center justify-center gap-2 transition-colors"
              >
                <Upload className="w-4 h-4" />
                <span>{thumbnailFile ? thumbnailFile.name : 'ડિવાઇસમાંથી થંબનેલ છબી પસંદ કરો'}</span>
              </button>

              {thumbnailPreviewUrl && (
                <div className="h-24 w-full rounded-xl overflow-hidden border border-stone-200 dark:border-darkBg-border">
                  <img
                    src={thumbnailPreviewUrl}
                    alt="Thumbnail preview"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div>
                <label className="block text-[11px] text-vachanText-secondary dark:text-gray-400 mb-1">
                  અથવા છબી URL ઉમેરો:
                </label>
                <input
                  type="url"
                  value={thumbnailUrl}
                  onChange={(e) => {
                    setThumbnailUrl(e.target.value);
                    if (e.target.value.trim()) setThumbnailPreviewUrl(e.target.value.trim());
                  }}
                  placeholder="https://example.com/cover.jpg"
                  className="w-full px-3 py-1.5 rounded-lg border border-stone-200/80 dark:border-darkBg-border bg-white dark:bg-darkBg-card text-xs font-sans text-forest-deep dark:text-white"
                />
              </div>

              <label className="flex items-center gap-2 pt-1 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="rounded accent-forest h-4 w-4"
                />
                <span className="text-xs font-semibold text-forest-deep dark:text-gray-300 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-gold" />
                  મુખ્ય પસંદગીનાં ગીતમાં દર્શાવો (Featured)
                </span>
              </label>
            </div>
          </div>

          {/* Christian Content & Legal Permission Confirmation */}
          <div className="p-3.5 rounded-2xl bg-forest/5 dark:bg-darkBg border border-forest/15 dark:border-darkBg-border flex items-start gap-2.5">
            <input
              type="checkbox"
              id="song-compliance-check"
              checked={complianceConfirmed}
              onChange={(e) => setComplianceConfirmed(e.target.checked)}
              className="mt-0.5 rounded accent-forest h-4 w-4 cursor-pointer"
            />
            <label
              htmlFor="song-compliance-check"
              className="text-xs text-vachanText-body dark:text-gray-300 leading-relaxed cursor-pointer select-none"
            >
              <span className="font-bold text-forest-deep dark:text-gold inline-flex items-center gap-1 mr-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                ખાતરી:
              </span>
              આ ફક્ત ગુજરાતી ખ્રિસ્તી આરાધના/ભક્તિ ગીત છે, તેનું ગુજરાતી લખાણ સચોટ છે, અને અપલોડ કરેલ ઓડિયો કે છબી કાયદેસર રીતે પરવાનગી પ્રાપ્ત છે.
            </label>
          </div>

          {/* Submit Footer Actions inside Form */}
          <div className="pt-3 border-t border-stone-200/80 dark:border-darkBg-border flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-vachanText-secondary hover:bg-stone-100 dark:hover:bg-darkBg transition-colors"
            >
              રદ કરો
            </button>
            <button
              type="submit"
              disabled={isSaving || !complianceConfirmed}
              className="px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-forest hover:bg-forest-light text-ivory disabled:opacity-45 flex items-center gap-2 shadow-sm transition-all"
            >
              <Save className="w-4 h-4 text-gold" />
              <span>{isSaving ? 'સાચવી રહ્યા છીએ...' : editingSong ? 'ફેરફારો સાચવો' : 'ગીત સંગ્રહમાં ઉમેરો'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};
