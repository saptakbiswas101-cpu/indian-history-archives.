import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';
import { archiveApi, type SearchResultItem } from '../services/archiveApi';

const ENTITY_FILTERS: ('All' | SearchResultItem['entityType'])[] = [
  'All',
  'Dynasty',
  'Historical Figure',
  'Chapter',
  'Event',
  'Place',
  'Source',
];

const SUGGESTED_QUERIES = [
  'Kalinga War',
  'Lachit Borphukan',
  'Uttaramerur',
  'Ashtapradhan',
  'Prayaga Prashasti',
  'Talikota',
];

export function GlobalSearchModal() {
  const { searchOpen, setSearchOpen, snapshot, navigate } = useArchive();
  const [query, setQuery] = useState('');
  const [entityFilter, setEntityFilter] =
    useState<'All' | SearchResultItem['entityType']>('All');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  const results = useMemo(() => {
    const raw = archiveApi.searchPublished(snapshot, query);
    if (entityFilter === 'All') return raw;
    return raw.filter((item) => item.entityType === entityFilter);
  }, [snapshot, query, entityFilter]);

  if (!searchOpen) return null;

  const handleSelect = (route: string) => {
    setSearchOpen(false);
    navigate(route);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 px-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search Indian History Archives"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full max-w-3xl border border-[#352E26] bg-[#141210] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#2B2620] px-5 py-4">
          <Search className="h-5 w-5 shrink-0 text-[#C8A252]" strokeWidth={1.5} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dynasties, rulers, battles, chapters, places, or primary sources..."
            className="w-full bg-transparent text-base text-[#F2ECE1] placeholder-[#7D7468] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs text-[#9C9284] hover:text-[#F2ECE1] whitespace-nowrap shrink-0"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="p-1.5 text-[#9C9284] hover:text-[#F2ECE1] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto border-b border-[#2B2620] px-5 py-2.5">
          {ENTITY_FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setEntityFilter(cat)}
              className={`px-3 py-1 text-xs transition-colors whitespace-nowrap shrink-0 ${
                entityFilter === cat
                  ? 'bg-[#26211B] text-[#DFC07A] border border-[#5C4B2C]'
                  : 'text-[#9C9284] hover:text-[#F2ECE1] border border-transparent'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="max-h-[60vh] overflow-y-auto px-5 py-4">
          {!query.trim() ? (
            <div className="space-y-4 py-2">
              <p className="text-xs text-[#9C9284]">
                Search across published dynasties, historical figures, annotated chapters, battles,
                epigraphic sites, and verified primary sources.
              </p>
              <div>
                <p className="mb-2 text-xs text-[#7D7468]">Suggested archival inquiries</p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_QUERIES.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="border border-[#2B2620] bg-[#191613] px-3 py-1.5 text-xs text-[#CFC6B6] hover:border-[#5C4B2C] hover:text-[#DFC07A] transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
              <div className="border-t border-[#2B2620] pt-4 flex items-center justify-between">
                <span className="text-xs text-[#9C9284]">
                  Need synthesis across multiple primary sources?
                </span>
                <button
                  type="button"
                  onClick={() => handleSelect('/ask')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C8A252] hover:text-[#DFC07A]"
                >
                  Open Ask the Archives
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-display text-xl text-[#F2ECE1]">No matching archival records</p>
              <p className="mt-1.5 text-sm text-[#9C9284]">
                No published entry matched “{query}” under the selected filter. Try a broader term or
                query Ask the Archives.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#25201B]">
              {results.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(item.route)}
                    className="group flex w-full items-start justify-between gap-4 py-3.5 text-left transition-colors hover:bg-[#1A1714] px-2 -mx-2"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#9C9284]">
                        <span className="text-[#C8A252]">{item.entityType}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.subtitle}</span>
                      </div>
                      <p className="mt-1 font-display text-xl text-[#F2ECE1] group-hover:text-[#DFC07A] transition-colors">
                        {item.title}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#A69C8E]">
                        {item.snippet}
                      </p>
                    </div>
                    <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-[#7D7468] group-hover:text-[#C8A252] transition-colors" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#2B2620] bg-[#100E0D] px-5 py-2.5 text-[11px] text-[#7D7468]">
          <span>Published holdings indexed in real time</span>
          <span className="font-mono">Press Esc to close · / to search</span>
        </div>
      </div>
    </div>
  );
}
