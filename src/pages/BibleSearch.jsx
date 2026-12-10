import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, Book, ArrowRight, Filter, Sparkles, X, AlertCircle } from 'lucide-react';
import { bibleService } from '../services/bibleService';
import { BIBLE_BOOKS } from '../data/sampleBibleData';
import { useLanguage } from '../context/LanguageContext';

export const BibleSearch = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { language, isEnglish, t, currentLangConfig } = useLanguage();

  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [testamentFilter, setTestamentFilter] = useState('ALL');
  const [bookFilter, setBookFilter] = useState('ALL');

  const [results, setResults] = useState([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  // Suggested quick search terms
  const suggestions = isEnglish
    ? [
        { label: 'John 3:16', q: 'John 3:16' },
        { label: 'Psalm 23', q: 'Psalm 23' },
        { label: 'Love', q: 'love' },
        { label: 'Peace', q: 'peace' },
        { label: 'Light', q: 'light' },
        { label: 'Shepherd', q: 'shepherd' },
        { label: 'Faith', q: 'faith' },
      ]
    : [
        { label: 'યોહાન ૩:૧૬', q: 'યોહાન 3:16' },
        { label: 'ગીતશાસ્ત્ર ૨૩', q: 'ગીતશાસ્ત્ર 23' },
        { label: 'પ્રેમ (Love)', q: 'પ્રેમ' },
        { label: 'શાંતિ (Peace)', q: 'શાંતિ' },
        { label: 'અજવાળું (Light)', q: 'અજવાળું' },
        { label: 'પાળક (Shepherd)', q: 'પાળક' },
        { label: 'વિશ્વાસ (Faith)', q: 'વિશ્વાસ' },
      ];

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
          <Search className="w-3.5 h-3.5 text-gold" />
          <span>{isEnglish ? 'Search Scripture & References' : 'બાઇબલ કલમો અને સંદર્ભ શોધો'}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-forest-deep dark:text-ivory">
          {isEnglish ? 'Scripture Search' : 'શાસ્ત્ર શોધ (Bible Search)'}
        </h1>
        <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-400">
          {isEnglish
            ? 'Search by English keywords, verse references (e.g. John 3:16), or spiritual concepts.'
            : 'ગુજરાતી શબ્દો, સંદર્ભો (દા.ત. યોહાન 3:16) અથવા વિષયો દ્વારા શોધો.'}
        </p>
      </div>

      {/* Search Input Form */}
      <form onSubmit={handleSearchSubmit} className="mb-6 space-y-4">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isEnglish
                ? 'Search any word or verse (e.g. love, peace, John 3:16)...'
                : 'કોઈપણ શબ્દ કે કલમ શોધો (દા.ત. પ્રેમ, શાંતિ, યોહાન 3:16)...'
            }
            className="w-full pl-12 pr-12 py-3.5 sm:py-4 rounded-2xl border-2 border-stone-200/70 dark:border-darkBg-border bg-white dark:bg-darkBg-card text-vachanText-main dark:text-white placeholder:text-vachanText-muted text-base shadow-card focus:outline-none focus:border-forest dark:focus:border-gold transition-colors"
          />
          <Search className="w-5 h-5 text-gold absolute left-4 top-1/2 -translate-y-1/2" />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setResults([]);
                setSearched(false);
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-vachanText-muted hover:text-vachanText-main"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Filters Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs bg-slate-50 dark:bg-darkBg p-3 rounded-2xl border border-stone-200/70 dark:border-darkBg-border">
          {/* Testament Filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-vachanText-secondary dark:text-gray-400 font-bold">
              {isEnglish ? 'Testament:' : 'કરાર:'}
            </span>
            {[
              { id: 'ALL', label: isEnglish ? 'All' : 'બધાં' },
              { id: 'OT', label: isEnglish ? 'Old Testament' : 'જૂનો કરાર' },
              { id: 'NT', label: isEnglish ? 'New Testament' : 'નવો કરાર' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTestamentFilter(t.id);
                  if (query) performSearch(query, t.id, bookFilter);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  testamentFilter === t.id
                    ? 'bg-forest text-ivory dark:bg-forest-light dark:text-ivory shadow-soft'
                    : 'bg-white dark:bg-darkBg-card text-vachanText-body dark:text-gray-300 hover:bg-slate-200 border border-stone-200/70 dark:border-darkBg-border'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Book Filter */}
          <div className="flex items-center gap-2 w-full sm:w-auto min-w-0">
            <span className="text-vachanText-secondary dark:text-gray-400 font-bold shrink-0">
              {isEnglish ? 'Book:' : 'પુસ્તક:'}
            </span>
            <select
              value={bookFilter}
              onChange={(e) => {
                setBookFilter(e.target.value);
                if (query) performSearch(query, testamentFilter, e.target.value);
              }}
              className="flex-1 sm:flex-initial min-w-0 max-w-full px-3 py-2 sm:py-1.5 rounded-xl border border-stone-200/70 dark:border-darkBg-border bg-white dark:bg-darkBg-card text-vachanText-main dark:text-gray-200 text-sm sm:text-xs font-bold focus:outline-none"
            >
              <option value="ALL">{isEnglish ? 'All Books (66)' : 'સર્વ પુસ્તકો (All)'}</option>
              {BIBLE_BOOKS.map((b) => (
                <option key={b.id} value={b.id}>
                  {isEnglish ? b.englishName : b.name} ({b.testament})
                </option>
              ))}
            </select>
          </div>
        </div>
      </form>

      {/* Suggested Searches */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        <span className="text-xs text-vachanText-muted dark:text-gray-400 flex items-center gap-1 font-bold">
          <Sparkles className="w-3.5 h-3.5 text-gold" />
          <span>{isEnglish ? 'Quick Searches:' : 'ઝડપી શોધ:'}</span>
        </span>
        {suggestions.map((s, idx) => (
          <button
            key={idx}
            onClick={() => handleSelectSuggestion(s.q)}
            className="px-3 py-1 rounded-full bg-white dark:bg-darkBg-card border border-stone-200/80 dark:border-darkBg-border text-xs font-semibold text-forest dark:text-gold hover:border-gold hover:bg-gold/10 transition-colors shadow-2xs"
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Results Section */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="text-center py-16 space-y-3">
            <div className="w-9 h-9 border-3 border-forest dark:border-gold border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-sm font-bold text-vachanText-secondary">
              {isEnglish ? 'Searching Scripture...' : 'શોધી રહ્યું છે...'}
            </p>
          </div>
        ) : searched && results.length === 0 ? (
          <div className="text-center py-16 px-4 rounded-3xl bg-white dark:bg-darkBg-card border border-stone-200/70 dark:border-darkBg-border space-y-3 shadow-soft">
            <AlertCircle className="w-10 h-10 text-vachanText-muted mx-auto" />
            <h3 className="text-lg font-bold text-forest-deep dark:text-ivory">
              {isEnglish ? 'No results found' : 'કોઈ પરિણામ મળ્યું નથી'}
            </h3>
            <p className="text-xs sm:text-sm text-vachanText-body dark:text-gray-400 max-w-md mx-auto">
              {isEnglish
                ? `No verses found for "${query}". Please check spelling or try common words like love, peace, faith, or John.`
                : `"${query}" માટે કોઈ કલમ મળી નથી. કૃપા કરીને જોડણી ચકાસો અથવા સામાન્ય શબ્દો (જેમ કે પ્રેમ, શાંતિ, યોહાન) થી શોધો.`}
            </p>
          </div>
        ) : (
          <>
            {searched && (
              <div className="flex items-center justify-between text-xs text-vachanText-secondary dark:text-gray-400 pb-2 border-b border-stone-200/70 dark:border-darkBg-border">
                <span>
                  <strong>{total}</strong> {isEnglish ? 'results found' : 'પરિણામો મળ્યાં'}
                </span>
                <span>
                  {isEnglish ? 'Translation: ' : 'અનુવાદ: '}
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
                      onClick={() => navigate(`/read/${r.bookId}/${r.chapter}`)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-forest dark:text-gold group-hover:underline"
                    >
                      <span>{isEnglish ? 'Open Chapter' : 'અધ્યાય ખોલો'}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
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
