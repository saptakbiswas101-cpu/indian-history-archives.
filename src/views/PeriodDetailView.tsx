import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { ArchivalImage } from '../components/ArchivalImage';
import { useArchive } from '../context/ArchiveContext';
import type { PeriodId, RegionId } from '../types/archive';

export function PeriodDetailView({ periodId }: { periodId: string }) {
  const { snapshot, navigate } = useArchive();
  const [regionFilter, setRegionFilter] = useState<'all' | RegionId>('all');

  const period = snapshot.periods.find((p) => p.id === (periodId as PeriodId));

  const relatedDynasties = useMemo(() => {
    if (!period) return [];
    return snapshot.dynasties.filter(
      (d) =>
        d.status === 'Published' &&
        d.periodIds.includes(period.id) &&
        (regionFilter === 'all' || d.regionIds.includes(regionFilter))
    );
  }, [snapshot.dynasties, period, regionFilter]);

  const relatedFigures = useMemo(() => {
    if (!period) return [];
    return snapshot.figures.filter(
      (f) =>
        f.status === 'Published' &&
        f.periodIds.includes(period.id) &&
        (regionFilter === 'all' || f.regionIds.includes(regionFilter))
    );
  }, [snapshot.figures, period, regionFilter]);

  const relatedEvents = useMemo(() => {
    if (!period) return [];
    return snapshot.events.filter(
      (e) =>
        e.status === 'Published' &&
        e.periodId === period.id &&
        (regionFilter === 'all' || e.regionIds.includes(regionFilter))
    );
  }, [snapshot.events, period, regionFilter]);

  const relatedChapters = useMemo(() => {
    if (!period) return [];
    return snapshot.chapters.filter(
      (c) =>
        c.status === 'Published' &&
        c.periodId === period.id &&
        (regionFilter === 'all' || c.regionIds.includes(regionFilter))
    );
  }, [snapshot.chapters, period, regionFilter]);

  if (!period) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h1 className="font-display text-3xl text-[#F2ECE1]">Historical Period Not Found</h1>
        <button
          type="button"
          onClick={() => navigate('/library')}
          className="mt-6 border border-[#5C4B2C] px-4 py-2 text-xs text-[#DFC07A]"
        >
          Return to History Library
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-12">
      <button
        type="button"
        onClick={() => navigate('/library')}
        className="inline-flex items-center gap-2 text-xs text-[#9C9284] hover:text-[#DFC07A] mb-6"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to History Library
      </button>

      {/* Period Masthead */}
      <header className="grid grid-cols-1 gap-8 border-b border-[#26211B] pb-10 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#C8A252]">
              HISTORICAL PERIOD DOSSIER · {period.dateSpan}
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-6xl text-[#F2ECE1] text-balance">
              {period.name}
            </h1>
            <div className="mt-6 space-y-4 text-base leading-[1.8] text-[#CFC6B6] max-w-[68ch]">
              {period.overview.map((para, i) => (
                <p key={i} className={i === 0 ? 'editorial-dropcap' : ''}>
                  {para}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-6 border border-[#322A21] bg-[#15120E] p-4 text-xs leading-relaxed text-[#CFC6B6]">
            <span className="font-mono text-[#C8A252]">HISTORIOGRAPHICAL NOTE ON OVERLAP: </span>
            {period.overlapNote}
          </div>
        </div>

        <div className="lg:col-span-5">
          <ArchivalImage
            plateKey={period.plateKey}
            alt={period.name}
            aspectClass="aspect-[4/3] lg:h-full"
            showCaption
          />
        </div>
      </header>

      {/* Regional Filter Strip */}
      <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#221E19] pb-5">
        <span className="mr-2 text-xs text-[#9C9284]">Filter period holdings by region:</span>
        <button
          type="button"
          onClick={() => setRegionFilter('all')}
          className={`px-3 py-1.5 text-xs ${
            regionFilter === 'all'
              ? 'border border-[#5C4B2C] bg-[#211C16] text-[#DFC07A]'
              : 'border border-[#26211B] text-[#A69C8E] hover:text-[#F2ECE1]'
          }`}
        >
          All Regions
        </button>
        {snapshot.regions
          .filter((r) => period.regions.includes(r.id))
          .map((reg) => (
            <button
              key={reg.id}
              type="button"
              onClick={() => setRegionFilter(reg.id)}
              className={`px-3 py-1.5 text-xs ${
                regionFilter === reg.id
                  ? 'border border-[#5C4B2C] bg-[#211C16] text-[#DFC07A]'
                  : 'border border-[#26211B] text-[#A69C8E] hover:text-[#F2ECE1]'
              }`}
            >
              {reg.name.split(' (')[0]}
            </button>
          ))}
      </div>

      {/* Chronological Timeline + Cultural/Tech Milestones */}
      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <section className="lg:col-span-7">
          <h2 className="font-display text-3xl text-[#F2ECE1] border-b border-[#26211B] pb-3">
            Chronological Benchmarks
          </h2>
          <ol className="mt-6 divide-y divide-[#221E19]">
            {period.timeline.map((pt, i) => (
              <li key={i} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                <span className="sm:col-span-4 font-mono text-xs text-[#C8A252] pt-1">
                  {pt.dateLabel}
                </span>
                <div className="sm:col-span-8">
                  <h3 className="font-display text-xl text-[#F2ECE1]">{pt.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#A69C8E]">{pt.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="lg:col-span-5 space-y-8">
          <div className="border border-[#26211B] bg-[#13110F] p-6">
            <h2 className="font-display text-2xl text-[#F2ECE1]">
              Cultural & Intellectual Developments
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#CFC6B6]">
              {period.culturalDevelopments.map((item, i) => (
                <li key={i} className="border-b border-[#221E19] pb-2.5 last:border-b-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#26211B] bg-[#13110F] p-6">
            <h2 className="font-display text-2xl text-[#F2ECE1]">
              Technological & Material Innovations
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#CFC6B6]">
              {period.technologicalDevelopments.map((item, i) => (
                <li key={i} className="border-b border-[#221E19] pb-2.5 last:border-b-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* Linked Kingdoms & Dynasties */}
      <section className="mt-16">
        <h2 className="font-display text-3xl text-[#F2ECE1] border-b border-[#26211B] pb-3">
          Dynasties & Polities Active in {period.name}
        </h2>
        {relatedDynasties.length === 0 ? (
          <p className="mt-4 text-sm text-[#9C9284]">
            No catalogued dynasties under this specific region filter for {period.name}. Try
            selecting “All Regions” or explore the chronological overview above.
          </p>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {relatedDynasties.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => navigate(`/dynasties/${d.id}`)}
                className="group border border-[#26211B] bg-[#141210] p-5 text-left hover:border-[#5C4B2C] transition-colors"
              >
                <p className="font-mono text-xs text-[#C8A252]">{d.chronologyLabel}</p>
                <h3 className="mt-1.5 font-display text-2xl text-[#F2ECE1] group-hover:text-[#DFC07A]">
                  {d.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A69C8E] line-clamp-3">
                  {d.summary}
                </p>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Linked Rulers & Major Events */}
      <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-2">
        <section>
          <h2 className="font-display text-2xl text-[#F2ECE1] border-b border-[#26211B] pb-3">
            Important Rulers & Figures
          </h2>
          {relatedFigures.length === 0 ? (
            <p className="mt-4 text-sm text-[#9C9284]">
              {period.id === 'prehistoric'
                ? 'Prehistoric archaeology documents material cultures and settlements rather than named historical individuals.'
                : 'No individual biographical dossiers match this narrow regional filter; select “All Regions” above to view all figures for this era.'}
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-[#221E19]">
              {relatedFigures.map((fig) => (
                <li key={fig.id}>
                  <button
                    type="button"
                    onClick={() => navigate(`/figures/${fig.id}`)}
                    className="flex w-full items-center justify-between py-3.5 text-left hover:text-[#DFC07A]"
                  >
                    <div>
                      <p className="font-display text-xl text-[#F2ECE1]">{fig.fullName}</p>
                      <p className="font-mono text-xs text-[#9C9284]">{fig.reignOrActivePeriod}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#C8A252]" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section>
          <h2 className="font-display text-2xl text-[#F2ECE1] border-b border-[#26211B] pb-3">
            Major Documented Events
          </h2>
          {relatedEvents.length === 0 ? (
            <p className="mt-4 text-sm text-[#9C9284]">
              Explore the Historical Timeline for full chronological milestones in this period.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-[#221E19]">
              {relatedEvents.map((ev) => (
                <li key={ev.id}>
                  <button
                    type="button"
                    onClick={() => navigate(`/events?event=${ev.id}`)}
                    className="flex w-full items-center justify-between py-3.5 text-left hover:text-[#DFC07A]"
                  >
                    <div>
                      <p className="font-mono text-xs text-[#C8A252]">
                        {ev.dateLabel} · {ev.category}
                      </p>
                      <p className="font-display text-xl text-[#F2ECE1]">{ev.title}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#C8A252]" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Related Long-Form Chapters */}
      {relatedChapters.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-3xl text-[#F2ECE1] border-b border-[#26211B] pb-3">
            Related Long-Form Chapters
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {relatedChapters.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => navigate(`/chapters/${ch.id}`)}
                className="group flex items-start justify-between gap-4 border border-[#26211B] bg-[#141210] p-5 text-left hover:border-[#5C4B2C]"
              >
                <div>
                  <p className="font-mono text-xs text-[#C8A252]">
                    Ch. {ch.chapterNumber} · {ch.chronologySpan}
                  </p>
                  <h3 className="mt-1 font-display text-xl text-[#F2ECE1] group-hover:text-[#DFC07A]">
                    {ch.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#9C9284]">{ch.subtitle}</p>
                </div>
                <BookOpen className="h-4 w-4 shrink-0 text-[#C8A252] mt-1" />
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
