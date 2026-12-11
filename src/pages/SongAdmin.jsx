import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Plus,
  Search,
  Edit3,
  Trash2,
  Eye,
  Music,
  FolderPlus,
  Tags,
  FileAudio,
  Image as ImageIcon,
  Download,
  RotateCcw,
  ShieldCheck,
  Check,
  X,
} from 'lucide-react';
import { useSongs } from '../context/SongContext';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';
import { SongArtwork } from '../components/songs/SongArtwork';
import { SongEditorModal } from '../components/songs/SongEditorModal';
import { ConfirmationModal } from '../components/common/ConfirmationModal';
import { EmptyState } from '../components/common/EmptyState';

import { SkeletonLoader } from '../components/common/SkeletonLoader';

export const SongAdmin = () => {
  const {
    songs,
    isLoadingSongs,
    categories,
    getCategoryById,
    deleteSong,
    addCategory,
    updateCategory,
    deleteCategory,
    resetCatalogToDefault,
  } = useSongs();
  const { addToast } = useToast();
  const { isEnglish, t, formatNumber } = useLanguage();

  const [activeTab, setActiveTab] = useState('songs'); // 'songs' | 'categories'
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [visibleLimit, setVisibleLimit] = useState(50);

  // Editor modal states
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingSong, setEditingSong] = useState(null);

  // Confirm modals
  const [songToDelete, setSongToDelete] = useState(null);
  const [catToDelete, setCatToDelete] = useState(null);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);

  // Category creation & editing state
  const [newCatName, setNewCatName] = useState('');
  const [newCatEnglish, setNewCatEnglish] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');
  const [editingCatId, setEditingCatId] = useState(null);
  const [editCatName, setEditCatName] = useState('');
  const [editCatEnglish, setEditCatEnglish] = useState('');

  const filteredSongs = useMemo(() => {
    let list = [...songs];
    if (categoryFilter !== 'all') {
      list = list.filter((s) => s.category === categoryFilter);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (s) =>
          s.title?.toLowerCase().includes(q) ||
          s.englishTitle?.toLowerCase().includes(q) ||
          s.lyrics?.toLowerCase().includes(q) ||
          String(s.songNumber || '').includes(q)
      );
    }
    return list.sort((a, b) => (Number(a.songNumber) || 999) - (Number(b.songNumber) || 999));
  }, [songs, categoryFilter, searchQuery]);

  const visibleAdminSongs = useMemo(
    () => filteredSongs.slice(0, visibleLimit),
    [filteredSongs, visibleLimit]
  );

  const stats = useMemo(() => {
    const withAudio = songs.filter((s) => s.audioMediaId || s.audioUrl).length;
    const withThumb = songs.filter((s) => s.thumbnailMediaId || s.thumbnailUrl).length;
    return {
      total: songs.length,
      categories: categories.length,
      withAudio,
      withThumb,
    };
  }, [songs, categories]);

  const handleOpenCreate = () => {
    setEditingSong(null);
    setIsEditorOpen(true);
  };

  const handleOpenEdit = (song) => {
    setEditingSong(song);
    setIsEditorOpen(true);
  };

  const handleExportCatalog = () => {
    const data = {
      exportedAt: new Date().toISOString(),
      categories,
      songs: songs.map(({ audioMediaId, thumbnailMediaId, ...rest }) => rest),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bhajan-sangrah-gujarati-christian-songs.json';
    a.click();
    URL.revokeObjectURL(url);
    addToast(t('toasts.catalogExported'), 'success');
  };

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!newCatName.trim()) {
      addToast(isEnglish ? 'Please enter the category name.' : 'કૃપા કરીને શ્રેણીનું ગુજરાતી નામ લખો.', 'error');
      return;
    }
    addCategory({
      name: newCatName,
      englishName: newCatEnglish,
      description: newCatDesc,
    });
    setNewCatName('');
    setNewCatEnglish('');
    setNewCatDesc('');
  };

  const handleSaveCategoryEdit = (catId) => {
    if (!editCatName.trim()) return;
    updateCategory(catId, {
      name: editCatName.trim(),
      englishName: editCatEnglish.trim(),
    });
    setEditingCatId(null);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 font-gujarati animate-fade-in pb-32 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-200/80 dark:border-darkBg-border pb-6">
        <div className="space-y-1.5">
          <Link
            to="/songs"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-forest-deep dark:text-gold hover:underline mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t('songAdmin.backToSongs')}</span>
          </Link>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-forest-deep dark:text-ivory">
              {t('songAdmin.title')}
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-gold/15 text-gold-dark dark:text-gold text-xs font-sans font-bold border border-gold/30">
              {t('songAdmin.adminBadge')}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-vachanText-secondary dark:text-gray-400">
            {t('songAdmin.subtitle')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleExportCatalog}
            className="px-4 py-2.5 rounded-xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border text-xs font-bold text-forest-deep dark:text-gray-200 hover:border-gold flex items-center gap-1.5 shadow-2xs"
          >
            <Download className="w-4 h-4 text-gold" aria-hidden="true" />
            <span>{t('songAdmin.exportBtn')}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsResetConfirmOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border text-xs font-bold text-vachanText-secondary dark:text-gray-300 hover:text-rose-600 hover:border-rose-300 flex items-center gap-1.5 shadow-2xs"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t('songAdmin.restoreDefaultBtn')}</span>
          </button>

          <button
            type="button"
            onClick={handleOpenCreate}
            className="px-5 py-2.5 rounded-xl bg-forest hover:bg-forest-light text-ivory text-xs sm:text-sm font-bold flex items-center gap-2 shadow-sm border border-gold/30 transition-all"
          >
            <Plus className="w-4 h-4 text-gold" aria-hidden="true" />
            <span>{t('songAdmin.addSongBtn')}</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: t('songAdmin.totalSongs'), value: stats.total, icon: Music },
          { label: t('songAdmin.categoriesCount'), value: stats.categories, icon: Tags },
          { label: t('songAdmin.withAudio'), value: stats.withAudio, icon: FileAudio },
          { label: t('songAdmin.customAdded'), value: stats.withThumb, icon: ImageIcon },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-xs flex items-center gap-3.5"
            >
              <div className="w-10 h-10 rounded-xl bg-forest/10 dark:bg-darkBg text-forest dark:text-gold flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <div className="text-2xl font-extrabold font-sans text-forest-deep dark:text-ivory leading-none">
                  {formatNumber(stat.value)}
                </div>
                <div className="text-xs text-vachanText-secondary dark:text-gray-400 mt-1">
                  {stat.label}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Christian Content Policy Banner */}
      <div className="p-4 rounded-2xl bg-forest/5 dark:bg-darkBg border border-forest/15 dark:border-darkBg-border flex items-start gap-3 text-xs text-vachanText-body dark:text-gray-300">
        <ShieldCheck className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong className="text-forest-deep dark:text-gold">{t('songAdmin.guidelineTitle')}</strong>{' '}
          {t('songAdmin.guidelineBody')}
        </p>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label={t('songAdmin.tabsLabel')}
        className="flex items-center gap-2 border-b border-stone-200/80 dark:border-darkBg-border pb-4 overflow-x-auto scrollbar-none"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'songs'}
          onClick={() => setActiveTab('songs')}
          className={`whitespace-nowrap px-5 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
            activeTab === 'songs'
              ? 'bg-forest text-ivory dark:bg-forest-light shadow-soft'
              : 'bg-white dark:bg-darkBg text-vachanText-body dark:text-darkBg-muted border border-stone-200/80 dark:border-darkBg-border'
          }`}
        >
          <Music className="w-4 h-4 text-gold" aria-hidden="true" />
          <span>{t('songAdmin.tabSongs', { count: formatNumber(songs.length) })}</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'categories'}
          onClick={() => setActiveTab('categories')}
          className={`whitespace-nowrap px-5 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
            activeTab === 'categories'
              ? 'bg-forest text-ivory dark:bg-forest-light shadow-soft'
              : 'bg-white dark:bg-darkBg text-vachanText-body dark:text-darkBg-muted border border-stone-200/80 dark:border-darkBg-border'
          }`}
        >
          <Tags className="w-4 h-4 text-gold" aria-hidden="true" />
          <span>{t('songAdmin.tabCategories', { count: formatNumber(categories.length) })}</span>
        </button>
      </div>

      {/* TAB 1: MANAGE SONGS */}
      {activeTab === 'songs' && (
        <div className="space-y-5">
          {/* Filter Row */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-vachanText-secondary absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label={t('songAdmin.searchPlaceholder')}
                placeholder={t('songAdmin.searchPlaceholder')}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200/80 dark:border-darkBg-border bg-white dark:bg-darkBg-card text-base sm:text-sm text-forest-deep dark:text-white focus:ring-2 focus:ring-gold/60"
              />
            </div>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label={t('songAdmin.categoryLabel')}
              className="sm:w-64 px-3.5 py-2.5 rounded-xl border border-stone-200/80 dark:border-darkBg-border bg-white dark:bg-darkBg-card text-base sm:text-sm font-semibold text-forest-deep dark:text-white focus:ring-2 focus:ring-gold/60"
            >
              <option value="all">{t('songAdmin.allCategoriesOption', { count: formatNumber(songs.length) })}</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {isEnglish ? (cat.englishName || cat.name) : cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Songs List */}
          {isLoadingSongs ? (
            <SkeletonLoader count={6} />
          ) : filteredSongs.length === 0 ? (
            <EmptyState
              icon={Music}
              title={t('songAdmin.noSongTitle')}
              description={t('songAdmin.noSongDesc')}
              actionText={t('songAdmin.addSongBtn')}
              onAction={handleOpenCreate}
            />
          ) : (
            <>
              <div className="text-xs text-vachanText-secondary dark:text-gray-400 px-1">
                {t('songAdmin.countSummary', {
                  total: formatNumber(filteredSongs.length),
                  visible: formatNumber(visibleAdminSongs.length),
                })}
              </div>
              <div className="space-y-3">
                {visibleAdminSongs.map((song) => {
                  const cat = getCategoryById(song.category);
                  const catLabel = isEnglish ? (cat?.englishName || cat?.name) : cat?.name;
                  const hasAudio = Boolean(song.audioMediaId || song.audioUrl);
                  const hasThumb = Boolean(song.thumbnailMediaId || song.thumbnailUrl);
                  const displayTitle = isEnglish && song.englishTitle ? song.englishTitle : song.title;

                  return (
                    <div
                      key={song.id}
                      className="p-4 rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-2xs hover:border-gold/60 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0">
                          <SongArtwork song={song} size="sm" className="w-full h-full" />
                        </div>

                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-sans font-bold text-gold-dark dark:text-gold bg-gold/15 px-2 py-0.5 rounded-md">
                              #{song.songNumber || '-'}
                            </span>
                            {catLabel && (
                              <span className="text-[11px] font-bold bg-stone-100 dark:bg-darkBg text-forest-deep dark:text-gray-300 px-2.5 py-0.5 rounded-md">
                                {catLabel}
                              </span>
                            )}
                            {hasAudio && (
                              <span className="text-[10px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded-md inline-flex items-center gap-1">
                                <FileAudio className="w-3 h-3" aria-hidden="true" /> {t('songAdmin.hasMp3')}
                              </span>
                            )}
                            {hasThumb && (
                              <span className="text-[10px] font-bold bg-sky-500/15 text-sky-700 dark:text-sky-300 px-2 py-0.5 rounded-md inline-flex items-center gap-1">
                                <ImageIcon className="w-3 h-3" aria-hidden="true" /> {t('songAdmin.customTag')}
                              </span>
                            )}
                          </div>
                          <h3 className="text-base font-bold text-forest-deep dark:text-ivory truncate">
                            {displayTitle}
                          </h3>
                        </div>
                      </div>

                      {/* Row Actions */}
                      <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                        <Link
                          to={`/songs/${song.id}`}
                          className="px-3 py-2 rounded-xl bg-stone-100 dark:bg-darkBg hover:bg-stone-200 dark:hover:bg-darkBg-surface text-xs font-bold text-forest-deep dark:text-gray-200 flex items-center gap-1.5 transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t('songAdmin.viewAction')}</span>
                        </Link>

                        <button
                          type="button"
                          onClick={() => handleOpenEdit(song)}
                          className="px-3 py-2 rounded-xl bg-forest/10 dark:bg-darkBg hover:bg-forest hover:text-ivory text-xs font-bold text-forest dark:text-gold flex items-center gap-1.5 transition-colors"
                        >
                          <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t('songAdmin.editAction')}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setSongToDelete(song)}
                          className="px-3 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-600 hover:text-white text-xs font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1.5 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t('songAdmin.deleteAction')}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
              {visibleLimit < filteredSongs.length && (
                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => setVisibleLimit((prev) => prev + 50)}
                    className="px-6 py-2.5 rounded-xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border hover:border-gold text-xs sm:text-sm font-bold text-forest-deep dark:text-gold shadow-2xs transition-all"
                  >
                    {t('songs.loadMore', { count: formatNumber(filteredSongs.length - visibleLimit) })}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* TAB 2: MANAGE CATEGORIES */}
      {activeTab === 'categories' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Add New Category Card */}
          <form
            noValidate
            onSubmit={handleAddCategory}
            className="lg:col-span-5 p-6 rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-xs space-y-4 h-fit"
          >
            <div className="flex items-center gap-2.5 pb-3 border-b border-stone-100 dark:border-darkBg-border">
              <FolderPlus className="w-5 h-5 text-gold" aria-hidden="true" />
              <h2 className="text-base font-bold text-forest-deep dark:text-ivory">
                {t('songAdmin.addCategoryHeading')}
              </h2>
            </div>

            <div>
              <label htmlFor="admin-cat-name" className="block text-xs font-bold text-forest-deep dark:text-gray-200 mb-1.5">
                {t('songAdmin.catGujName')} <span className="text-rose-500">*</span>
              </label>
              <input
                id="admin-cat-name"
                type="text"
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                placeholder={t('songAdmin.catGujPlaceholder')}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200/80 dark:border-darkBg-border bg-stone-50 dark:bg-darkBg text-base sm:text-sm text-forest-deep dark:text-white"
              />
            </div>

            <div>
              <label htmlFor="admin-cat-english" className="block text-xs font-bold text-forest-deep dark:text-gray-200 mb-1.5">
                {t('songAdmin.catEngName')}
              </label>
              <input
                id="admin-cat-english"
                type="text"
                value={newCatEnglish}
                onChange={(e) => setNewCatEnglish(e.target.value)}
                placeholder={t('songAdmin.catEngPlaceholder')}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200/80 dark:border-darkBg-border bg-stone-50 dark:bg-darkBg text-base sm:text-sm font-sans text-forest-deep dark:text-white"
              />
            </div>

            <div>
              <label htmlFor="admin-cat-desc" className="block text-xs font-bold text-forest-deep dark:text-gray-200 mb-1.5">
                {t('songAdmin.catDesc')}
              </label>
              <input
                id="admin-cat-desc"
                type="text"
                value={newCatDesc}
                onChange={(e) => setNewCatDesc(e.target.value)}
                placeholder={t('songAdmin.catDescPlaceholder')}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200/80 dark:border-darkBg-border bg-stone-50 dark:bg-darkBg text-base sm:text-sm text-forest-deep dark:text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-forest hover:bg-forest-light text-ivory text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <Plus className="w-4 h-4 text-gold" aria-hidden="true" />
              <span>{t('songAdmin.addCategoryBtn')}</span>
            </button>
          </form>

          {/* Existing Categories List */}
          <div className="lg:col-span-7 space-y-3">
            {categories.map((cat) => {
              const count = songs.filter((s) => s.category === cat.id).length;
              const isEditing = editingCatId === cat.id;
              const displayCatName = isEnglish ? (cat.englishName || cat.name) : cat.name;
              const displayCatDesc = isEnglish ? (cat.englishDescription || cat.description) : cat.description;

              return (
                <div
                  key={cat.id}
                  className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  {isEditing ? (
                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={editCatName}
                        onChange={(e) => setEditCatName(e.target.value)}
                        aria-label={t('songAdmin.catGujName')}
                        className="px-3 py-2 rounded-lg border border-gold bg-stone-50 dark:bg-darkBg text-base sm:text-sm font-bold text-forest-deep dark:text-white"
                      />
                      <input
                        type="text"
                        value={editCatEnglish}
                        onChange={(e) => setEditCatEnglish(e.target.value)}
                        aria-label={t('songAdmin.catEngName')}
                        placeholder={t('songAdmin.catEngPlaceholder')}
                        className="px-3 py-2 rounded-lg border border-stone-200 dark:border-darkBg-border bg-stone-50 dark:bg-darkBg text-base sm:text-xs font-sans text-forest-deep dark:text-white"
                      />
                    </div>
                  ) : (
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-forest-deep dark:text-ivory">
                          {displayCatName}
                        </h3>
                        <span className="text-xs font-sans font-bold px-2 py-0.5 rounded-full bg-gold/15 text-gold-dark dark:text-gold">
                          {t('songAdmin.catSongsCount', { count: formatNumber(count) })}
                        </span>
                      </div>
                      {displayCatDesc && (
                        <p className="text-xs text-vachanText-secondary dark:text-darkBg-muted">
                          {displayCatDesc}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="flex items-center gap-2 shrink-0">
                    {isEditing ? (
                      <>
                        <button
                          type="button"
                          onClick={() => handleSaveCategoryEdit(cat.id)}
                          className="w-10 h-10 flex items-center justify-center rounded-xl bg-emerald-600 text-white hover:bg-emerald-700"
                          title={t('common.save')}
                          aria-label={t('common.save')}
                        >
                          <Check className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingCatId(null)}
                          className="w-10 h-10 flex items-center justify-center rounded-xl bg-stone-100 dark:bg-darkBg text-vachanText-secondary"
                          title={t('common.cancel')}
                          aria-label={t('common.cancel')}
                        >
                          <X className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingCatId(cat.id);
                            setEditCatName(cat.name);
                            setEditCatEnglish(cat.englishName || '');
                          }}
                          className="px-3.5 py-2 min-h-[38px] rounded-xl bg-stone-100 dark:bg-darkBg hover:bg-stone-200 dark:hover:bg-darkBg-hover text-xs font-bold text-forest-deep dark:text-gray-200"
                        >
                          {t('songAdmin.editAction')}
                        </button>
                        <button
                          type="button"
                          onClick={() => setCatToDelete(cat)}
                          disabled={count > 0}
                          title={count > 0 ? t('songAdmin.catInUseTooltip') : t('songAdmin.catDeleteTooltip')}
                          className="px-3.5 py-2 min-h-[38px] rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-600 hover:text-white disabled:opacity-35 disabled:pointer-events-none text-xs font-bold transition-colors"
                        >
                          {t('songAdmin.deleteAction')}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Add / Edit Song Modal */}
      <SongEditorModal
        isOpen={isEditorOpen}
        onClose={() => {
          setIsEditorOpen(false);
          setEditingSong(null);
        }}
        editingSong={editingSong}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={Boolean(songToDelete)}
        title={t('songAdmin.deleteSongTitle')}
        message={t('songAdmin.deleteSongMsg', {
          title: isEnglish && songToDelete?.englishTitle ? songToDelete.englishTitle : songToDelete?.title || '',
        })}
        confirmText={t('common.delete')}
        cancelText={t('common.cancel')}
        isDangerous={true}
        onConfirm={async () => {
          if (songToDelete) await deleteSong(songToDelete.id);
          setSongToDelete(null);
        }}
        onCancel={() => setSongToDelete(null)}
      />

      {/* Delete Category Confirmation Modal */}
      <ConfirmationModal
        isOpen={Boolean(catToDelete)}
        title={t('songAdmin.deleteCatTitle')}
        message={t('songAdmin.deleteCatMsg', {
          name: isEnglish ? (catToDelete?.englishName || catToDelete?.name || '') : (catToDelete?.name || ''),
        })}
        confirmText={t('common.delete')}
        cancelText={t('common.cancel')}
        isDangerous={true}
        onConfirm={() => {
          if (catToDelete) deleteCategory(catToDelete.id);
          setCatToDelete(null);
        }}
        onCancel={() => setCatToDelete(null)}
      />

      {/* Reset Catalog Confirmation Modal */}
      <ConfirmationModal
        isOpen={isResetConfirmOpen}
        title={t('songAdmin.resetCatalogTitle')}
        message={t('songAdmin.resetCatalogMsg')}
        confirmText={t('songAdmin.resetCatalogConfirm')}
        cancelText={t('common.cancel')}
        isDangerous={true}
        onConfirm={() => {
          resetCatalogToDefault();
          setIsResetConfirmOpen(false);
        }}
        onCancel={() => setIsResetConfirmOpen(false)}
      />
    </div>
  );
};
