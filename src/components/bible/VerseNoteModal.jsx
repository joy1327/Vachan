import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, FileText, Trash2, Save, BookOpen } from 'lucide-react';
import { useBible } from '../../context/BibleContext';
import { useLanguage } from '../../context/LanguageContext';

export const VerseNoteModal = ({ isOpen, onClose, verse, book, chapter }) => {
  const { getNoteForVerse, saveNote, deleteNote } = useBible();
  const { isEnglish, t } = useLanguage();
  const [noteContent, setNoteContent] = useState('');

  const currentExistingNote = verse ? getNoteForVerse(book?.id, chapter, verse.verse) : null;
  const displayName = isEnglish ? book?.englishName : book?.name;

  useEffect(() => {
    if (currentExistingNote) {
      setNoteContent(currentExistingNote.note || '');
    } else {
      setNoteContent('');
    }
  }, [verse, currentExistingNote]);

  useEffect(() => {
    if (!isOpen || !verse) return;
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
  }, [isOpen, verse, onClose]);

  if (!isOpen || !verse) return null;

  const handleSave = () => {
    if (!noteContent.trim()) return;
    saveNote({
      bookId: book?.id,
      bookName: displayName,
      chapter,
      verse: verse.verse,
      verseText: verse.text,
      note: noteContent.trim(),
    });
    onClose();
  };

  const handleDelete = () => {
    if (currentExistingNote) {
      deleteNote(currentExistingNote.id);
    }
    setNoteContent('');
    onClose();
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-in font-gujarati"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="verse-note-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-darkBg-card max-w-lg w-full max-h-[92dvh] rounded-t-3xl sm:rounded-3xl shadow-2xl border border-stone-200/80 dark:border-darkBg-border flex flex-col overflow-hidden animate-slide-up sm:animate-scale-up pb-safe"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-stone-200/80 dark:border-darkBg-border flex items-center justify-between bg-ivory/70 dark:bg-darkBg-surface shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-forest dark:bg-forest-light text-gold flex items-center justify-center shadow-xs border border-gold/30">
              <FileText className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 id="verse-note-modal-title" className="font-bold text-forest-deep dark:text-ivory leading-tight">
                {t('reader.noteModalTitle')}
              </h3>
              <p className="text-xs text-vachanText-secondary dark:text-darkBg-muted font-sans">
                {displayName} {chapter}:{verse.verse}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-xl hover:bg-stone-200/70 dark:hover:bg-darkBg transition-colors flex items-center justify-center"
            title={t('common.close')}
            aria-label={t('common.close')}
          >
            <X className="w-5 h-5 text-vachanText-secondary" aria-hidden="true" />
          </button>
        </div>

        {/* Verse preview box */}
        <div className="p-4 sm:p-5 space-y-4 overflow-y-auto flex-1 min-h-0">
          <div className="p-4 rounded-2xl bg-ivory dark:bg-darkBg border border-stone-200/80 dark:border-darkBg-border shadow-2xs">
            <span className="text-xs font-bold text-gold font-sans block mb-1">
              {displayName} {chapter}:{verse.verse}
            </span>
            <p className="text-sm italic text-vachanText-main dark:text-gray-200 line-clamp-3 leading-relaxed">
              "{verse.text}"
            </p>
          </div>

          {/* Note Input */}
          <div>
            <label htmlFor="verse-note-textarea" className="block text-xs font-bold text-vachanText-main dark:text-gray-300 mb-1.5">
              {t('reader.noteInputLabel')}
            </label>
            <textarea
              id="verse-note-textarea"
              rows={4}
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              placeholder={t('reader.noteInputPlaceholder')}
              className="w-full p-3.5 rounded-2xl border border-stone-200/80 dark:border-darkBg-border bg-stone-50 dark:bg-darkBg text-vachanText-main dark:text-white placeholder:text-vachanText-muted text-base sm:text-sm focus:ring-2 focus:ring-gold"
            />
          </div>

          <div className="text-[11px] text-vachanText-muted dark:text-gray-400">
            * {t('reader.notePrivacy')}
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-4 border-t border-stone-200/80 dark:border-darkBg-border bg-stone-50 dark:bg-darkBg-surface flex items-center justify-between shrink-0">
          {currentExistingNote ? (
            <button
              type="button"
              onClick={handleDelete}
              className="px-4 py-2 rounded-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 text-xs font-bold transition-colors flex items-center gap-1.5"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span>{t('reader.deleteNote')}</span>
            </button>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-vachanText-body dark:text-gray-300 hover:bg-stone-200/70 dark:hover:bg-darkBg transition-colors"
            >
              {t('common.cancel')}
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={!noteContent.trim()}
              className="px-5 py-2.5 min-h-[40px] rounded-xl bg-forest dark:bg-forest-light text-ivory text-xs font-bold hover:brightness-110 disabled:opacity-45 disabled:pointer-events-none transition-all flex items-center gap-1.5 shadow-sm border border-gold/30"
            >
              <Save className="w-4 h-4 text-gold" aria-hidden="true" />
              <span>{t('reader.saveReflection')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
