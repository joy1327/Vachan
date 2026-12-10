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

  const [activeTab, setActiveTab] = useState('songs'); // 'songs' | 'categories'
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [visibleLimit, setVisibleLimit] = useState(50);

  // Editor modal states
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingSong, setEditingSong] = useState(null);

  // Confirm modals
  const [songToDelete, setSongToDelete] = useState(null);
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
    addToast('ગીત સંગ્રહ JSON ફાઇલ તરીકે ડાઉનલોડ થયો', 'success');
  };

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!newCatName.trim()) {
      addToast('કૃપા કરીને શ્રેણીનું ગુજરાતી નામ લખો', 'error');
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
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>ગીત સંગ્રહ પર પાછા જાઓ</span>
          </Link>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-forest-deep dark:text-ivory">
              ગીત સંગ્રહ સંચાલક પેનલ
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-gold/15 text-gold-dark dark:text-gold text-xs font-sans font-bold border border-gold/30">
              Admin
            </span>
          </div>
          <p className="text-xs sm:text-sm text-vachanText-secondary dark:text-gray-400">
            ગુજરાતી ખ્રિસ્તી ગીતો ઉમેરો, સંપાદિત કરો, ઓડિયો અને થંબનેલ અપલોડ કરો અને શ્રેણીઓનું સંચાલન કરો.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={handleExportCatalog}
            className="px-4 py-2.5 rounded-xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border text-xs font-bold text-forest-deep dark:text-gray-200 hover:border-gold flex items-center gap-1.5 shadow-2xs"
          >
            <Download className="w-4 h-4 text-gold" />
            <span>નિકાસ (Export)</span>
          </button>

          <button
            onClick={() => setIsResetConfirmOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border text-xs font-bold text-vachanText-secondary dark:text-gray-300 hover:text-rose-600 hover:border-rose-300 flex items-center gap-1.5 shadow-2xs"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>મૂળ યાદી રીસેટ</span>
          </button>

          <button
            onClick={handleOpenCreate}
            className="px-5 py-2.5 rounded-xl bg-forest hover:bg-forest-light text-ivory text-xs sm:text-sm font-bold flex items-center gap-2 shadow-sm border border-gold/30 transition-all"
          >
            <Plus className="w-4 h-4 text-gold" />
            <span>નવું ગીત ઉમેરો</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'કુલ ખ્રિસ્તી ગીતો', value: stats.total, icon: Music },
          { label: 'ગીત શ્રેણીઓ', value: stats.categories, icon: Tags },
          { label: 'ઓડિયો ટ્રેક્સ', value: stats.withAudio, icon: FileAudio },
          { label: 'કસ્ટમ થંબનેલ', value: stats.withThumb, icon: ImageIcon },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-xs flex items-center gap-3.5"
            >
              <div className="w-10 h-10 rounded-xl bg-forest/10 dark:bg-darkBg text-forest dark:text-gold flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl font-extrabold font-sans text-forest-deep dark:text-ivory leading-none">
                  {stat.value}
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
        <ShieldCheck className="w-5 h-5 text-gold shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-forest-deep dark:text-gold">માર્ગદર્શિકા:</strong> આ સંગ્રહમાં ફક્ત શુદ્ધ ગુજરાતી ખ્રિસ્તી ગીતો (આરાધના, સ્તુતિ, પ્રાર્થના, સ્તોત્રો, નાતાલ અને ઈસ્ટર ગીતો) જ ઉમેરવામાં આવે છે. અપલોડ કરેલ ઓડિયો અને છબીઓ તમારા બ્રાઉઝરનાં સુરક્ષિત IndexedDB અને LocalStorage માં સંગ્રહિત થાય છે.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-stone-200/80 dark:border-darkBg-border pb-4">
        <button
          onClick={() => setActiveTab('songs')}
          className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
            activeTab === 'songs'
              ? 'bg-forest text-ivory dark:bg-forest-light shadow-soft'
              : 'bg-white dark:bg-darkBg text-vachanText-body dark:text-gray-300 border border-stone-200/80 dark:border-darkBg-border'
          }`}
        >
          <Music className="w-4 h-4 text-gold" />
          <span>ગીતોનું સંચાલન ({songs.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('categories')}
          className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
            activeTab === 'categories'
              ? 'bg-forest text-ivory dark:bg-forest-light shadow-soft'
              : 'bg-white dark:bg-darkBg text-vachanText-body dark:text-gray-300 border border-stone-200/80 dark:border-darkBg-border'
          }`}
        >
          <Tags className="w-4 h-4 text-gold" />
          <span>શ્રેણીઓનું સંચાલન ({categories.length})</span>
        </button>
      </div>

      {/* TAB 1: MANAGE SONGS */}
      {activeTab === 'songs' && (
        <div className="space-y-5">
          {/* Filter Row */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-vachanText-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ગીત શોધો..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200/80 dark:border-darkBg-border bg-white dark:bg-darkBg-card text-sm text-forest-deep dark:text-white focus:outline-none focus:ring-2 focus:ring-gold/60"
              />
            </div>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="sm:w-64 px-3.5 py-2.5 rounded-xl border border-stone-200/80 dark:border-darkBg-border bg-white dark:bg-darkBg-card text-sm font-semibold text-forest-deep dark:text-white focus:outline-none focus:ring-2 focus:ring-gold/60"
            >
              <option value="all">બધી શ્રેણીઓ ({songs.length})</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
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
              title="કોઈ ગીત મળ્યું નથી"
              description="ફિલ્ટર બદલો અથવા નવું ગુજરાતી ખ્રિસ્તી ગીત ઉમેરો."
              actionText="નવું ગીત ઉમેરો"
              onAction={handleOpenCreate}
            />
          ) : (
            <>
              <div className="text-xs text-vachanText-secondary dark:text-gray-400 px-1">
                કુલ <strong className="font-sans text-forest-deep dark:text-gold">{filteredSongs.length}</strong> ગીતો (દર્શિત: {visibleAdminSongs.length})
              </div>
              <div className="space-y-3">
                {visibleAdminSongs.map((song) => {
                  const cat = getCategoryById(song.category);
                  const hasAudio = Boolean(song.audioMediaId || song.audioUrl);
                  const hasThumb = Boolean(song.thumbnailMediaId || song.thumbnailUrl);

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
                            <span className="text-[11px] font-bold bg-stone-100 dark:bg-darkBg text-forest-deep dark:text-gray-300 px-2.5 py-0.5 rounded-md">
                              {cat?.name}
                            </span>
                            {hasAudio && (
                              <span className="text-[10px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded-md inline-flex items-center gap-1">
                                <FileAudio className="w-3 h-3" /> ઓડિયો અપલોડ
                              </span>
                            )}
                            {hasThumb && (
                              <span className="text-[10px] font-bold bg-sky-500/15 text-sky-700 dark:text-sky-300 px-2 py-0.5 rounded-md inline-flex items-center gap-1">
                                <ImageIcon className="w-3 h-3" /> છબી
                              </span>
                            )}
                          </div>
                          <h3 className="text-base font-bold text-forest-deep dark:text-ivory truncate">
                            {song.title}
                          </h3>
                          {song.englishTitle && (
                            <p className="text-xs font-sans text-vachanText-muted dark:text-gray-400 truncate">
                              {song.englishTitle}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Row Actions */}
                      <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                        <Link
                          to={`/songs/${song.id}`}
                          className="px-3 py-2 rounded-xl bg-stone-100 dark:bg-darkBg hover:bg-stone-200 dark:hover:bg-darkBg-surface text-xs font-bold text-forest-deep dark:text-gray-200 flex items-center gap-1.5 transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>જુઓ</span>
                        </Link>

                        <button
                          onClick={() => handleOpenEdit(song)}
                          className="px-3 py-2 rounded-xl bg-forest/10 dark:bg-darkBg hover:bg-forest hover:text-ivory text-xs font-bold text-forest dark:text-gold flex items-center gap-1.5 transition-colors"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>સંપાદિત</span>
                        </button>

                        <button
                          onClick={() => setSongToDelete(song)}
                          className="px-3 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-600 hover:text-white text-xs font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1.5 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>દૂર કરો</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
              {visibleLimit < filteredSongs.length && (
                <div className="text-center pt-2">
                  <button
                    onClick={() => setVisibleLimit((prev) => prev + 50)}
                    className="px-6 py-2.5 rounded-xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border hover:border-gold text-xs sm:text-sm font-bold text-forest-deep dark:text-gold shadow-2xs transition-all"
                  >
                    વધુ ગીતો બતાવો ({filteredSongs.length - visibleLimit} બાકી)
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
            onSubmit={handleAddCategory}
            className="lg:col-span-5 p-6 rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border shadow-xs space-y-4 h-fit"
          >
            <div className="flex items-center gap-2.5 pb-3 border-b border-stone-100 dark:border-darkBg-border">
              <FolderPlus className="w-5 h-5 text-gold" />
              <h2 className="text-base font-bold text-forest-deep dark:text-ivory">
                નવી ખ્રિસ્તી ગીત શ્રેણી ઉમેરો
              </h2>
            </div>

            <div>
              <label className="block text-xs font-bold text-forest-deep dark:text-gray-200 mb-1.5">
                શ્રેણીનું ગુજરાતી નામ <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                placeholder="દા.ત. યુવા આરાધના ગીતો"
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200/80 dark:border-darkBg-border bg-stone-50 dark:bg-darkBg text-sm text-forest-deep dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-forest-deep dark:text-gray-200 mb-1.5">
                અંગ્રેજી નામ (વૈકલ્પિક)
              </label>
              <input
                type="text"
                value={newCatEnglish}
                onChange={(e) => setNewCatEnglish(e.target.value)}
                placeholder="e.g. Youth Worship Songs"
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200/80 dark:border-darkBg-border bg-stone-50 dark:bg-darkBg text-sm font-sans text-forest-deep dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-forest-deep dark:text-gray-200 mb-1.5">
                ટૂંકું વર્ણન
              </label>
              <input
                type="text"
                value={newCatDesc}
                onChange={(e) => setNewCatDesc(e.target.value)}
                placeholder="આ શ્રેણીનાં ગીતો વિશે માહિતી..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200/80 dark:border-darkBg-border bg-stone-50 dark:bg-darkBg text-sm text-forest-deep dark:text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-forest hover:bg-forest-light text-ivory text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <Plus className="w-4 h-4 text-gold" />
              <span>શ્રેણી ઉમેરો</span>
            </button>
          </form>

          {/* Existing Categories List */}
          <div className="lg:col-span-7 space-y-3">
            {categories.map((cat) => {
              const count = songs.filter((s) => s.category === cat.id).length;
              const isEditing = editingCatId === cat.id;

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
                        className="px-3 py-1.5 rounded-lg border border-gold bg-stone-50 dark:bg-darkBg text-sm font-bold text-forest-deep dark:text-white"
                      />
                      <input
                        type="text"
                        value={editCatEnglish}
                        onChange={(e) => setEditCatEnglish(e.target.value)}
                        placeholder="English Name"
                        className="px-3 py-1.5 rounded-lg border border-stone-200 dark:border-darkBg-border bg-stone-50 dark:bg-darkBg text-xs font-sans text-forest-deep dark:text-white"
                      />
                    </div>
                  ) : (
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-forest-deep dark:text-ivory">
                          {cat.name}
                        </h3>
                        <span className="text-xs font-sans font-bold px-2 py-0.5 rounded-full bg-gold/15 text-gold-dark dark:text-gold">
                          {count} ગીતો
                        </span>
                      </div>
                      {cat.englishName && (
                        <p className="text-xs font-sans text-vachanText-muted dark:text-gray-400">
                          {cat.englishName}
                        </p>
                      )}
                      {cat.description && (
                        <p className="text-xs text-vachanText-secondary dark:text-gray-400">
                          {cat.description}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="flex items-center gap-2 shrink-0">
                    {isEditing ? (
                      <>
                        <button
                          onClick={() => handleSaveCategoryEdit(cat.id)}
                          className="p-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700"
                          title="સાચવો"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setEditingCatId(null)}
                          className="p-2 rounded-xl bg-stone-100 dark:bg-darkBg text-vachanText-secondary"
                          title="રદ કરો"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => {
                            setEditingCatId(cat.id);
                            setEditCatName(cat.name);
                            setEditCatEnglish(cat.englishName || '');
                          }}
                          className="px-3 py-1.5 rounded-xl bg-stone-100 dark:bg-darkBg hover:bg-stone-200 text-xs font-bold text-forest-deep dark:text-gray-200"
                        >
                          સંપાદિત
                        </button>
                        <button
                          onClick={() => deleteCategory(cat.id)}
                          disabled={count > 0}
                          title={count > 0 ? 'આ શ્રેણીમાં ગીતો છે' : 'શ્રેણી દૂર કરો'}
                          className="px-3 py-1.5 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-600 hover:text-white disabled:opacity-35 disabled:pointer-events-none text-xs font-bold transition-colors"
                        >
                          દૂર કરો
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
        title="ગીત કાયમી દૂર કરવું છે?"
        message={`શું તમે ખરેખર "${songToDelete?.title}" ગીત અને તેનો અપલોડ કરેલ ઓડિયો/થંબનેલ સંગ્રહમાંથી દૂર કરવા માંગો છો?`}
        confirmText="હા, દૂર કરો"
        cancelText="રદ કરો"
        isDangerous={true}
        onConfirm={async () => {
          if (songToDelete) await deleteSong(songToDelete.id);
          setSongToDelete(null);
        }}
        onCancel={() => setSongToDelete(null)}
      />

      {/* Reset Catalog Confirmation Modal */}
      <ConfirmationModal
        isOpen={isResetConfirmOpen}
        title="મૂળ ભજન સંગ્રહ પુનઃસ્થાપિત કરવો છે?"
        message="આ કરવાથી બધાં કસ્ટમ ફેરફારો દૂર થઈ જશે અને મૂળ ૪૪૧ ભજન સંગ્રહ ગીતો પુનઃસ્થાપિત થશે."
        confirmText="હા, રીસેટ કરો"
        cancelText="રદ કરો"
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
