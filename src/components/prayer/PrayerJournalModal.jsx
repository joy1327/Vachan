import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Heart, Save } from 'lucide-react';

export const PrayerJournalModal = ({ isOpen, onClose, initialData, onSave }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('અંગત આત્મિક');
  const [content, setContent] = useState('');

  const categories = [
    'અંગત આત્મિક',
    'કુટુંબ અને સ્નેહીજનો',
    'આરોગ્ય અને સાજાપણું',
    'માર્ગદર્શન અને કારકિર્દી',
    'આભારસ્તુતિ',
    'અન્ય વિનંતી',
  ];

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setCategory(initialData.category || 'અંગત આત્મિક');
      setContent(initialData.content || '');
    } else {
      setTitle('');
      setCategory('અંગત આત્મિક');
      setContent('');
    }
  }, [initialData, isOpen]);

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
    if (!title.trim() || !content.trim()) return;
    onSave({
      id: initialData?.id,
      title: title.trim(),
      category,
      content: content.trim(),
    });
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
        className="bg-white dark:bg-darkBg-card max-w-lg w-full max-h-[92dvh] rounded-t-3xl sm:rounded-3xl shadow-soft-lg border border-sage/60 dark:border-darkBg-border flex flex-col overflow-hidden animate-slide-up sm:animate-scale-up pb-safe"
      >
        <div className="p-4 sm:p-5 border-b border-sage/40 dark:border-darkBg-border flex items-center justify-between bg-ivory dark:bg-darkBg shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-forest-deep text-gold flex items-center justify-center shadow-sm">
              <Heart className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h3 className="font-bold text-forest-deep dark:text-ivory leading-tight">
                {initialData ? 'પ્રાર્થના સંપાદિત કરો' : 'નવી અંગત પ્રાર્થના ઉમેરો'}
              </h3>
              <p className="text-xs text-vachanText-secondary dark:text-gray-400 font-sans">
                Private Prayer Journal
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
              પ્રાર્થના શીર્ષક (Title):
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="દા.ત. મારા પરિવારની શાંતિ માટે, નવી નોકરી માટે..."
              className="w-full px-4 py-2.5 rounded-2xl border border-sage/80 dark:border-darkBg-border bg-ivory/50 dark:bg-darkBg text-forest-deep dark:text-white text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-forest-deep dark:text-gray-200 mb-1.5">
              શ્રેણી (Category):
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl border border-sage/80 dark:border-darkBg-border bg-ivory/50 dark:bg-darkBg text-forest-deep dark:text-white text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-forest-deep dark:text-gray-200 mb-1.5">
              પ્રાર્થના વર્ણન (Prayer Details):
            </label>
            <textarea
              required
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="તમારો ભાર, આભાર અથવા અરજ પ્રભુ સમક્ષ અહીં લખો..."
              className="w-full p-4 rounded-2xl border border-sage/80 dark:border-darkBg-border bg-ivory/50 dark:bg-darkBg text-forest-deep dark:text-white text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
            />
          </div>

          <div className="text-[11px] text-vachanText-secondary dark:text-gray-400 bg-sage/20 dark:bg-darkBg/80 p-3 rounded-2xl border border-sage/40 dark:border-darkBg-border leading-relaxed">
            🔒 <strong className="font-semibold text-forest-deep dark:text-ivory">ગોપનીયતા:</strong> આ અંગત પ્રાર્થના ફક્ત તમારા ઉપકરણ પર સંગ્રહિત રહે છે અને કોઈ અન્ય વ્યક્તિ જોઈ શકતી નથી.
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
              className="px-5 py-2.5 rounded-2xl text-xs font-semibold bg-forest text-ivory hover:bg-forest-light flex items-center gap-2 shadow-sm transition-all"
            >
              <Save className="w-4 h-4 text-gold" />
              <span>પ્રાર્થના સાચવો</span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};
