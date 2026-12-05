import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';
import type { EventCategory } from '../types/archive';

const CATEGORIES: ('All' | EventCategory)[] = [
  'All',
  'Battles and Wars',
  'Treaties',
  'Political Developments',
  'Revolutions',
  'Resistance Movements',
  'Religious Developments',
  'Cultural Events',
  'Scientific Achievements',
];

export function EventsView({ selectedEventId }: { selectedEventId?: string }) {
  const { snapshot, navigate } = useArchive();
  const [category, setCategory] = useState<'All' | EventCategory>('All');
  const [activeId, setActiveId] = useState<string>(
    selectedEventId || snapshot.events[0]?.id || ''
  );

  useEffect(() => {
    if (selectedEventId) {
      setActiveId(selectedEventId);
    }
  }, [selectedEventId]);

  const publishedEvents = useMemo(
    () =>
      snapshot.events
        .filter((e) => e.status === 'Published')
        .sort((a, b) => a.yearSort - b.yearSort),
    [snapshot.events]
  );

  const filtered = useMemo(() => {
    if (category === 'All') return publishedEvents;
    return publishedEvents.filter((e) => e.category === category);
  }, [publishedEvents, category]);

  const activeEvent =
    publishedEvents.find((e) => e.id === activeId) || filtered[0] || publishedEvents[0];

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-14">
      <header className="border-b border-[#26211B] pb-8">
        <p className="font-mono text-xs tracking-[0.18em] text-[#C8A252]">
          HISTORICAL EVENTS DIRECTORY
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl text-[#F2ECE1]">
          Turning Points, Treaties, Resistance & Scientific Milestones
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#CFC6B6]">
          Structured event dossiers tracing historical background, causal chains, chronological
          sequence, consequences, epistemic status, and primary source verification.
        </p>

        <div className="mt-7 flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 text-xs transition-colors whitespace-nowrap ${
                category === cat
                  ? 'border border-[#5C4B2C] bg-[#211C16] text-[#DFC07A]'
                  : 'border border-[#26211B] bg-[#13110F] text-[#A69C8E] hover:text-[#F2ECE1]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Event List Column */}
        <div className="lg:col-span-5 space-y-3">
          {filtered.length === 0 ? (
            <div className="border border-[#26211B] bg-[#13110F] p-8 text-center text-sm text-[#9C9284]">
              No events currently catalogued under this category.
            </div>
          ) : (
            filtered.map((ev) => {
              const selected = activeEvent?.id === ev.id;
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => setActiveId(ev.id)}
                  className={`w-full border p-5 text-left transition-colors ${
                    selected
                      ? 'border-[#C8A252] bg-[#1B1712]'
                      : 'border-[#26211B] bg-[#13110F] hover:border-[#4A3D28]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-[#C8A252]">{ev.dateLabel}</span>
                    <span className="text-[#9C9284]">{ev.category}</span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl text-[#F2ECE1]">{ev.title}</h2>
                  <p className="mt-1 text-xs text-[#9C9284]">{ev.location}</p>
                </button>
              );
            })
          )}
        </div>

        {/* Detailed Event Dossier */}
        <div className="lg:col-span-7">
          {activeEvent && (
            <article className="border border-[#2B2620] bg-[#13110F] p-6 sm:p-8 space-y-7">
              <header className="border-b border-[#24201B] pb-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#9C9284]">
                  <span className="text-[#C8A252]">{activeEvent.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{activeEvent.dateLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeEvent.epistemicStatus}</span>
                </div>
                <h2 className="mt-2.5 font-display text-3xl sm:text-4xl text-[#F2ECE1]">
                  {activeEvent.title}
                </h2>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#CFC6B6]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#C8A252]" />
                    {activeEvent.location}
                  </span>
                  {activeEvent.placeId && (
                    <button
                      type="button"
                      onClick={() => navigate(`/maps?place=${activeEvent.placeId}`)}
                      className="text-[#DFC07A] underline decoration-[#5C4B2C] underline-offset-4"
                    >
                      Inspect on Historical Map →
                    </button>
                  )}
                </div>
              </header>

              <section>
                <h3 className="font-mono text-xs text-[#C8A252]">HISTORICAL BACKGROUND</h3>
                <p className="mt-2 text-sm leading-[1.8] text-[#CFC6B6]">
                  {activeEvent.background}
                </p>
              </section>

              <section>
                <h3 className="font-mono text-xs text-[#C8A252]">PRIMARY CAUSES</h3>
                <ul className="mt-2 space-y-2 text-sm text-[#CFC6B6]">
                  {activeEvent.causes.map((c, i) => (
                    <li key={i} className="border-b border-[#211D18] pb-2 last:border-b-0">
                      {c}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="font-mono text-xs text-[#C8A252]">SEQUENCE OF EVENTS</h3>
                <ol className="mt-2.5 space-y-3 text-sm leading-relaxed text-[#E2DACB]">
                  {activeEvent.sequenceOfEvents.map((step, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="font-mono text-xs text-[#C8A252] pt-0.5">
                        {String(i + 1).padStart(2, '0')}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </section>

              <section>
                <h3 className="font-mono text-xs text-[#C8A252]">CONSEQUENCES & SIGNIFICANCE</h3>
                <ul className="mt-2 space-y-2 text-sm text-[#CFC6B6]">
                  {activeEvent.consequences.map((c, i) => (
                    <li key={i}>· {c}</li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-[#24201B] pt-4 text-sm italic text-[#DFC07A]">
                  {activeEvent.historicalSignificance}
                </p>
              </section>

              {/* Linked Dynasties, Chapters & Sources */}
              <footer className="border-t border-[#24201B] pt-5 space-y-4 text-xs">
                {activeEvent.chapterIds.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[#9C9284]">Related Chapters:</span>
                    {activeEvent.chapterIds.map((cid) => {
                      const ch = snapshot.chapters.find((c) => c.id === cid);
                      if (!ch) return null;
                      return (
                        <button
                          key={cid}
                          type="button"
                          onClick={() => navigate(`/chapters/${cid}`)}
                          className="inline-flex items-center gap-1 border border-[#3B3123] bg-[#18140F] px-2.5 py-1 text-[#DFC07A] hover:border-[#C8A252]"
                        >
                          Ch. {ch.chapterNumber}: {ch.title}
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[#9C9284]">Supporting Sources:</span>
                  {activeEvent.sourceIds.map((sid) => {
                    const src = snapshot.sources.find((s) => s.id === sid);
                    if (!src) return null;
                    return (
                      <button
                        key={sid}
                        type="button"
                        onClick={() => navigate(`/research?source=${sid}`)}
                        className="text-[#CFC6B6] underline decoration-[#5C4B2C] underline-offset-4 hover:text-[#DFC07A]"
                      >
                        {src.title} ({src.accessionCode})
                      </button>
                    );
                  })}
                </div>
              </footer>
            </article>
          )}
        </div>
      </div>
    </div>
  );
}
