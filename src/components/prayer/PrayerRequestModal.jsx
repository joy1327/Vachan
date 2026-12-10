import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Users, Send, ShieldCheck, AlertCircle } from 'lucide-react';
import { storageService } from '../../services/storageService';
import { useToast } from '../../context/ToastContext';

export const PrayerRequestModal = ({ isOpen, onClose, onAdded }) => {
  const { addToast } = useToast();
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('આરોગ્ય');
  const [description, setDescription] = useState('');
  const [consent, setConsent] = useState(false);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!consent) {
      addToast('કૃપા કરીને પ્રાર્થના શેરિંગ માટે સંમતિ આપો', 'error');
      return;
    }

    const newReq = {
      title: title.trim(),
      author: author.trim() || 'વિશ્વાસુ ભાઈ/બહેન',
      location: location.trim() || 'ગુજરાત',
      category,
      description: description.trim(),
      consentVerified: true,
    };

    storageService.addCommunityPrayer(newReq);
    addToast('પ્રાર્થના વિનંતી સફળતાપૂર્વક ઉમેરવામાં આવી (ડેમો કતાર)', 'success');
    if (onAdded) onAdded();
    onClose();
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in font-gujarati"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-darkBg-card max-w-lg w-full max-h-[92dvh] rounded-t-3xl sm:rounded-3xl border border-sage/60 dark:border-darkBg-border shadow-soft-lg flex flex-col overflow-hidden animate-slide-up sm:animate-scale-up pb-safe"
      >
        <div className="p-4 sm:p-5 border-b border-sage/40 dark:border-darkBg-border flex items-center justify-between bg-ivory dark:bg-darkBg shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-forest-deep text-gold flex items-center justify-center shadow-sm">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-forest-deep dark:text-ivory leading-tight">
                સંગત પ્રાર્થના સહાય વિનંતી
              </h3>
              <p className="text-xs text-vachanText-secondary dark:text-gray-400 font-sans">
                Community Prayer Request
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 rounded-xl text-vachanText-muted hover:text-vachanText-main hover:bg-sage/40 dark:hover:bg-darkBg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 overflow-y-auto flex-1 min-h-0">
          <div>
            <label className="block text-xs font-bold text-forest-deep dark:text-gray-200 mb-1.5">
              વિષય / શીર્ષક:
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="દા.ત. શારીરિક સાજાપણા માટે, શાંતિ માટે..."
              className="w-full px-4 py-2.5 rounded-2xl border border-sage/80 dark:border-darkBg-border bg-ivory/50 dark:bg-darkBg text-forest-deep dark:text-white text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-forest-deep dark:text-gray-200 mb-1.5">
                તમારું નામ (વૈકલ્પિક):
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="અનામી અથવા નામ"
                className="w-full px-4 py-2.5 sm:py-2 rounded-2xl border border-sage/80 dark:border-darkBg-border bg-ivory/50 dark:bg-darkBg text-forest-deep dark:text-white text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-forest-deep dark:text-gray-200 mb-1.5">
                શહેર / ગામ:
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="દા.ત. સુરત, આણંદ"
                className="w-full px-4 py-2.5 sm:py-2 rounded-2xl border border-sage/80 dark:border-darkBg-border bg-ivory/50 dark:bg-darkBg text-forest-deep dark:text-white text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-forest-deep dark:text-gray-200 mb-1.5">
              વિગતવાર વિનંતી:
            </label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="વિશ્વાસી ભાઈ-બહેનો તમારી કઈ બાબત માટે પ્રાર્થના કરે?"
              className="w-full p-4 rounded-2xl border border-sage/80 dark:border-darkBg-border bg-ivory/50 dark:bg-darkBg text-forest-deep dark:text-white text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
            />
          </div>

          {/* Consent Checkbox */}
          <div className="flex items-start gap-2.5 pt-1">
            <input
              type="checkbox"
              id="prayer-consent"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-1 rounded text-forest focus:ring-gold accent-forest h-4 w-4 cursor-pointer"
            />
            <label htmlFor="prayer-consent" className="text-xs text-vachanText-secondary dark:text-gray-300 leading-snug cursor-pointer select-none">
              હું પુષ્ટિ કરું છું કે આ વિનંતીમાં કોઈ સંવેદનશીલ અંગત વિગત નથી અને તે અન્ય વિશ્વાસીઓની સામૂહિક પ્રાર્થના માટે પ્રદર્શિત થઈ શકે છે.
            </label>
          </div>

          <div className="text-[11px] bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 p-3 rounded-2xl text-amber-900 dark:text-amber-200 flex items-start gap-2 leading-relaxed">
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-700 dark:text-amber-300" />
            <span>
              નોંધ: આ ડેમોસ્ટ્રેશન મોડમાં સ્થાનિક રીતે ઉમેરાય છે. ક્લાઉડ સિંક અને પૂર્ણ મોડરેશન માટે ભવિષ્યનું બેકએન્ડ કનેક્શન સજ્જ છે.
            </span>
          </div>

          <div className="pt-2 flex items-center justify-end gap-3 border-t border-sage/30 dark:border-darkBg-border/60">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-2xl text-xs font-semibold text-vachanText-secondary hover:text-forest-deep dark:hover:text-ivory hover:bg-sage/40 dark:hover:bg-darkBg transition-colors"
            >
              રદ કરો
            </button>
            <button
              type="submit"
              disabled={!consent}
              className="px-5 py-2.5 rounded-2xl text-xs font-semibold bg-forest text-ivory hover:bg-forest-light disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2 shadow-sm transition-all"
            >
              <Send className="w-4 h-4 text-gold" />
              <span>વિનંતી મોકલો</span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};
