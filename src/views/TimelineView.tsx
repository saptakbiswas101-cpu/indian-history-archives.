import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';
import type { EventCategory, RegionId } from '../types/archive';

interface TimelineEntry {
  id: string;
  yearSort: number;
  dateLabel: string;
  title: string;
  entryType: 'Event' | 'Dynasty Founding' | 'Ruler';
  category?: EventCategory;
  regionIds: RegionId[];
  dynastyIds: string[];
  summary: string;
  route: string;
}

const BENCHMARK_YEARS = [
  { year: -260, label: 'c. 260 BCE (Mauryan Apex)' },
  { year: 130, label: 'c. 130 CE (Kushana & Satavahana)' },
  { year: 400, label: 'c. 400 CE (Gupta Era)' },
  { year: 850, label: 'c. 850 CE (Tripartite & Chola Revival)' },
  { year: 1025, label: '1025 CE (Imperial Chola Peak)' },
  { year: 1350, label: '1350 CE (Ahom, Delhi, Vijayanagara, Bahmani)' },
  { year: 1525, label: '1525 CE (Vijayanagara, Ahom, Koch, Rajput)' },
  { year: 1674, label: '1674 CE (Ahom, Maratha, Mughal, Manipur)' },
  { year: 1810, label: '1810 CE (Sikh, Ahom, Maratha, Colonial)' },
];

function formatYear(y: number): string {
  if (y < 0) return `${Math.abs(y)} BCE`;
  return `${y} CE`;
}

