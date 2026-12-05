import { useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  GitBranch,
  Library,
} from 'lucide-react';
import { ArchivalImage } from '../components/ArchivalImage';
import { useArchive } from '../context/ArchiveContext';
import type { LineageNode } from '../types/archive';

function LineageBranch({ node, depth = 0 }: { node: LineageNode; depth?: number }) {
  return (
    <div className={depth > 0 ? 'ml-5 border-l border-[#2F2922] pl-4 pt-3' : ''}>
      <div className="border border-[#2A241E] bg-[#161310] px-4 py-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-display text-lg text-[#F2ECE1]">{node.name}</p>
          {node.reign && <span className="font-mono text-xs text-[#C8A252]">{node.reign}</span>}
        </div>
        {(node.relationToParent || node.uncertainLink) && (
          <p className="mt-1 text-xs text-[#9C9284]">
            {node.relationToParent}
            {node.uncertainLink ? ' · Genealogical link debated in primary sources' : ''}
          </p>
        )}
      </div>
      {node.children && node.children.length > 0 && (
        <div className="space-y-1">
          {node.children.map((child) => (
            <LineageBranch key={child.id} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export function DynastyDetailView({ dynastyId }: { dynastyId: string }) {
  const { snapshot, navigate, toggleBookmark, isBookmarked, readingProgress } = useArchive();

  const dynasty = snapshot.dynasties.find((d) => d.id === dynastyId && d.status === 'Published');

  const publishedChapters = useMemo(
    () =>
      snapshot.chapters
        .filter((c) => c.dynastyId === dynastyId && c.status === 'Published')
        .sort((a, b) => a.chapterNumber - b.chapterNumber),
    [snapshot.chapters, dynastyId]
  );

  const sources = useMemo(() => {
    if (!dynasty) return [];
    return snapshot.sources.filter(
      (s) => s.status === 'Published' && dynasty.sourceIds.includes(s.id)
    );
  }, [snapshot.sources, dynasty]);

  if (!dynasty) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h1 className="font-display text-3xl text-[#F2ECE1]">Dynasty Record Unavailable</h1>
        <p className="mt-2 text-sm text-[#9C9284]">
          This polity either does not exist or is currently unpublished in editorial review.
        </p>
        <button
          type="button"
          onClick={() => navigate('/dynasties')}
          className="mt-6 border border-[#5C4B2C] px-4 py-2 text-xs text-[#DFC07A]"
        >
          Return to Dynasties Directory
        </button>
      </div>
    );
  }

  const bookmarkId = `dynasty-${dynasty.id}`;
  const saved = isBookmarked(bookmarkId);

  const monographSections = [
    { id: 'origin', title: 'Origin & Historiographical Provenance', body: dynasty.origin },
    { id: 'administration', title: 'Administration & Governance', body: dynasty.administration },
    { id: 'military', title: 'Military Organisation', body: dynasty.militaryOrganisation },
    { id: 'economy', title: 'Economy, Agrarian Base & Commerce', body: dynasty.economy },
    { id: 'society', title: 'Society & Social Structure', body: dynasty.society },
    { id: 'religion', title: 'Religion & Philosophy', body: dynasty.religionAndPhilosophy },
    { id: 'art', title: 'Art & Architecture', body: dynasty.artAndArchitecture },
    { id: 'literature', title: 'Literature & Intellectual Culture', body: dynasty.literatureAndCulture },
    { id: 'wars', title: 'Important Wars & Campaigns', body: dynasty.importantWars },
    { id: 'foreign', title: 'Foreign & Diplomatic Relations', body: dynasty.foreignRelations },
    { id: 'decline', title: 'Decline & Political Succession', body: dynasty.declineAndSuccession },
    { id: 'legacy', title: 'Historical Legacy', body: dynasty.historicalLegacy },
  ];

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-12">
      <div className="mb-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigate('/dynasties')}
          className="inline-flex items-center gap-2 text-xs text-[#9C9284] hover:text-[#DFC07A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All Dynasties & Kingdoms
        </button>

        <button
          type="button"
          onClick={() =>
            toggleBookmark({
              id: bookmarkId,
              itemType: 'dynasty',
              itemId: dynasty.id,
              title: dynasty.name,
              subtitle: dynasty.chronologyLabel,
              route: `/dynasties/${dynasty.id}`,
            })
          }
          className={`inline-flex items-center gap-2 border px-3.5 py-1.5 text-xs transition-colors ${
            saved
              ? 'border-[#C8A252] bg-[#211C15] text-[#DFC07A]'
              : 'border-[#2B2620] text-[#CFC6B6] hover:border-[#5C4B2C]'
          }`}
        >
          <Bookmark className="h-3.5 w-3.5" fill={saved ? 'currentColor' : 'none'} />
          <span>{saved ? 'Bookmarked' : 'Bookmark Monograph'}</span>
        </button>
      </div>

      {/* Monograph Header */}
      <header className="grid grid-cols-1 gap-8 border-b border-[#26211B] pb-10 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#9C9284]">
              <span className="font-mono text-[#C8A252]">{dynasty.collectionGroup}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{dynasty.chronologyLabel}</span>
            </div>
            <h1 className="mt-3 font-display text-4xl sm:text-6xl text-[#F2ECE1] text-balance">
              {dynasty.name}
            </h1>
            {dynasty.alternateNames && dynasty.alternateNames.length > 0 && (
              <p className="mt-2 text-sm italic text-[#9C9284]">
                Also attested as: {dynasty.alternateNames.join(' · ')}
              </p>
            )}
            <p className="mt-6 text-base leading-[1.8] text-[#CFC6B6] editorial-dropcap max-w-[68ch]">
              {dynasty.introduction}
            </p>
          </div>

          {/* Accession Metadata Definition List */}
          <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-[#26211B] pt-6 sm:grid-cols-2 text-xs">
            <div>
              <dt className="font-mono text-[#9C9284]">FOUNDER</dt>
              <dd className="mt-1 text-sm text-[#F2ECE1]">{dynasty.founder}</dd>
            </div>
            <div>
              <dt className="font-mono text-[#9C9284]">CAPITAL CITIES</dt>
              <dd className="mt-1 text-sm text-[#F2ECE1]">{dynasty.capitals.join('; ')}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="font-mono text-[#9C9284]">GEOGRAPHICAL EXTENT</dt>
              <dd className="mt-1 text-sm leading-relaxed text-[#CFC6B6]">
                {dynasty.geographicalExtent}
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-5">
          <ArchivalImage
            plateKey={dynasty.plateKey}
            alt={dynasty.name}
            aspectClass="aspect-[4/3] lg:h-full"
            showCaption
          />
        </div>
      </header>

      {/* Book-Like Chapter Syllabus Band */}
      <section className="mt-12 border border-[#3B3123] bg-[#14120F] p-6 sm:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[#26211B] pb-4">
          <div>
            <p className="font-mono text-xs tracking-[0.16em] text-[#C8A252]">
              BOOK-LIKE CHAPTER SYSTEM
            </p>
            <h2 className="mt-1 font-display text-3xl text-[#F2ECE1]">
              {dynasty.name} — Volume Chapters
            </h2>
          </div>
          {publishedChapters.length > 0 && (
            <button
              type="button"
              onClick={() => navigate(`/chapters/${publishedChapters[0].id}`)}
              className="inline-flex items-center gap-2 border border-[#C8A252] bg-[#C8A252] px-4 py-2 text-xs font-medium text-[#0D0C0B] hover:bg-[#DFC07A] whitespace-nowrap shrink-0"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Start Reading Chapter 1
            </button>
          )}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {dynasty.chapterSyllabus.map((item) => {
            const linkedChapter = item.chapterId
              ? publishedChapters.find((c) => c.id === item.chapterId)
              : undefined;
            const prog = linkedChapter ? readingProgress[linkedChapter.id] || 0 : 0;

            return (
              <div
                key={item.number}
                className={`flex flex-col justify-between border p-5 ${
                  linkedChapter
                    ? 'border-[#2E2821] bg-[#171411] hover:border-[#5C4B2C] transition-colors'
                    : 'border-[#221E19] bg-[#11100E] opacity-80'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-[#C8A252]">
                      Chapter {String(item.number).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-[11px] text-[#9C9284]">
                      {linkedChapter
                        ? `Published · ${linkedChapter.readingMinutes} min`
                        : `${item.status} (In Editorial Pipeline)`}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl text-[#F2ECE1]">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A69C8E]">{item.focus}</p>
                </div>

                <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#231F1A]">
                  {linkedChapter ? (
                    <>
                      <span className="font-mono text-[11px] text-[#9C9284]">
                        {prog > 0 ? `${prog}% read` : 'Ready to read'}
                      </span>
                      <button
                        type="button"
                        onClick={() => navigate(`/chapters/${linkedChapter.id}`)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#DFC07A] hover:underline"
                      >
                        Open Chapter Reader <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </>
                  ) : (
                    <span className="text-[11px] italic text-[#7D7468]">
                      Scheduled archival volume — never filled with unverified text
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main Monograph Content + Sticky Section Navigator */}
      <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-28 border border-[#26211B] bg-[#13110F] p-5">
            <p className="font-mono text-xs text-[#C8A252] mb-3">MONOGRAPH SECTIONS</p>
            <nav className="space-y-1.5 text-xs">
              {monographSections.map((sec, idx) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="block py-1 text-[#A69C8E] hover:text-[#DFC07A] transition-colors"
                >
                  <span className="font-mono text-[#7D7468] mr-2">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  {sec.title}
                </a>
              ))}
              <a
                href="#succession"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('succession')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="block py-1 text-[#A69C8E] hover:text-[#DFC07A]"
              >
                <span className="font-mono text-[#7D7468] mr-2">13</span>
                Successive Rulers & Lineage
              </a>
              <a
                href="#sources"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('sources')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="block py-1 text-[#A69C8E] hover:text-[#DFC07A]"
              >
                <span className="font-mono text-[#7D7468] mr-2">14</span>
                Primary & Secondary Sources
              </a>
            </nav>
          </div>
        </aside>

        <div className="lg:col-span-9 space-y-12">
          {monographSections.map((sec) => (
            <section key={sec.id} id={sec.id} className="scroll-mt-28 border-b border-[#221E19] pb-8">
              <h2 className="font-display text-3xl text-[#F2ECE1]">{sec.title}</h2>
              <p className="mt-4 max-w-[70ch] text-base leading-[1.82] text-[#CFC6B6]">
                {sec.body}
              </p>
            </section>
          ))}

          {/* Chronological Ruler List */}
          <section id="succession" className="scroll-mt-28 border-b border-[#221E19] pb-10">
            <h2 className="font-display text-3xl text-[#F2ECE1]">
              Chronological Succession of Rulers
            </h2>
            <div className="mt-5 overflow-x-auto border border-[#26211B]">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#26211B] bg-[#151310] text-xs font-mono text-[#C8A252]">
                  <tr>
                    <th className="px-4 py-3 font-medium">Ruler</th>
                    <th className="px-4 py-3 font-medium">Reign Period</th>
                    <th className="px-4 py-3 font-medium">Historical Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#221E19] bg-[#12100E]">
                  {dynasty.successiveRulers.map((r, i) => (
                    <tr key={i} className="hover:bg-[#171411]">
                      <td className="px-4 py-3.5 font-display text-lg text-[#F2ECE1]">
                        {r.rulerId ? (
                          <button
                            type="button"
                            onClick={() => navigate(`/figures/${r.rulerId}`)}
                            className="text-left text-[#DFC07A] underline decoration-[#5C4B2C] underline-offset-4 hover:text-[#F2ECE1]"
                          >
                            {r.name}
                          </button>
                        ) : (
                          r.name
                        )}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs text-[#CFC6B6] whitespace-nowrap">
                        {r.reignPeriod}
                        {r.uncertainDates && (
                          <span className="block text-[10px] text-[#9C9284]">
                            Approximate / debated
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-xs leading-relaxed text-[#A69C8E]">
                        {r.notes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Family-Tree / Dynastic Lineage Section */}
            {dynasty.familyTree && (
              <div className="mt-8 border border-[#26211B] bg-[#12100E] p-6">
                <div className="flex items-center gap-2 text-xs font-mono text-[#C8A252] mb-2">
                  <GitBranch className="h-4 w-4" />
                  <span>ATTESTED DYNASTIC LINEAGE</span>
                </div>
                {dynasty.familyTreeNote && (
                  <p className="mb-5 text-xs leading-relaxed text-[#9C9284]">
                    {dynasty.familyTreeNote}
                  </p>
                )}
                <LineageBranch node={dynasty.familyTree} />
              </div>
            )}
          </section>

          {/* Primary & Secondary Sources */}
          <section id="sources" className="scroll-mt-28">
            <div className="flex items-center gap-2 text-xs font-mono text-[#C8A252]">
              <Library className="h-4 w-4" />
              <span>VERIFIED BIBLIOGRAPHY</span>
            </div>
            <h2 className="mt-1 font-display text-3xl text-[#F2ECE1]">
              Primary & Secondary Sources
            </h2>
            <ul className="mt-5 divide-y divide-[#221E19] border-y border-[#221E19]">
              {sources.map((src) => (
                <li key={src.id} className="py-4">
                  <button
                    type="button"
                    onClick={() => navigate(`/research?source=${src.id}`)}
                    className="group block w-full text-left"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#9C9284]">
                      <span className="font-mono text-[#C8A252]">{src.accessionCode}</span>
                      <span aria-hidden="true">·</span>
                      <span>{src.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{src.epistemicStatus}</span>
                    </div>
                    <p className="mt-1 font-display text-xl text-[#F2ECE1] group-hover:text-[#DFC07A]">
                      {src.title}
                    </p>
                    <p className="mt-1 text-xs text-[#A69C8E]">
                      {src.authorOrInstitution} ({src.publicationOrOriginDate}) — {src.identifierOrPages}
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
