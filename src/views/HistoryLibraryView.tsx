import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ArchivalImage } from '../components/ArchivalImage';
import { useArchive } from '../context/ArchiveContext';
import type { RegionId } from '../types/archive';

export function HistoryLibraryView() {
  const { snapshot, navigate } = useArchive();
  const [selectedRegion, setSelectedRegion] = useState<'all' | RegionId>('all');

  const filteredPeriods = useMemo(() => {
    if (selectedRegion === 'all') return snapshot.periods;
    return snapshot.periods.filter((p) => p.regions.includes(selectedRegion));
  }, [snapshot.periods, selectedRegion]);

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-14">
      <header className="border-b border-[#26211B] pb-8">
        <p className="font-mono text-xs tracking-[0.18em] text-[#C8A252]">
          HISTORY LIBRARY · PERIOD DIRECTORY
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl text-[#F2ECE1] text-balance">
          Seven Historical Periods of the Indian Subcontinent
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#CFC6B6]">
          Historical periodization in South Asia serves as a heuristic lens rather than a set of
          universal boundaries. Agrarian, political, and cultural transitions occurred asynchronously
          across the Gangetic plains, the Deccan, Tamilakam, western desert corridors, and the
          Brahmaputra Valley.
        </p>

        {/* Region Filter Controls */}
        <div className="mt-7 flex flex-wrap items-center gap-2">
          <span className="mr-2 text-xs text-[#9C9284]">Filter by region:</span>
          <button
            type="button"
            onClick={() => setSelectedRegion('all')}
            className={`px-3 py-1.5 text-xs transition-colors whitespace-nowrap ${
              selectedRegion === 'all'
                ? 'border border-[#5C4B2C] bg-[#211C16] text-[#DFC07A]'
                : 'border border-[#26211B] bg-[#13110F] text-[#A69C8E] hover:text-[#F2ECE1]'
            }`}
          >
            All Regions
          </button>
          {snapshot.regions.map((region) => (
            <button
              key={region.id}
              type="button"
              onClick={() => setSelectedRegion(region.id)}
              className={`px-3 py-1.5 text-xs transition-colors whitespace-nowrap ${
                selectedRegion === region.id
                  ? 'border border-[#5C4B2C] bg-[#211C16] text-[#DFC07A]'
                  : 'border border-[#26211B] bg-[#13110F] text-[#A69C8E] hover:text-[#F2ECE1]'
              }`}
            >
              {region.name.split(' (')[0]}
            </button>
          ))}
        </div>
      </header>

      {/* Period Catalog Rows */}
      <div className="mt-10 space-y-8">
        {filteredPeriods.map((period, idx) => {
          const periodDynasties = snapshot.dynasties.filter(
            (d) =>
              d.status === 'Published' &&
              d.periodIds.includes(period.id) &&
              (selectedRegion === 'all' || d.regionIds.includes(selectedRegion))
          );
          const periodChapters = snapshot.chapters.filter(
            (c) =>
              c.status === 'Published' &&
              c.periodId === period.id &&
              (selectedRegion === 'all' || c.regionIds.includes(selectedRegion))
          );

          return (
            <article
              key={period.id}
              className="grid grid-cols-1 gap-8 border border-[#26211B] bg-[#13110F] p-6 lg:grid-cols-12 lg:p-8 hover:border-[#4A3D28] transition-colors"
            >
              <div className="lg:col-span-4">
                <ArchivalImage
                  plateKey={period.plateKey}
                  alt={period.name}
                  aspectClass="aspect-[4/3]"
                  overlayScrim
                />
              </div>
              <div className="lg:col-span-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#9C9284]">
                    <span className="font-mono text-[#C8A252]">PERIOD 0{idx + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{period.dateSpan}</span>
                  </div>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl text-[#F2ECE1]">
                    <button
                      type="button"
                      onClick={() => navigate(`/library/${period.id}`)}
                      className="text-left hover:text-[#DFC07A] transition-colors"
                    >
                      {period.name}
                    </button>
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#CFC6B6]">
                    {period.shortDescription}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#9C9284] border-t border-[#221E19] pt-3">
                    <span className="text-[#C8A252]">Chronological overlap note:</span>{' '}
                    {period.overlapNote}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#24201B] pt-4">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#9C9284] font-mono">
                    <span>{periodDynasties.length} Dynasties</span>
                    <span aria-hidden="true">·</span>
                    <span>{periodChapters.length} Chapters</span>
                    <span aria-hidden="true">·</span>
                    <span>{period.timeline.length} Key Benchmarks</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/library/${period.id}`)}
                    className="inline-flex items-center gap-2 border border-[#5C4B2C] bg-[#1B1712] px-4 py-2 text-xs font-medium text-[#DFC07A] hover:bg-[#251F17] transition-colors whitespace-nowrap shrink-0"
                  >
                    Open Period Dossier
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