export function TimelineView() {
  const { snapshot, navigate } = useArchive();
  const [regionFilter, setRegionFilter] = useState<'all' | RegionId>('all');
  const [dynastyFilter, setDynastyFilter] = useState<string>('all');
  const [eraMode, setEraMode] = useState<'all' | 'bce' | 'ce'>('all');
  const [benchmarkYear, setBenchmarkYear] = useState<number>(1674);

  const publishedDynasties = useMemo(
    () => snapshot.dynasties.filter((d) => d.status === 'Published'),
    [snapshot.dynasties]
  );

  // Simultaneous coexisting independent polities at the selected benchmark year
  const simultaneousDynasties = useMemo(() => {
    return publishedDynasties.filter(
      (d) => d.startYear <= benchmarkYear && d.endYear >= benchmarkYear
    );
  }, [publishedDynasties, benchmarkYear]);

  const entries = useMemo<TimelineEntry[]>(() => {
    const items: TimelineEntry[] = [];

    for (const ev of snapshot.events.filter((e) => e.status === 'Published')) {
      items.push({
        id: `ev-${ev.id}`,
        yearSort: ev.yearSort,
        dateLabel: ev.dateLabel,
        title: ev.title,
        entryType: 'Event',
        category: ev.category,
        regionIds: ev.regionIds,
        dynastyIds: ev.dynastyIds,
        summary: ev.historicalSignificance,
        route: `/events?event=${ev.id}`,
      });
    }

    for (const d of publishedDynasties) {
      items.push({
        id: `dyn-${d.id}`,
        yearSort: d.startYear,
        dateLabel: d.chronologyLabel,
        title: `${d.name} — Foundation & Era`,
        entryType: 'Dynasty Founding',
        regionIds: d.regionIds,
        dynastyIds: [d.id],
        summary: d.summary,
        route: `/dynasties/${d.id}`,
      });
    }

    return items
      .filter((item) => {
        if (eraMode === 'bce' && item.yearSort >= 0) return false;
        if (eraMode === 'ce' && item.yearSort < 0) return false;
        if (regionFilter !== 'all' && !item.regionIds.includes(regionFilter)) return false;
        if (dynastyFilter !== 'all' && !item.dynastyIds.includes(dynastyFilter)) return false;
        return true;
      })
      .sort((a, b) => a.yearSort - b.yearSort);
  }, [snapshot.events, publishedDynasties, regionFilter, dynastyFilter, eraMode]);

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-14">
      <header className="border-b border-[#26211B] pb-8">
        <p className="font-mono text-xs tracking-[0.18em] text-[#C8A252]">
          CHRONOLOGICAL INSTRUMENT · BCE TO PRESENT
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl text-[#F2ECE1]">
          Interactive Historical Timeline
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#CFC6B6]">
          Examine Indian history across BCE and CE dates without reducing the subcontinent to a
          single linear empire. Select any record to open its full archival dossier.
        </p>
      </header>

      {/* SIMULTANEOUS INDEPENDENT KINGDOMS EXPLORER */}
      <section className="mt-10 border border-[#3B3123] bg-[#14120F] p-6 sm:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[#26211B] pb-4">
          <div>
            <p className="font-mono text-xs text-[#C8A252]">
              SYNOPTIC COEXISTENCE INSPECTOR · {formatYear(benchmarkYear)}
            </p>
            <h2 className="mt-1 font-display text-3xl text-[#F2ECE1]">
              Simultaneous Sovereign Kingdoms
            </h2>
          </div>
          <p className="max-w-md text-xs text-[#A69C8E]">
            Methodological note: Kingdoms active in the same century were independent sovereign
            polities—often allies, commercial partners, or rivals—and were NOT part of one unified
            political system.
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {BENCHMARK_YEARS.map((bm) => (
            <button
              key={bm.year}
              type="button"
              onClick={() => setBenchmarkYear(bm.year)}
              className={`px-3 py-1.5 font-mono text-xs transition-colors ${
                benchmarkYear === bm.year
                  ? 'border border-[#C8A252] bg-[#241E15] text-[#DFC07A]'
                  : 'border border-[#26211B] bg-[#11100E] text-[#9C9284] hover:text-[#F2ECE1]'
              }`}
            >
              {bm.label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {simultaneousDynasties.length === 0 ? (
            <p className="text-sm text-[#9C9284]">
              No catalogued sovereign dynasties overlap this exact benchmark year.
            </p>
          ) : (
            simultaneousDynasties.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => navigate(`/dynasties/${d.id}`)}
                className="group border border-[#2B2620] bg-[#171411] p-4 text-left hover:border-[#C8A252] transition-colors"
              >
                <div className="flex items-center justify-between text-[11px] font-mono text-[#C8A252]">
                  <span>{d.collectionGroup}</span>
                  <span>{d.chronologyLabel}</span>
                </div>
                <p className="mt-1.5 font-display text-xl text-[#F2ECE1] group-hover:text-[#DFC07A]">
                  {d.name}
                </p>
                <p className="mt-1 text-xs text-[#9C9284] line-clamp-2">{d.capitals.join(' · ')}</p>
              </button>
            ))
          )}
        </div>
      </section>

      {/* FILTERS */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-b border-[#26211B] pb-5">
        <div className="flex items-center gap-1.5">
          {(['all', 'bce', 'ce'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setEraMode(mode)}
              className={`px-3.5 py-1.5 font-mono text-xs uppercase ${
                eraMode === mode
                  ? 'border border-[#5C4B2C] bg-[#211C16] text-[#DFC07A]'
                  : 'border border-[#26211B] text-[#9C9284] hover:text-[#F2ECE1]'
              }`}
            >
              {mode === 'all' ? 'All Eras (BCE & CE)' : mode}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Filter timeline by region"
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value as 'all' | RegionId)}
            className="border border-[#2B2620] bg-[#141210] px-3 py-2 text-xs text-[#CFC6B6]"
          >
            <option value="all">All Regions</option>
            {snapshot.regions.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter timeline by dynasty"
            value={dynastyFilter}
            onChange={(e) => setDynastyFilter(e.target.value)}
            className="border border-[#2B2620] bg-[#141210] px-3 py-2 text-xs text-[#CFC6B6]"
          >
            <option value="all">All Dynasties</option>
            {publishedDynasties.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* CHRONOLOGICAL LEDGER */}
      <ol className="mt-8 divide-y divide-[#24201B] border-y border-[#24201B]">
        {entries.length === 0 ? (
          <li className="py-12 text-center text-sm text-[#9C9284]">
            No timeline entries match the active region, dynasty, and era filters.
          </li>
        ) : (
          entries.map((entry) => (
            <li key={entry.id}>
              <button
                type="button"
                onClick={() => navigate(entry.route)}
                className="group grid w-full grid-cols-1 gap-3 py-5 text-left hover:bg-[#141210] px-3 -mx-3 transition-colors sm:grid-cols-12 sm:items-baseline"
              >
                <div className="sm:col-span-3">
                  <span className="font-mono text-sm text-[#DFC07A]">{entry.dateLabel}</span>
                  <span className="block text-[11px] text-[#9C9284] mt-0.5">
                    {entry.category || entry.entryType}
                  </span>
                </div>
                <div className="sm:col-span-8">
                  <h3 className="font-display text-2xl text-[#F2ECE1] group-hover:text-[#DFC07A]">
                    {entry.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#A69C8E]">{entry.summary}</p>
                </div>
                <div className="sm:col-span-1 flex sm:justify-end">
                  <ArrowRight className="h-4 w-4 text-[#7D7468] group-hover:text-[#C8A252]" />
                </div>
              </button>
            </li>
          ))
        )}
      </ol>
    </div>
  );
}
