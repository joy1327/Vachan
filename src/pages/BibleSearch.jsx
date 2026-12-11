import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, ArrowRight, Sparkles, X } from 'lucide-react';
import { bibleService } from '../services/bibleService';
import { BIBLE_BOOKS } from '../data/sampleBibleData';
import { useLanguage } from '../context/LanguageContext';
import { SkeletonLoader } from '../components/common/SkeletonLoader';
import { EmptyState } from '../components/common/EmptyState';

export const BibleSearch = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { language, isEnglish, t, currentLangConfig, formatNumber } = useLanguage();

  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [testamentFilter, setTestamentFilter] = useState('ALL');
  const [bookFilter, setBookFilter] = useState('ALL');

  const [results, setResults] = useState([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  // Suggested quick search terms
  const rawSuggestions = t('search.suggestions');
  const suggestions = Array.isArray(rawSuggestions) ? rawSuggestions : [];

  // Perform search
  const performSearch = async (searchTerm, testament = testamentFilter, bookId = bookFilter) => {
    if (!searchTerm || !searchTerm.trim()) {
      setResults([]);
      setTotal(0);
      setSearched(false);
      return;
    }

    setIsLoading(true);
    setSearched(true);

    try {
      const res = await bibleService.searchVerses(
        searchTerm,
        {
          testament,
          bookId: bookId !== 'ALL' ? bookId : null,
        },
        language
      );
      setResults(res.results || []);
      setTotal(res.total || 0);
    } catch (err) {
      setResults([]);
      setTotal(0);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (query.trim()) {
      performSearch(query.trim());
    } else if (initialQuery) {
      performSearch(initialQuery);
    }
  }, [language]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setSearchParams({ q: query.trim() });
      performSearch(query.trim());
    }
  };

  const handleSelectSuggestion = (suggestedQ) => {
    setQuery(suggestedQ);
    setSearchParams({ q: suggestedQ });
    performSearch(suggestedQ);
  };

  // Helper to highlight matching terms safely
  const highlightMatches = (text, keyword) => {
    if (!keyword || !keyword.trim()) return text;
    const cleanWord = keyword.trim();
    const escaped = cleanWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
    return parts.map((part, i) =>
      part.toLowerCase() === cleanWord.toLowerCase() ? (
        <mark key={i} className="bg-gold/30 text-forest-deep dark:text-gold dark:bg-gold/20 font-bold px-1 rounded">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 font-gujarati animate-fade-in pb-28">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest/10 dark:bg-darkBg text-forest dark:text-gold text-xs font-bold border border-forest/10">
          <Search className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
          <span>{t('search.badge')}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-forest-deep dark:text-ivory">
          {t('search.title')}
        </h1>
        <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-400">
          {t('search.subtitle')}
        </p>
      </div>

      {/* Search Input Form */}
      <form onSubmit={handleSearchSubmit} className="mb-6 space-y-4">
        <div className="relative flex items-center gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label={t('search.inputLabel')}
              placeholder={t('search.placeholder')}
              className="w-full pl-12 pr-11 py-3.5 sm:py-4 rounded-2xl border-2 border-stone-200/70 dark:border-darkBg-border bg-white dark:bg-darkBg-card text-vachanText-main dark:text-white placeholder:text-vachanText-muted text-base shadow-card focus:border-forest dark:focus:border-gold transition-colors"
            />
            <Search className="w-5 h-5 text-gold absolute left-4 top-1/2 -translate-y-1/2" aria-hidden="true" />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setResults([]);
                  setSearched(false);
                }}
                aria-label={t('common.clearSearch')}
                title={t('common.clearSearch')}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-lg text-vachanText-muted hover:text-vachanText-main dark:hover:text-white"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            )}
          </div>
          <button
            type="submit"
            className="px-5 py-3.5 sm:py-4 min-h-[48px] rounded-2xl bg-forest dark:bg-forest-light text-ivory font-bold text-sm hover:brightness-110 transition-all shadow-sm border border-gold/30 flex-shrink-0"
          >
            {t('common.search')}
          </button>
        </div>

        {/* Filters Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs bg-slate-50 dark:bg-darkBg p-3 rounded-2xl border border-stone-200/70 dark:border-darkBg-border">
          {/* Testament Filter */}
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={t('search.filterTestamentLabel')}>
            <span className="text-vachanText-secondary dark:text-darkBg-muted font-bold">
              {t('search.testamentLabel')}
            </span>
            {[
              { id: 'ALL', label: t('common.all') },
              { id: 'OT', label: t('bible.ot') },
              { id: 'NT', label: t('bible.nt') },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={testamentFilter === item.id}
                onClick={() => {
                  setTestamentFilter(item.id);
                  if (query) performSearch(query, item.id, bookFilter);
                }}
                className={`px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-bold transition-all ${
                  testamentFilter === item.id
                    ? 'bg-forest text-ivory dark:bg-forest-light dark:text-ivory shadow-soft'
                    : 'bg-white dark:bg-darkBg-card text-vachanText-body dark:text-gray-300 hover:bg-slate-200 dark:hover:bg-darkBg-hover border border-stone-200/70 dark:border-darkBg-border'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Book Filter */}
          <div className="flex items-center gap-2 w-full sm:w-auto min-w-0">
            <label htmlFor="search-book-filter" className="text-vachanText-secondary dark:text-darkBg-muted font-bold shrink-0">
              {t('search.bookLabel')}
            </label>
            <select
              id="search-book-filter"
              value={bookFilter}
              onChange={(e) => {
                setBookFilter(e.target.value);
                if (query) performSearch(query, testamentFilter, e.target.value);
              }}
              className="flex-1 sm:flex-initial min-w-0 max-w-full px-3 py-2 min-h-[38px] rounded-xl border border-stone-200/70 dark:border-darkBg-border bg-white dark:bg-darkBg-card text-vachanText-main dark:text-gray-200 text-base sm:text-xs font-bold"
            >
              <option value="ALL">{t('search.allBooksOption')}</option>
              {BIBLE_BOOKS.map((b) => (
                <option key={b.id} value={b.id}>
                  {isEnglish ? b.englishName : b.name} ({b.testament === 'OT' ? t('bible.ot') : t('bible.nt')})
                </option>
              ))}
            </select>
          </div>
        </div>
      </form>

      {/* Suggested Searches */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        <span className="text-xs text-vachanText-secondary dark:text-darkBg-muted flex items-center gap-1 font-bold">
          <Sparkles className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
          <span>{t('search.quickSearches')}</span>
        </span>
        {suggestions.map((s, idx) => (
          <button
            type="button"
            key={idx}
            onClick={() => handleSelectSuggestion(s.q)}
            className="px-3 py-1.5 min-h-[34px] rounded-full bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border text-xs font-semibold text-forest dark:text-gold hover:border-gold hover:bg-gold/10 transition-colors shadow-2xs"
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Results Section */}
      <div className="space-y-4">
        {isLoading ? (
          <SkeletonLoader count={5} />
        ) : searched && results.length === 0 ? (
          <EmptyState
            icon={Search}
            title={t('common.noResultsFound')}
            description={t('search.noResultsDesc', { query })}
            actionText={t('common.clearSearch')}
            onAction={() => {
              setQuery('');
              setResults([]);
              setSearched(false);
            }}
          />
        ) : (
          <>
            {searched && (
              <div className="flex items-center justify-between text-xs text-vachanText-secondary dark:text-gray-400 pb-2 border-b border-stone-200/70 dark:border-darkBg-border">
                <span>
                  <strong>{formatNumber(total)}</strong> {t('search.resultsFound')}
                </span>
                <span>
                  {t('reader.translationLabel')}{' '}
                  <strong className="text-forest dark:text-gold">{currentLangConfig.bibleVersion.name}</strong>
                </span>
              </div>
            )}

            <div className="space-y-3.5">
              {results.map((r, i) => (
                <div
                  key={i}
                  className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border hover:border-gold shadow-card hover:shadow-soft-lg transition-all group"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold text-forest dark:text-gold font-sans bg-forest/10 dark:bg-darkBg px-3 py-1 rounded-lg border border-forest/10">
                      {r.reference}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate(`/read/${r.bookId}/${r.chapter}`)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-forest dark:text-gold group-hover:underline"
                    >
                      <span>{t('search.openChapter')}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                    </button>
                  </div>
                  <p className="text-sm sm:text-base text-vachanText-main dark:text-gray-100 leading-relaxed font-gujarati">
                    {highlightMatches(r.text, query)}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
