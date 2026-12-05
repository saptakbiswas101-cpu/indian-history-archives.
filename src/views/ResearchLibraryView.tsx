import { useEffect, useMemo, useState } from 'react';
import { Bookmark, ExternalLink, Scale, Search } from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';
import type { EpistemicStatus, SourceCategory } from '../types/archive';

const SOURCE_CATEGORIES: ('All' | SourceCategory)[] = [
  'All',
  'Primary Sources',
  'Inscriptions',
  'Manuscripts',
  'Archaeological Evidence',
  'Coins',
  'Historical Literature',
  'Scholarly Books',
  'Academic Journals',
  'Archival Records',
];

const EPISTEMIC_STANDARDS: { status: EpistemicStatus; definition: string }[] = [
  {
    status: 'Established Evidence',
    definition:
      'Directly corroborated by contemporary stone/copper-plate epigraphy, stratigraphy, dated coinage, or cross-verified archival witnesses.',
  },
  {
    status: 'Scholarly Interpretation',
    definition:
      'Peer-reviewed analytical frameworks synthesized by historians from primary evidence (e.g., core-periphery vs. segmentary state models).',
  },
  {
    status: 'Disputed Claim',
    definition:
      'Historical claims where primary traditions or scholarly reconstructions genuinely contradict one another.',
  },
  {
    status: 'Traditional Account',
    definition:
      'Narratives preserved in later chronicles, religious hagiographies, or oral lineages without direct contemporary verification.',
  },
  {
    status: 'Uncertain Chronology',
    definition:
      'Dates or regnal sequences constrained only to approximate spans (c.) pending further epigraphic or numismatic discovery.',
  },
];

