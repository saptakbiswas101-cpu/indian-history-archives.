import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  MapPin,
  Scale,
  Type as TypeIcon,
} from 'lucide-react';
import { useArchive, type FontScale } from '../context/ArchiveContext';

const FONT_SCALE_CLASSES: Record<FontScale, string> = {
  sm: 'text-[15px] leading-[1.78]',
  md: 'text-[17px] leading-[1.84]',
  lg: 'text-[19px] leading-[1.88]',
  xl: 'text-[21px] leading-[1.92]',
};

export function ChapterReaderView({ chapterId }: { chapterId: string }) {
  const {
    snapshot,
    navigate,
    fontScale,
    setFontScale,
    toggleBookmark,
    isBookmarked,
    readingProgress,
    updateProgress,
  } = useArchive();

  const [scrollPct, setScrollPct] = useState(0);
  const [highlightedCitation, setHighlightedCitation] = useState<string | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [revealedQuestions, setRevealedQuestions] = useState<Record<string, boolean>>({});

  const chapter = snapshot.chapters.find((c) => c.id === chapterId && c.status === 'Published');
  const dynasty = chapter
    ? snapshot.dynasties.find((d) => d.id === chapter.dynastyId)
    : undefined;

  const siblingChapters = useMemo(() => {
    if (!chapter) return [];
    return snapshot.chapters
      .filter((c) => c.dynastyId === chapter.dynastyId && c.status === 'Published')
      .sort((a, b) => a.chapterNumber - b.chapterNumber);
  }, [snapshot.chapters, chapter]);

  const chapterCitations = useMemo(() => {
    if (!chapter) return [];
    return chapter.citationIds
      .map((cid) => snapshot.citations.find((c) => c.id === cid))
      .filter((c): c is NonNullable<typeof c> => Boolean(c));
  }, [snapshot.citations, chapter]);

  const chapterSources = useMemo(() => {
    if (!chapter) return [];
    return chapter.sourceIds
      .map((sid) => snapshot.sources.find((s) => s.id === sid && s.status === 'Published'))
      .filter((s): s is NonNullable<typeof s> => Boolean(s));
  }, [snapshot.sources, chapter]);

  const chapterQuestions = useMemo(() => {
    if (!chapter) return [];
    return snapshot.questions.filter(
      (q) => q.chapterId === chapter.id && q.status === 'Published'
    );
  }, [snapshot.questions, chapter]);

  const relatedChapters = useMemo(() => {
    if (!chapter) return [];
    return chapter.relatedChapterIds
      .map((rid) => snapshot.chapters.find((c) => c.id === rid && c.status === 'Published'))
      .filter((c): c is NonNullable<typeof c> => Boolean(c));
  }, [snapshot.chapters, chapter]);

  const mapPlaces = useMemo(() => {
    if (!chapter?.mapPlaceIds) return [];
    return chapter.mapPlaceIds
      .map((pid) => snapshot.places.find((p) => p.id === pid))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));
  }, [snapshot.places, chapter]);

  // Track reading scroll progress
  useEffect(() => {
    if (!chapter) return;
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) return;
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100)));
      setScrollPct(pct);
      if (pct >= 10) {
        updateProgress(chapter.id, pct);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [chapter, updateProgress]);

  if (!chapter || !dynasty) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h1 className="font-display text-3xl text-[#F2ECE1]">Chapter Unavailable</h1>
        <p className="mt-2 text-sm text-[#9C9284]">
          This chapter is either unpublished or still undergoing editorial review.
        </p>
        <button
          type="button"
          onClick={() => navigate('/dynasties')}
          className="mt-6 border border-[#5C4B2C] px-4 py-2 text-xs text-[#DFC07A]"
        >
          Browse Dynasties
        </button>
      </div>
    );
  }

  const currentIndex = siblingChapters.findIndex((c) => c.id === chapter.id);
  const prevChapter = currentIndex > 0 ? siblingChapters[currentIndex - 1] : null;
  const nextChapter =
    currentIndex >= 0 && currentIndex < siblingChapters.length - 1
      ? siblingChapters[currentIndex + 1]
      : null;

  const bookmarkId = `chapter-${chapter.id}`;
  const saved = isBookmarked(bookmarkId);

  const jumpToCitation = (citId: string) => {
    setHighlightedCitation(citId);
    document.getElementById(`footnote-${citId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => setHighlightedCitation(null), 2400);
  };

  return (
    <div className="relative">
      {/* Continuous Reading Progress Bar */}
      <div className="sticky top-[65px] md:top-[101px] z-30 h-[2px] w-full bg-[#1C1814]">
        <div
          className="h-full bg-[#C8A252] transition-[width] duration-150"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 py-10">
        {/* Breadcrumb & Reader Utility Controls */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#24201B] pb-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#9C9284]">
            <button
              type="button"
              onClick={() => navigate(`/dynasties/${dynasty.id}`)}
              className="inline-flex items-center gap-1.5 text-[#DFC07A] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {dynasty.name}
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-mono">Chapter {chapter.chapterNumber}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{Math.max(scrollPct, readingProgress[chapter.id] || 0)}% progress</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Font size selector */}
            <div
              className="flex items-center border border-[#2B2620] bg-[#13110F]"
              role="group"
              aria-label="Reading font size"
            >
              <span className="px-2.5 text-[#9C9284]" title="Adjust reading size">
                <TypeIcon className="h-3.5 w-3.5" />
              </span>
              {(['sm', 'md', 'lg', 'xl'] as FontScale[]).map((sz, i) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setFontScale(sz)}
                  className={`px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                    fontScale === sz
                      ? 'bg-[#262018] text-[#DFC07A]'
                      : 'text-[#9C9284] hover:text-[#F2ECE1]'
                  }`}
                >
                  {['A-', 'A', 'A+', 'XL'][i]}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                toggleBookmark({
                  id: bookmarkId,
                  itemType: 'chapter',
                  itemId: chapter.id,
                  title: `Ch. ${chapter.chapterNumber}: ${chapter.title}`,
                  subtitle: `${dynasty.name} · ${chapter.chronologySpan}`,
                  route: `/chapters/${chapter.id}`,
                })
              }
              className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs transition-colors ${
                saved
                  ? 'border-[#C8A252] bg-[#211C15] text-[#DFC07A]'
                  : 'border-[#2B2620] text-[#CFC6B6] hover:border-[#5C4B2C]'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" fill={saved ? 'currentColor' : 'none'} />
              <span>{saved ? 'Saved' : 'Bookmark'}</span>
            </button>
          </div>
        </div>

        {/* 3-COLUMN BOOK READING INTERFACE */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* LEFT SIDEBAR: Chapter Navigation & Section Anchors */}
          <aside className="lg:col-span-3 order-2 lg:order-1">
            <div className="lg:sticky lg:top-32 space-y-6">
              <div className="border border-[#26211B] bg-[#13110F] p-5">
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#C8A252]">
                  {dynasty.name.toUpperCase()} VOLUME
                </p>
                <ul className="mt-4 space-y-2">
                  {siblingChapters.map((sib) => {
                    const isCurrent = sib.id === chapter.id;
                    const prog = readingProgress[sib.id] || 0;
                    return (
                      <li key={sib.id}>
                        <button
                          type="button"
                          onClick={() => navigate(`/chapters/${sib.id}`)}
                          className={`w-full border px-3 py-2.5 text-left transition-colors ${
                            isCurrent
                              ? 'border-[#5C4B2C] bg-[#1D1812] text-[#DFC07A]'
                              : 'border-transparent hover:border-[#2B2620] hover:bg-[#171411] text-[#CFC6B6]'
                          }`}
                        >
                          <div className="flex items-center justify-between font-mono text-[10px] text-[#9C9284]">
                            <span>CH. {String(sib.chapterNumber).padStart(2, '0')}</span>
                            {prog > 0 && <span>{prog}%</span>}
                          </div>
                          <p className="mt-1 text-xs leading-snug">{sib.title}</p>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="border border-[#26211B] bg-[#13110F] p-5">
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#C8A252]">
                  IN THIS CHAPTER
                </p>
                <nav className="mt-3 space-y-2 text-xs">
                  {chapter.sections.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="block text-[#A69C8E] hover:text-[#DFC07A] transition-colors"
                    >
                      {sec.heading}
                    </a>
                  ))}
                  <a
                    href="#evidence-debates"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('evidence-debates')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="block text-[#A69C8E] hover:text-[#DFC07A]"
                  >
                    Historical Evidence & Debates
                  </a>
                  <a
                    href="#bibliography"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('bibliography')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="block text-[#A69C8E] hover:text-[#DFC07A]"
                  >
                    Citations & Bibliography
                  </a>
                  {chapterQuestions.length > 0 && (
                    <a
                      href="#chapter-assessment"
                      onClick={(e) => {
                        e.preventDefault();
                        document
                          .getElementById('chapter-assessment')
                          ?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="block text-[#C8A252] hover:text-[#DFC07A]"
                    >
                      Chapter Assessment ({chapterQuestions.length})
                    </a>
                  )}
                </nav>
              </div>
            </div>
          </aside>

          {/* MAIN READING SECTION */}
          <article className="lg:col-span-6 order-1 lg:order-2">
            <header className="border-b border-[#2B2620] pb-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#9C9284]">
                <span className="font-mono text-[#C8A252]">
                  CHAPTER {String(chapter.chapterNumber).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{chapter.chronologySpan}</span>
                <span aria-hidden="true">·</span>
                <span>{chapter.readingMinutes} min academic reading</span>
              </div>
              <h1 className="mt-3 font-display text-4xl sm:text-5xl text-[#F4EFE6] leading-[1.12] text-balance">
                {chapter.title}
              </h1>
              <p className="mt-3 text-base italic text-[#BDB3A3]">{chapter.subtitle}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#8E8477]">
                <span>Compiled by {chapter.author}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">Last verified: {chapter.lastReviewed}</span>
              </div>
            </header>

            {/* Long-Form Body Prose */}
            <div className={`mt-8 max-w-[68ch] text-[#E6DFD3] ${FONT_SCALE_CLASSES[fontScale]}`}>
              <p className="editorial-dropcap">{chapter.introduction}</p>

              <div className="mt-10 space-y-11">
                {chapter.sections.map((section) => (
                  <section key={section.id} id={section.id} className="scroll-mt-32 space-y-5">
                    <h2 className="font-display text-3xl text-[#F4EFE6] border-b border-[#24201B] pb-2">
                      {section.heading}
                    </h2>

                    {section.paragraphs.map((para, pIdx) => (
                      <p key={pIdx}>
                        {para}
                        {pIdx === section.paragraphs.length - 1 &&
                          section.citationIds &&
                          section.citationIds.length > 0 && (
                            <span className="ml-1.5 inline-flex gap-1 align-super text-[11px] font-mono">
                              {section.citationIds.map((cid) => {
                                const num = chapterCitations.findIndex((c) => c.id === cid) + 1;
                                if (num <= 0) return null;
                                return (
                                  <button
                                    key={cid}
                                    type="button"
                                    onClick={() => jumpToCitation(cid)}
                                    className="text-[#C8A252] hover:text-[#DFC07A] underline"
                                    title="Jump to citation footnote"
                                  >
                                    [{num}]
                                  </button>
                                );
                              })}
                            </span>
                          )}
                      </p>
                    ))}

                    {section.pullQuote && (
                      <blockquote className="my-7 border-y border-[#3B3123] bg-[#14110E] px-6 py-6 text-center">
                        <p className="font-display text-2xl italic leading-relaxed text-[#E9DFC8]">
                          {section.pullQuote.text}
                        </p>
                        <footer className="mt-3 text-xs text-[#A69C8E]">
                          — {section.pullQuote.attribution}
                        </footer>
                      </blockquote>
                    )}

                    {section.subsections &&
                      section.subsections.map((sub, sIdx) => (
                        <div key={sIdx} className="pt-2 space-y-3">
                          <h3 className="font-display text-2xl text-[#DFC07A]">
                            {sub.subheading}
                          </h3>
                          {sub.paragraphs.map((sp, spIdx) => (
                            <p key={spIdx} className="text-[#D8CFC0]">
                              {sp}
                            </p>
                          ))}
                        </div>
                      ))}
                  </section>
                ))}
              </div>
            </div>

            {/* Historical Evidence & Historiographical Debates */}
            <section
              id="evidence-debates"
              className="mt-14 scroll-mt-32 space-y-8 border-t border-[#2B2620] pt-10"
            >
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-[#C8A252]">
                  <Scale className="h-4 w-4" />
                  <span>EPISTEMIC ASSESSMENT</span>
                </div>
                <h2 className="mt-1.5 font-display text-3xl text-[#F2ECE1]">
                  Historical Evidence & Scholarly Debates
                </h2>
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-xl text-[#DFC07A]">Primary Evidence Matrix</h3>
                <ul className="divide-y divide-[#231F1A] border border-[#26211B] bg-[#13110F]">
                  {chapter.historicalEvidence.map((ev, i) => {
                    const src = snapshot.sources.find((s) => s.id === ev.sourceId);
                    return (
                      <li key={i} className="p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-mono text-[#C8A252]">{ev.epistemicStatus}</span>
                          {src && (
                            <button
                              type="button"
                              onClick={() => navigate(`/research?source=${src.id}`)}
                              className="font-mono text-[11px] text-[#9C9284] hover:text-[#DFC07A]"
                            >
                              Source: {src.accessionCode} →
                            </button>
                          )}
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-[#CFC6B6]">
                          {ev.statement}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {chapter.historicalDebates.length > 0 && (
                <div className="space-y-4">
                  <h3 className="font-display text-xl text-[#DFC07A]">
                    Historiographical Debates & Open Questions
                  </h3>
                  <div className="space-y-4">
                    {chapter.historicalDebates.map((deb, i) => (
                      <div key={i} className="border border-[#2B2620] bg-[#141210] p-5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-display text-xl text-[#F2ECE1]">{deb.topic}</h4>
                          <span className="font-mono text-[11px] text-[#C8A252]">
                            {deb.epistemicStatus}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-[#A69C8E]">
                          {deb.perspectives}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* BOTTOM SECTION: References, Bibliography & Chapter Assessment */}
            <section
              id="bibliography"
              className="mt-14 scroll-mt-32 border-t border-[#2B2620] pt-10 space-y-8"
            >
              <div>
                <h2 className="font-display text-3xl text-[#F2ECE1]">
                  Citations & Source Bibliography
                </h2>
                <ol className="mt-5 space-y-3">
                  {chapterCitations.map((cit, idx) => {
                    const src = snapshot.sources.find((s) => s.id === cit.sourceId);
                    const isActive = highlightedCitation === cit.id;
                    return (
                      <li
                        key={cit.id}
                        id={`footnote-${cit.id}`}
                        className={`border p-4 text-xs transition-colors ${
                          isActive
                            ? 'border-[#C8A252] bg-[#211B13]'
                            : 'border-[#24201B] bg-[#12100E]'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[#C8A252]">
                            [{idx + 1}] {cit.epistemicStatus}
                          </span>
                          <span className="font-mono text-[#9C9284]">{cit.locator}</span>
                        </div>
                        <p className="mt-1.5 text-sm text-[#E0D8CA]">{cit.claim}</p>
                        {src && (
                          <button
                            type="button"
                            onClick={() => navigate(`/research?source=${src.id}`)}
                            className="mt-2 text-[11px] text-[#C8A252] hover:underline"
                          >
                            {src.title} — {src.authorOrInstitution} ({src.accessionCode})
                          </button>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div>
                <h3 className="font-display text-2xl text-[#F2ECE1]">Referenced Works</h3>
                <ul className="mt-3 divide-y divide-[#221E19] border-y border-[#221E19]">
                  {chapterSources.map((src) => (
                    <li key={src.id} className="py-3 text-xs">
                      <button
                        type="button"
                        onClick={() => navigate(`/research?source=${src.id}`)}
                        className="text-left hover:text-[#DFC07A]"
                      >
                        <span className="font-mono text-[#C8A252] mr-2">{src.accessionCode}</span>
                        <span className="text-sm text-[#F2ECE1]">{src.title}</span>
                        <span className="block mt-0.5 text-[#9C9284]">
                          {src.authorOrInstitution} · {src.publicationOrOriginDate} · {src.category}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Chapter-Specific Practice Assessment */}
            {chapterQuestions.length > 0 && (
              <section
                id="chapter-assessment"
                className="mt-14 scroll-mt-32 border border-[#342C22] bg-[#13110E] p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#26211B] pb-4">
                  <div>
                    <p className="font-mono text-xs text-[#C8A252]">CHAPTER ASSESSMENT</p>
                    <h2 className="mt-1 font-display text-3xl text-[#F2ECE1]">
                      Verify Your Comprehension
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/questions?chapter=${chapter.id}`)}
                    className="text-xs text-[#DFC07A] hover:underline"
                  >
                    Open Full Question Bank →
                  </button>
                </div>

                <div className="mt-6 space-y-6">
                  {chapterQuestions.map((q, qIdx) => {
                    const picked = selectedAnswers[q.id];
                    const revealed = revealedQuestions[q.id];
                    const isObjective = q.type === 'Multiple-Choice' || q.type === 'True or False';
                    return (
                      <div key={q.id} className="border-b border-[#221E19] pb-6 last:border-b-0 last:pb-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#9C9284]">
                          <span className="font-mono text-[#C8A252]">Q{qIdx + 1}</span>
                          <span aria-hidden="true">·</span>
                          <span>{q.type}</span>
                          <span aria-hidden="true">·</span>
                          <span>{q.difficulty}</span>
                        </div>
                        <p className="mt-2 text-base text-[#F2ECE1]">{q.prompt}</p>

                        {isObjective && q.options && (
                          <div className="mt-3 space-y-2">
                            {q.options.map((opt) => {
                              const chosen = picked === opt;
                              const isCorrect = opt === q.answer;
                              let cls =
                                'border-[#2A241E] bg-[#161310] text-[#CFC6B6] hover:border-[#5C4B2C]';
                              if (revealed && isCorrect) {
                                cls = 'border-[#5F8A64] bg-[#152017] text-[#E6F4E8]';
                              } else if (revealed && chosen && !isCorrect) {
                                cls = 'border-[#9E4F46] bg-[#241413] text-[#F4D9D6]';
                              } else if (chosen) {
                                cls = 'border-[#C8A252] bg-[#211C15] text-[#DFC07A]';
                              }
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => {
                                    setSelectedAnswers((prev) => ({ ...prev, [q.id]: opt }));
                                    setRevealedQuestions((prev) => ({ ...prev, [q.id]: true }));
                                  }}
                                  className={`block w-full border px-4 py-2.5 text-left text-sm transition-colors ${cls}`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {!isObjective && !revealed && (
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedQuestions((prev) => ({ ...prev, [q.id]: true }))
                            }
                            className="mt-3 border border-[#5C4B2C] px-3.5 py-1.5 text-xs text-[#DFC07A] hover:bg-[#1E1913]"
                          >
                            Reveal Model Scholarly Answer & Citations
                          </button>
                        )}

                        {revealed && (
                          <div className="mt-4 border border-[#2C261F] bg-[#171410] p-4 text-xs leading-relaxed">
                            <p className="inline-flex items-center gap-1.5 font-mono text-[#C8A252]">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              ANSWER & EXPLANATION
                            </p>
                            <p className="mt-2 text-sm text-[#F2ECE1]">{q.answer}</p>
                            <p className="mt-2 text-[#A69C8E]">{q.explanation}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Chapter Pagination */}
            <nav
              aria-label="Chapter pagination"
              className="mt-12 grid grid-cols-1 gap-4 border-t border-[#26211B] pt-8 sm:grid-cols-2"
            >
              {prevChapter ? (
                <button
                  type="button"
                  onClick={() => navigate(`/chapters/${prevChapter.id}`)}
                  className="border border-[#26211B] bg-[#13110F] p-5 text-left hover:border-[#5C4B2C]"
                >
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#9C9284]">
                    <ArrowLeft className="h-3 w-3" /> Previous Chapter
                  </span>
                  <p className="mt-1.5 font-display text-xl text-[#F2ECE1]">
                    Ch. {prevChapter.chapterNumber}: {prevChapter.title}
                  </p>
                </button>
              ) : (
                <div />
              )}

              {nextChapter ? (
                <button
                  type="button"
                  onClick={() => navigate(`/chapters/${nextChapter.id}`)}
                  className="border border-[#26211B] bg-[#13110F] p-5 text-right hover:border-[#5C4B2C]"
                >
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#9C9284]">
                    Next Chapter <ArrowRight className="h-3 w-3" />
                  </span>
                  <p className="mt-1.5 font-display text-xl text-[#F2ECE1]">
                    Ch. {nextChapter.chapterNumber}: {nextChapter.title}
                  </p>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => navigate(`/dynasties/${dynasty.id}`)}
                  className="border border-[#26211B] bg-[#13110F] p-5 text-right hover:border-[#5C4B2C]"
                >
                  <span className="font-mono text-[11px] text-[#C8A252]">Return to Monograph</span>
                  <p className="mt-1.5 font-display text-xl text-[#F2ECE1]">{dynasty.name}</p>
                </button>
              )}
            </nav>
          </article>

          {/* RIGHT SIDEBAR: Key Dates, Personalities, Sites & Related Topics */}
          <aside className="lg:col-span-3 order-3">
            <div className="lg:sticky lg:top-32 space-y-6">
              {/* Key Dates */}
              <div className="border border-[#26211B] bg-[#13110F] p-5">
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#C8A252]">
                  KEY CHRONOLOGY
                </p>
                <dl className="mt-4 space-y-3.5 text-xs">
                  {chapter.keyDates.map((kd, i) => (
                    <div key={i} className="border-b border-[#221E19] pb-3 last:border-b-0 last:pb-0">
                      <dt className="font-mono text-[#DFC07A]">{kd.date}</dt>
                      <dd className="mt-1 leading-relaxed text-[#A69C8E]">{kd.event}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Important Personalities */}
              <div className="border border-[#26211B] bg-[#13110F] p-5">
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#C8A252]">
                  KEY PERSONALITIES
                </p>
                <ul className="mt-4 space-y-3 text-xs">
                  {chapter.keyPersonalities.map((kp, i) => (
                    <li key={i} className="border-b border-[#221E19] pb-2.5 last:border-b-0 last:pb-0">
                      {kp.figureId ? (
                        <button
                          type="button"
                          onClick={() => navigate(`/figures/${kp.figureId}`)}
                          className="font-display text-base text-[#DFC07A] hover:underline text-left"
                        >
                          {kp.name} →
                        </button>
                      ) : (
                        <p className="font-display text-base text-[#F2ECE1]">{kp.name}</p>
                      )}
                      <p className="mt-0.5 text-[#9C9284]">{kp.role}</p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Geographic Reference Links */}
              {mapPlaces.length > 0 && (
                <div className="border border-[#26211B] bg-[#13110F] p-5">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-[#C8A252]">
                    GEOGRAPHIC LOCI
                  </p>
                  <ul className="mt-3 space-y-2 text-xs">
                    {mapPlaces.map((pl) => (
                      <li key={pl.id}>
                        <button
                          type="button"
                          onClick={() => navigate(`/maps?place=${pl.id}`)}
                          className="inline-flex items-center gap-1.5 text-[#CFC6B6] hover:text-[#DFC07A]"
                        >
                          <MapPin className="h-3.5 w-3.5 text-[#C8A252]" />
                          <span>{pl.name}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Related Chapters */}
              {relatedChapters.length > 0 && (
                <div className="border border-[#26211B] bg-[#13110F] p-5">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-[#C8A252]">
                    RELATED CHAPTERS
                  </p>
                  <ul className="mt-3 space-y-2.5 text-xs">
                    {relatedChapters.map((rc) => (
                      <li key={rc.id}>
                        <button
                          type="button"
                          onClick={() => navigate(`/chapters/${rc.id}`)}
                          className="text-left text-[#CFC6B6] hover:text-[#DFC07A] leading-snug"
                        >
                          Ch. {rc.chapterNumber}: {rc.title}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
