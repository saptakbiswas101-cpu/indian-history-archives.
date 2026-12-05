import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';
import type { DynastyCollectionGroup, RegionId } from '../types/archive';

const COLLECTION_GROUPS: ('All' | DynastyCollectionGroup)[] = [
  'All',
  'Ancient',
  'Early Medieval',
  'Northeast India',
  'Medieval and Early Modern',
];

export function DynastiesDirectoryView() {
  const { snapshot, navigate } = useArchive();
  const [groupFilter, setGroupFilter] = useState<'All' | DynastyCollectionGroup>('All');
  const [regionFilter, setRegionFilter] = useState<'all' | RegionId>('all');
  const [query, setQuery] = useState('');

  const publishedDynasties = useMemo(
    () => snapshot.dynasties.filter((d) => d.status === 'Published'),
    [snapshot.dynasties]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publishedDynasties.filter((d) => {
      if (groupFilter !== 'All' && d.collectionGroup !== groupFilter) return false;
      if (regionFilter !== 'all' && !d.regionIds.includes(regionFilter)) return false;
      if (
        q &&
        !`${d.name} ${d.founder} ${d.capitals.join(' ')} ${d.summary}`.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [publishedDynasties, groupFilter, regionFilter, query]);

  const groupsToRender: DynastyCollectionGroup[] =
    groupFilter === 'All'
      ? ['Ancient', 'Early Medieval', 'Northeast India', 'Medieval and Early Modern']
      : [groupFilter];

  const getChapterCount = (dynastyId: string) =>
    snapshot.chapters.filter((c) => c.status === 'Published' && c.dynastyId === dynastyId).length;

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-14">
      <header className="border-b border-[#26211B] pb-8">
        <p className="font-mono text-xs tracking-[0.18em] text-[#C8A252]">
          DYNASTIES & KINGDOMS CATALOGUE
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl text-[#F2ECE1]">
          Sovereign Polities Across Indian History
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#CFC6B6]">
          An initial scholarly catalogue spanning northern, peninsular, Deccan, western, eastern,
          and northeastern Indian kingdoms—architected as an expandable historical register rather
          than an exhaustive closed list.
        </p>

        {/* Controls */}
        <div className="mt-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {COLLECTION_GROUPS.map((grp) => (
              <button
                key={grp}
                type="button"
                onClick={() => setGroupFilter(grp)}
                className={`px-3.5 py-2 text-xs transition-colors whitespace-nowrap ${
                  groupFilter === grp
                    ? 'border border-[#5C4B2C] bg-[#211C16] text-[#DFC07A]'
                    : 'border border-[#26211B] bg-[#13110F] text-[#A69C8E] hover:text-[#F2ECE1]'
                }`}
              >
                {grp}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              aria-label="Filter by historical region"
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value as 'all' | RegionId)}
              className="border border-[#2B2620] bg-[#141210] px-3 py-2 text-xs text-[#CFC6B6] focus:border-[#C8A252] focus:outline-none"
            >
              <option value="all">All Regions</option>
              {snapshot.regions.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>

            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9C9284]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter dynasty, founder, capital..."
                className="w-60 border border-[#2B2620] bg-[#141210] py-2 pl-9 pr-3 text-xs text-[#F2ECE1] placeholder-[#7D7468] focus:border-[#C8A252] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Grouped Directory */}
      <div className="mt-12 space-y-14">
        {filtered.length === 0 ? (
          <div className="border border-[#26211B] bg-[#13110F] p-12 text-center">
            <p className="font-display text-2xl text-[#F2ECE1]">No Matching Polities</p>
            <p className="mt-2 text-sm text-[#9C9284]">
              Adjust your collection, region, or keyword filters to view catalogued dynasties.
            </p>
          </div>
        ) : (
          groupsToRender.map((grp) => {
            const items = filtered.filter((d) => d.collectionGroup === grp);
            if (items.length === 0) return null;
            return (
              <section key={grp}>
                <div className="flex items-baseline justify-between border-b border-[#26211B] pb-3">
                  <h2 className="font-display text-3xl text-[#F2ECE1]">{grp}</h2>
                  <span className="font-mono text-xs text-[#9C9284]">
                    {items.length} catalogued {items.length === 1 ? 'polity' : 'polities'}
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((dynasty) => {
                    const chCount = getChapterCount(dynasty.id);
                    return (
                      <button
                        key={dynasty.id}
                        type="button"
                        onClick={() => navigate(`/dynasties/${dynasty.id}`)}
                        className="group flex flex-col justify-between border border-[#26211B] bg-[#13110F] p-6 text-left hover:border-[#5C4B2C] transition-colors"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs text-[#9C9284]">
                            <span className="font-mono text-[#C8A252]">
                              {dynasty.chronologyLabel}
                            </span>
                            {dynasty.featured && (
                              <span className="text-[11px] text-[#DFC07A]">Full Monograph</span>
                            )}
                          </div>
                          <h3 className="mt-2 font-display text-2xl text-[#F2ECE1] group-hover:text-[#DFC07A] transition-colors">
                            {dynasty.name}
                          </h3>
                          <p className="mt-1 text-xs text-[#9C9284]">
                            Founder: {dynasty.founder}
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-[#A69C8E] line-clamp-3">
                            {dynasty.summary}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-[#221E19] pt-3.5 text-xs text-[#9C9284]">
                          <span className="font-mono">
                            {chCount > 0 ? `${chCount} Published Chapters` : 'Archival Profile'}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#C8A252]">
                            Inspect <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })
        )}
      </div>
    </div>
  );
}