export function ResearchLibraryView({ initialSourceId }: { initialSourceId?: string }) {
  const { snapshot, navigate, toggleBookmark, isBookmarked } = useArchive();
  const [category, setCategory] = useState<'All' | SourceCategory>('All');
  const [epistemicFilter, setEpistemicFilter] = useState<'All' | EpistemicStatus>('All');
  const [query, setQuery] = useState('');
  const [selectedSourceId, setSelectedSourceId] = useState<string>(
    initialSourceId || snapshot.sources[0]?.id || ''
  );

  useEffect(() => {
    if (initialSourceId) setSelectedSourceId(initialSourceId);
  }, [initialSourceId]);

  const publishedSources = useMemo(
    () => snapshot.sources.filter((s) => s.status === 'Published'),
    [snapshot.sources]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publishedSources.filter((s) => {
      if (category !== 'All' && s.category !== category) return false;
      if (epistemicFilter !== 'All' && s.epistemicStatus !== epistemicFilter) return false;
      if (
        q &&
        !`${s.title} ${s.authorOrInstitution} ${s.accessionCode} ${s.language} ${s.summary}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [publishedSources, category, epistemicFilter, query]);

  const activeSource =
    publishedSources.find((s) => s.id === selectedSourceId) || filtered[0] || publishedSources[0];

  const linkedCitations = useMemo(() => {
    if (!activeSource) return [];
    return snapshot.citations.filter((c) => c.sourceId === activeSource.id);
  }, [snapshot.citations, activeSource]);

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-14">
      <header className="border-b border-[#26211B] pb-8">
        <p className="font-mono text-xs tracking-[0.18em] text-[#C8A252]">
          RESEARCH & SOURCE LIBRARY · NINE ARCHIVAL CATEGORIES
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl text-[#F2ECE1]">
          Primary Sources, Epigraphy & Verified Scholarship
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#CFC6B6]">
          Every historical claim in Indian History Archives connects back to transparent source
          provenance. Copyrighted modern books and academic journals are strictly cited for
          scholarly verification without unauthorized text reproduction.
        </p>

        {/* Epistemic Taxonomy Guide */}
        <div className="mt-7 border border-[#2B2620] bg-[#13110F] p-5">
          <div className="flex items-center gap-2 font-mono text-xs text-[#C8A252] mb-3">
            <Scale className="h-4 w-4" />
            <span>EPISTEMIC CLASSIFICATION STANDARDS</span>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-5 text-xs">
            {EPISTEMIC_STANDARDS.map((item) => (
              <div key={item.status} className="border-t border-[#24201B] pt-2.5 md:border-t-0 md:pt-0">
                <p className="font-mono text-[#DFC07A]">{item.status}</p>
                <p className="mt-1 leading-relaxed text-[#9C9284]">{item.definition}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Category & Search Filters */}
        <div className="mt-7 flex flex-wrap gap-1.5">
          {SOURCE_CATEGORIES.map((cat) => (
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

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <select
            aria-label="Filter by epistemic classification"
            value={epistemicFilter}
            onChange={(e) => setEpistemicFilter(e.target.value as 'All' | EpistemicStatus)}
            className="border border-[#2B2620] bg-[#141210] px-3 py-2 text-xs text-[#CFC6B6]"
          >
            <option value="All">All Epistemic Classifications</option>
            {EPISTEMIC_STANDARDS.map((e) => (
              <option key={e.status} value={e.status}>
                {e.status}
              </option>
            ))}
          </select>

          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9C9284]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter title, author, language, code..."
              className="w-64 border border-[#2B2620] bg-[#141210] py-2 pl-9 pr-3 text-xs text-[#F2ECE1] placeholder-[#7D7468] focus:border-[#C8A252] focus:outline-none"
            />
          </div>
        </div>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Source Catalogue Table / List */}
        <div className="lg:col-span-6 space-y-2.5">
          {filtered.length === 0 ? (
            <div className="border border-[#26211B] bg-[#13110F] p-10 text-center text-sm text-[#9C9284]">
              No catalogued sources match the active filters.
            </div>
          ) : (
            filtered.map((src) => {
              const selected = activeSource?.id === src.id;
              return (
                <button
                  key={src.id}
                  type="button"
                  onClick={() => setSelectedSourceId(src.id)}
                  className={`w-full border p-4 text-left transition-colors ${
                    selected
                      ? 'border-[#C8A252] bg-[#1B1712]'
                      : 'border-[#26211B] bg-[#13110F] hover:border-[#4A3D28]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                    <span className="text-[#C8A252]">{src.accessionCode}</span>
                    <span className="text-[#9C9284]">
                      {src.category} · {src.epistemicStatus}
                    </span>
                  </div>
                  <h2 className="mt-1.5 font-display text-xl text-[#F2ECE1]">{src.title}</h2>
                  <p className="mt-1 text-xs text-[#9C9284]">
                    {src.authorOrInstitution} · {src.publicationOrOriginDate}
                  </p>
                </button>
              );
            })
          )}
        </div>

        {/* Accession Detail Sheet */}
        <div className="lg:col-span-6">
          {activeSource && (
            <article className="lg:sticky lg:top-28 border border-[#2B2620] bg-[#141210] p-6 sm:p-8 space-y-6">
              <div className="flex items-start justify-between gap-4 border-b border-[#24201B] pb-5">
                <div>
                  <p className="font-mono text-xs text-[#C8A252]">
                    {activeSource.accessionCode} · {activeSource.category}
                  </p>
                  <h2 className="mt-2 font-display text-3xl text-[#F2ECE1]">{activeSource.title}</h2>
                  <p className="mt-1 text-sm text-[#CFC6B6]">{activeSource.authorOrInstitution}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    toggleBookmark({
                      id: `source-${activeSource.id}`,
                      itemType: 'source',
                      itemId: activeSource.id,
                      title: activeSource.title,
                      subtitle: `${activeSource.accessionCode} · ${activeSource.category}`,
                      route: `/research?source=${activeSource.id}`,
                    })
                  }
                  aria-label="Bookmark source"
                  className={`border p-2 ${
                    isBookmarked(`source-${activeSource.id}`)
                      ? 'border-[#C8A252] text-[#DFC07A]'
                      : 'border-[#2B2620] text-[#9C9284] hover:text-[#F2ECE1]'
                  }`}
                >
                  <Bookmark
                    className="h-4 w-4"
                    fill={isBookmarked(`source-${activeSource.id}`) ? 'currentColor' : 'none'}
                  />
                </button>
              </div>

              <p className="text-sm leading-[1.8] text-[#CFC6B6]">{activeSource.summary}</p>

              <dl className="grid grid-cols-1 gap-4 border-y border-[#24201B] py-5 sm:grid-cols-2 text-xs">
                <div>
                  <dt className="font-mono text-[#9C9284]">DATE / ORIGIN</dt>
                  <dd className="mt-1 text-[#F2ECE1]">{activeSource.publicationOrOriginDate}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[#9C9284]">LANGUAGE</dt>
                  <dd className="mt-1 text-[#F2ECE1]">{activeSource.language}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[#9C9284]">TEXTUAL STATUS</dt>
                  <dd className="mt-1 text-[#F2ECE1]">{activeSource.originalOrTranslated}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[#9C9284]">EPISTEMIC STANDING</dt>
                  <dd className="mt-1 text-[#DFC07A]">{activeSource.epistemicStatus}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="font-mono text-[#9C9284]">LOCATOR / INSCRIPTION IDENTIFIER</dt>
                  <dd className="mt-1 text-[#F2ECE1] font-mono">{activeSource.identifierOrPages}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="font-mono text-[#9C9284]">COPYRIGHT & LICENSING</dt>
                  <dd className="mt-1 text-[#A69C8E]">{activeSource.licensingAndCopyright}</dd>
                </div>
              </dl>

              {activeSource.digitalLink && (
                <a
                  href={activeSource.digitalLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-[#5C4B2C] px-4 py-2 text-xs text-[#DFC07A] hover:bg-[#1E1913]"
                >
                  Open External Archival Facsimile
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}

              {/* Linked Archive Citations */}
              {linkedCitations.length > 0 && (
                <div>
                  <p className="font-mono text-xs text-[#C8A252] mb-2.5">
                    HISTORICAL CLAIMS SUPPORTED BY THIS SOURCE ({linkedCitations.length})
                  </p>
                  <ul className="space-y-2.5 text-xs">
                    {linkedCitations.map((cit) => (
                      <li key={cit.id} className="border border-[#24201B] bg-[#11100E] p-3">
                        <div className="flex items-center justify-between font-mono text-[10px] text-[#9C9284]">
                          <span className="text-[#C8A252]">{cit.epistemicStatus}</span>
                          <span>{cit.locator}</span>
                        </div>
                        <p className="mt-1.5 text-[#CFC6B6]">{cit.claim}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Related Dynasties */}
              {activeSource.relatedDynastyIds.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 text-xs pt-2">
                  <span className="text-[#9C9284]">Linked Polities:</span>
                  {activeSource.relatedDynastyIds.map((did) => {
                    const dyn = snapshot.dynasties.find((d) => d.id === did);
                    if (!dyn) return null;
                    return (
                      <button
                        key={did}
                        type="button"
                        onClick={() => navigate(`/dynasties/${did}`)}
                        className="border border-[#2B2620] px-2.5 py-1 text-[#DFC07A] hover:border-[#C8A252]"
                      >
                        {dyn.name}
                      </button>
                    );
                  })}
                </div>
              )}
            </article>
          )}
        </div>
      </div>
    </div>
  );
}
