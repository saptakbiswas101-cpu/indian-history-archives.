import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, Search } from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';

export function FiguresDirectoryView() {
  const { snapshot, navigate } = useArchive();
  const [dynastyFilter, setDynastyFilter] = useState('all');
  const [query, setQuery] = useState('');

  const publishedFigures = useMemo(
    () => snapshot.figures.filter((f) => f.status === 'Published'),
    [snapshot.figures]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publishedFigures.filter((f) => {
      if (dynastyFilter !== 'all' && f.dynastyId !== dynastyFilter) return false;
      if (
        q &&
        !`${f.fullName} ${f.alternateNames.join(' ')} ${f.historicalSignificance}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [publishedFigures, dynastyFilter, query]);

  const getDynastyName = (id: string) =>
    snapshot.dynasties.find((d) => d.id === id)?.name || id;

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-14">
      <header className="border-b border-[#26211B] pb-8">
        <p className="font-mono text-xs tracking-[0.18em] text-[#C8A252]">
          BIOGRAPHICAL ARCHIVE
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl text-[#F2ECE1]">
          Historical Personalities
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#CFC6B6]">
          Dedicated scholarly biographies documenting alternate names, qualified chronology, family
          relationships, statecraft, military leadership, cultural contributions, and conflicting
          primary accounts.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <select
            aria-label="Filter by dynasty"
            value={dynastyFilter}
            onChange={(e) => setDynastyFilter(e.target.value)}
            className="border border-[#2B2620] bg-[#141210] px-3 py-2 text-xs text-[#CFC6B6] focus:border-[#C8A252] focus:outline-none"
          >
            <option value="all">All Dynasties</option>
            {snapshot.dynasties
              .filter((d) => d.featured)
              .map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
          </select>

          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9C9284]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter personality or alternate name..."
              className="w-64 border border-[#2B2620] bg-[#141210] py-2 pl-9 pr-3 text-xs text-[#F2ECE1] placeholder-[#7D7468] focus:border-[#C8A252] focus:outline-none"
            />
          </div>
        </div>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((fig) => (
          <button
            key={fig.id}
            type="button"
            onClick={() => navigate(`/figures/${fig.id}`)}
            className="group flex flex-col justify-between border border-[#26211B] bg-[#13110F] p-6 text-left hover:border-[#5C4B2C] transition-colors"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#9C9284]">
                <span className="text-[#C8A252]">{getDynastyName(fig.dynastyId)}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{fig.reignOrActivePeriod}</span>
              </div>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl text-[#F2ECE1] group-hover:text-[#DFC07A]">
                {fig.fullName}
              </h2>
              <p className="mt-1 text-xs italic text-[#8E8477]">
                {fig.alternateNames.join(' · ')}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#A69C8E] line-clamp-3">
                {fig.historicalSignificance}
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-[#221E19] pt-3.5 text-xs text-[#9C9284]">
              <span className="font-mono">
                {fig.birthDate.split(' (')[0]} – {fig.deathDate.split(' (')[0]}
              </span>
              <span className="inline-flex items-center gap-1 text-[#C8A252]">
                Read Dossier <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export function FigureDetailView({ figureId }: { figureId: string }) {
  const { snapshot, navigate, toggleBookmark, isBookmarked } = useArchive();
  const figure = snapshot.figures.find((f) => f.id === figureId && f.status === 'Published');

  if (!figure) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h1 className="font-display text-3xl text-[#F2ECE1]">Historical Figure Not Found</h1>
        <button
          type="button"
          onClick={() => navigate('/figures')}
          className="mt-6 border border-[#5C4B2C] px-4 py-2 text-xs text-[#DFC07A]"
        >
          Back to Historical Figures
        </button>
      </div>
    );
  }

  const dynasty = snapshot.dynasties.find((d) => d.id === figure.dynastyId);
  const relatedEvents = snapshot.events.filter(
    (e) => e.status === 'Published' && figure.relatedEventIds.includes(e.id)
  );
  const sources = snapshot.sources.filter(
    (s) => s.status === 'Published' && figure.sourceIds.includes(s.id)
  );
  const bookmarkId = `figure-${figure.id}`;
  const saved = isBookmarked(bookmarkId);

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-12">
      <div className="mb-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigate('/figures')}
          className="inline-flex items-center gap-2 text-xs text-[#9C9284] hover:text-[#DFC07A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All Historical Figures
        </button>

        <button
          type="button"
          onClick={() =>
            toggleBookmark({
              id: bookmarkId,
              itemType: 'figure',
              itemId: figure.id,
              title: figure.fullName,
              subtitle: figure.reignOrActivePeriod,
              route: `/figures/${figure.id}`,
            })
          }
          className={`inline-flex items-center gap-1.5 border px-3.5 py-1.5 text-xs ${
            saved
              ? 'border-[#C8A252] bg-[#211C15] text-[#DFC07A]'
              : 'border-[#2B2620] text-[#CFC6B6] hover:border-[#5C4B2C]'
          }`}
        >
          <Bookmark className="h-3.5 w-3.5" fill={saved ? 'currentColor' : 'none'} />
          <span>{saved ? 'Bookmarked' : 'Bookmark Dossier'}</span>
        </button>
      </div>

      <header className="border-b border-[#26211B] pb-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#9C9284]">
          {dynasty && (
            <button
              type="button"
              onClick={() => navigate(`/dynasties/${dynasty.id}`)}
              className="text-[#C8A252] hover:underline"
            >
              {dynasty.name}
            </button>
          )}
          <span aria-hidden="true">·</span>
          <span className="font-mono">{figure.reignOrActivePeriod}</span>
        </div>

        <h1 className="mt-3 font-display text-4xl sm:text-6xl text-[#F2ECE1]">
          {figure.fullName}
        </h1>
        <p className="mt-2 text-sm italic text-[#9C9284]">
          Alternate names & epithets: {figure.alternateNames.join(' · ')}
        </p>

        <dl className="mt-7 grid grid-cols-1 gap-4 border-t border-[#24201B] pt-6 sm:grid-cols-3 text-xs">
          <div>
            <dt className="font-mono text-[#9C9284]">BIRTH</dt>
            <dd className="mt-1 text-sm text-[#F2ECE1]">{figure.birthDate}</dd>
          </div>
          <div>
            <dt className="font-mono text-[#9C9284]">DEATH</dt>
            <dd className="mt-1 text-sm text-[#F2ECE1]">{figure.deathDate}</dd>
          </div>
          <div>
            <dt className="font-mono text-[#9C9284]">ACTIVE / REIGN PERIOD</dt>
            <dd className="mt-1 text-sm text-[#F2ECE1]">{figure.reignOrActivePeriod}</dd>
          </div>
        </dl>

        {figure.dateUncertaintyNote && (
          <p className="mt-4 border border-[#322A21] bg-[#14110E] p-3.5 text-xs text-[#CFC6B6]">
            <span className="font-mono text-[#C8A252]">CHRONOLOGICAL NOTE: </span>
            {figure.dateUncertaintyNote}
          </p>
        )}
      </header>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-9 text-base leading-[1.82] text-[#CFC6B6]">
          <section className="space-y-4">
            <h2 className="font-display text-3xl text-[#F2ECE1]">Biography</h2>
            {figure.biography.map((p, i) => (
              <p key={i} className={i === 0 ? 'editorial-dropcap' : ''}>
                {p}
              </p>
            ))}
          </section>

          <section className="border-t border-[#221E19] pt-7">
            <h2 className="font-display text-2xl text-[#F2ECE1]">Political Activities</h2>
            <p className="mt-3">{figure.politicalActivities}</p>
          </section>

          <section className="border-t border-[#221E19] pt-7">
            <h2 className="font-display text-2xl text-[#F2ECE1]">Military Campaigns</h2>
            <p className="mt-3">{figure.militaryCampaigns}</p>
          </section>

          <section className="border-t border-[#221E19] pt-7">
            <h2 className="font-display text-2xl text-[#F2ECE1]">Administration & Statecraft</h2>
            <p className="mt-3">{figure.administration}</p>
          </section>

          <section className="border-t border-[#221E19] pt-7">
            <h2 className="font-display text-2xl text-[#F2ECE1]">
              Cultural & Religious Contributions
            </h2>
            <p className="mt-3">{figure.culturalAndReligiousContributions}</p>
          </section>

          {figure.conflictingAccounts && (
            <section className="border border-[#362E24] bg-[#15120E] p-6">
              <p className="font-mono text-xs text-[#C8A252]">HISTORIOGRAPHICAL DEBATE</p>
              <h2 className="mt-1 font-display text-2xl text-[#F2ECE1]">
                Conflicting Primary & Later Accounts
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#CFC6B6]">
                {figure.conflictingAccounts}
              </p>
            </section>
          )}

          <section className="border-t border-[#221E19] pt-7">
            <h2 className="font-display text-2xl text-[#F2ECE1]">Historical Significance</h2>
            <p className="mt-3">{figure.historicalSignificance}</p>
          </section>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="border border-[#26211B] bg-[#13110F] p-5">
            <p className="font-mono text-xs text-[#C8A252]">FAMILY & POLITICAL RELATIONSHIPS</p>
            <dl className="mt-4 space-y-3 text-xs">
              {figure.familyRelationships.map((rel, i) => (
                <div key={i} className="border-b border-[#221E19] pb-2.5 last:border-b-0 last:pb-0">
                  <dt className="font-mono text-[#9C9284]">{rel.relation}</dt>
                  <dd className="mt-0.5 text-sm text-[#F2ECE1]">{rel.name}</dd>
                  {rel.note && <p className="mt-0.5 text-[#8E8477]">{rel.note}</p>}
                </div>
              ))}
            </dl>
          </div>

          {relatedEvents.length > 0 && (
            <div className="border border-[#26211B] bg-[#13110F] p-5">
              <p className="font-mono text-xs text-[#C8A252]">RELATED HISTORICAL EVENTS</p>
              <ul className="mt-3 space-y-3 text-xs">
                {relatedEvents.map((ev) => (
                  <li key={ev.id}>
                    <button
                      type="button"
                      onClick={() => navigate(`/events?event=${ev.id}`)}
                      className="text-left hover:text-[#DFC07A]"
                    >
                      <span className="font-mono text-[#9C9284] block">{ev.dateLabel}</span>
                      <span className="font-display text-lg text-[#F2ECE1]">{ev.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="border border-[#26211B] bg-[#13110F] p-5">
            <p className="font-mono text-xs text-[#C8A252]">PRIMARY & SECONDARY REFERENCES</p>
            <ul className="mt-3 space-y-3 text-xs">
              {sources.map((src) => (
                <li key={src.id} className="border-b border-[#221E19] pb-2.5 last:border-b-0">
                  <button
                    type="button"
                    onClick={() => navigate(`/research?source=${src.id}`)}
                    className="text-left hover:text-[#DFC07A]"
                  >
                    <span className="font-mono text-[#C8A252]">{src.accessionCode}</span>
                    <span className="block text-sm text-[#F2ECE1] mt-0.5">{src.title}</span>
                    <span className="block text-[#8E8477] mt-0.5">{src.authorOrInstitution}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
