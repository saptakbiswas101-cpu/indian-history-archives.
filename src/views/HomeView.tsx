import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  HelpCircle,
  Library,
  Map,
  ScrollText,
  Search,
  Sparkles,
} from 'lucide-react';
import { ArchivalImage } from '../components/ArchivalImage';
import { useArchive } from '../context/ArchiveContext';
import { ARCHIVAL_MEDIA } from '../data/assets';
import { archiveApi } from '../services/archiveApi';

export function HomeView() {
  const { snapshot, navigate, setSearchOpen, openGuide, readingProgress } = useArchive();
  const [heroQuery, setHeroQuery] = useState('');

  const publishedDynasties = useMemo(
    () => snapshot.dynasties.filter((d) => d.status === 'Published'),
    [snapshot.dynasties]
  );
  const featuredDynasties = useMemo(
    () => publishedDynasties.filter((d) => d.featured),
    [publishedDynasties]
  );
  const featuredFigures = useMemo(
    () => snapshot.figures.filter((f) => f.status === 'Published' && f.featured),
    [snapshot.figures]
  );
  const publishedChapters = useMemo(
    () => snapshot.chapters.filter((c) => c.status === 'Published'),
    [snapshot.chapters]
  );
  const publishedSources = useMemo(
    () => snapshot.sources.filter((s) => s.status === 'Published'),
    [snapshot.sources]
  );

  // Representative recently added chapters spanning all 6 empires
  const recentChapters = useMemo(() => {
    const byDynasty: typeof publishedChapters = [];
    const order = ['maurya', 'ahom', 'chola', 'maratha', 'vijayanagara', 'gupta'];
    for (const id of order) {
      const ch = publishedChapters.find((c) => c.dynastyId === id);
      if (ch) byDynasty.push(ch);
    }
    return byDynasty;
  }, [publishedChapters]);

  const liveHeroResults = useMemo(() => {
    if (!heroQuery.trim()) return [];
    return archiveApi.searchPublished(snapshot, heroQuery).slice(0, 6);
  }, [snapshot, heroQuery]);

  const getDynastyName = (id: string) =>
    snapshot.dynasties.find((d) => d.id === id)?.name || id;

  return (
    <div className="bg-[#0D0C0B]">
      {/* HERO SECTION */}
      <section className="relative border-b border-[#26211B] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={ARCHIVAL_MEDIA.hero.url}
            alt={ARCHIVAL_MEDIA.hero.caption}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090807] via-[#0D0C0B]/88 to-[#0D0C0B]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C0B] via-transparent to-[#090807]/60" />
        </div>

        <div className="relative mx-auto max-w-[1400px] px-6 py-20 lg:py-28">
          <div className="max-w-3xl">
            <p className="font-mono text-xs tracking-[0.2em] text-[#C8A252]">
              DIGITAL HISTORICAL ENCYCLOPEDIA & RESEARCH ARCHIVE
            </p>
            <h1 className="mt-4 font-display text-5xl sm:text-6xl lg:text-7xl font-medium tracking-[0.03em] text-[#F4EFE6] text-balance leading-[1.06]">
              INDIAN HISTORY ARCHIVES
            </h1>
            <p className="mt-4 font-display text-2xl sm:text-3xl italic text-[#DFC07A]">
              Discover. Document. Preserve.
            </p>
            <p className="mt-6 max-w-2xl text-base sm:text-lg leading-[1.75] text-[#CFC6B6]">
              A free, publicly accessible scholarly archive documenting the complete history of the
              Indian subcontinent—connecting dynasties, rulers, regional traditions, annotated
              long-form chapters, epigraphic sources, and historical geography with strict academic
              transparency.
            </p>

            {/* Prominent Global Search Bar */}
            <div className="relative mt-9 max-w-2xl">
              <div className="flex items-center border border-[#3E352A] bg-[#12100E]/95 focus-within:border-[#C8A252] transition-colors">
                <Search className="ml-4 h-5 w-5 shrink-0 text-[#C8A252]" strokeWidth={1.5} />
                <input
                  type="text"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && liveHeroResults.length > 0) {
                      navigate(liveHeroResults[0].route);
                    }
                  }}
                  placeholder="Search dynasties, rulers, battles, chapters, places, or primary sources..."
                  className="w-full bg-transparent px-3.5 py-4 text-sm sm:text-base text-[#F2ECE1] placeholder-[#8A8073] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  className="mr-2 border border-[#2B2620] bg-[#1B1815] px-3 py-2 text-xs text-[#CFC6B6] hover:border-[#5C4B2C] hover:text-[#DFC07A] whitespace-nowrap shrink-0 transition-colors"
                >
                  Full Index
                </button>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#A69C8E]">
                <button
                  type="button"
                  onClick={openGuide}
                  className="inline-flex items-center gap-1.5 text-[#DFC07A] hover:underline"
                >
                  <HelpCircle className="h-3.5 w-3.5" />
                  <span>New to the Archive? Open Interactive Reader’s Guide</span>
                </button>
                <span aria-hidden="true" className="text-[#4A4136]">·</span>
                <span>Press <kbd className="font-mono text-[#CFC6B6]">/</kbd> anytime to search</span>
              </div>

              {/* Instant Dropdown Results */}
              {liveHeroResults.length > 0 && (
                <div className="absolute left-0 right-0 top-full z-30 mt-1 border border-[#3E352A] bg-[#141210] shadow-2xl">
                  <ul className="divide-y divide-[#24201B]">
                    {liveHeroResults.map((res) => (
                      <li key={res.id}>
                        <button
                          type="button"
                          onClick={() => {
                            setHeroQuery('');
                            navigate(res.route);
                          }}
                          className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left hover:bg-[#1C1915] transition-colors"
                        >
                          <div className="min-w-0">
                            <p className="text-xs text-[#C8A252]">
                              {res.entityType} · {res.subtitle}
                            </p>
                            <p className="font-display text-lg text-[#F2ECE1] truncate">
                              {res.title}
                            </p>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0 text-[#9C9284]" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#9C9284]">
                <span>Direct access:</span>
                {[
                  { label: 'Maurya Empire', to: '/dynasties/maurya' },
                  { label: 'Ahom Kingdom', to: '/dynasties/ahom' },
                  { label: 'Battle of Saraighat', to: '/events?event=battle-of-saraighat' },
                  { label: 'Uttaramerur Inscriptions', to: '/research?source=src-uttaramerur-inscriptions' },
                ].map((link) => (
                  <button
                    key={link.to}
                    type="button"
                    onClick={() => navigate(link.to)}
                    className="text-[#CFC6B6] underline decoration-[#5C4B2C] underline-offset-4 hover:text-[#DFC07A]"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Institutional Holdings Utility Strip */}
          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-[#2B2620]/90 pt-8 sm:grid-cols-4">
            <div>
              <p className="font-mono text-2xl text-[#DFC07A] tabular-nums">
                {publishedDynasties.length}
              </p>
              <p className="mt-1 text-xs text-[#A69C8E]">Catalogued Dynasties & Kingdoms</p>
            </div>
            <div>
              <p className="font-mono text-2xl text-[#DFC07A] tabular-nums">
                {publishedChapters.length}
              </p>
              <p className="mt-1 text-xs text-[#A69C8E]">Long-Form Annotated Chapters</p>
            </div>
            <div>
              <p className="font-mono text-2xl text-[#DFC07A] tabular-nums">
                {publishedSources.length}
              </p>
              <p className="mt-1 text-xs text-[#A69C8E]">Verified Primary & Secondary Sources</p>
            </div>
            <div>
              <p className="font-mono text-2xl text-[#DFC07A] tabular-nums">
                {snapshot.questions.filter((q) => q.status === 'Published').length}
              </p>
              <p className="mt-1 text-xs text-[#A69C8E]">Chapter-Linked Academic Assessments</p>
            </div>
          </div>
        </div>
      </section>

      {/* A. EXPLORE INDIAN HISTORY (7 OVERLAPPING PERIODS) */}
      <section className="border-b border-[#221E19] py-20">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-[#26211B] pb-6">
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-[#C8A252]">
                SECTION I · CHRONOLOGICAL DIRECTORY
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl text-[#F2ECE1]">
                Explore Indian History
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/library')}
              className="inline-flex items-center gap-2 text-sm text-[#DFC07A] hover:text-[#F2ECE1] whitespace-nowrap shrink-0"
            >
              Open Full History Library
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#A69C8E]">
            Historical eras across the Indian subcontinent overlapped regionally rather than shifting
            on uniform dates. Select any period below to inspect regional timelines, concurrent
            polities, material culture, and linked monographs.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-px bg-[#26211B] sm:grid-cols-2 lg:grid-cols-4 border border-[#26211B]">
            {snapshot.periods.map((period, idx) => (
              <button
                key={period.id}
                type="button"
                onClick={() => navigate(`/library/${period.id}`)}
                className="group flex flex-col justify-between bg-[#12100E] p-6 text-left hover:bg-[#181512] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#9C9284]">
                    <span className="font-mono text-[#C8A252]">0{idx + 1}</span>
                    <span className="font-mono">{period.dateSpan}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl text-[#F2ECE1] group-hover:text-[#DFC07A] transition-colors">
                    {period.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A69C8E]">
                    {period.shortDescription}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[#221E19] pt-3 text-xs text-[#9C9284]">
                  <span>{period.regions.length} historical regions</span>
                  <span className="inline-flex items-center gap-1 text-[#C8A252] group-hover:translate-x-0.5 transition-transform">
                    Study Period <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            ))}

            {/* 8th tile: Direct jump to full multi-period comparative view */}
            <button
              type="button"
              onClick={() => navigate('/timeline')}
              className="group flex flex-col justify-between bg-[#16130F] p-6 text-left hover:bg-[#1E1A14] transition-colors"
            >
              <div>
                <p className="font-mono text-xs text-[#C8A252]">SYNOPTIC VIEW</p>
                <h3 className="mt-3 font-display text-2xl text-[#DFC07A]">
                  Simultaneous Kingdoms & BCE–CE Timeline
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CFC6B6]">
                  Compare concurrent dynasties across northern, southern, Deccan, and northeastern
                  regions without conflating independent sovereign states.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#DFC07A]">
                Open Interactive Timeline <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* B. FEATURED DYNASTIES (6 CORE MONOGRAPH EMPIRES) */}
      <section className="border-b border-[#221E19] bg-[#100E0C] py-20">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-[#26211B] pb-6">
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-[#C8A252]">
                SECTION II · IMPERIAL MONOGRAPHS
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl text-[#F2ECE1]">
                Featured Dynasties & Kingdoms
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/dynasties')}
              className="inline-flex items-center gap-2 text-sm text-[#DFC07A] hover:text-[#F2ECE1] whitespace-nowrap shrink-0"
            >
              Browse All {publishedDynasties.length} Dynasties
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredDynasties.map((dynasty) => {
              const chCount = publishedChapters.filter((c) => c.dynastyId === dynasty.id).length;
              return (
                <article
                  key={dynasty.id}
                  className="group flex flex-col border border-[#26211B] bg-[#141210] hover:border-[#5C4B2C] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => navigate(`/dynasties/${dynasty.id}`)}
                    className="block text-left focus-visible:outline-2 focus-visible:outline-[#C8A252]"
                  >
                    <ArchivalImage
                      plateKey={dynasty.plateKey}
                      alt={dynasty.name}
                      aspectClass="aspect-[16/10]"
                      overlayScrim
                    />
                  </button>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#9C9284]">
                        <span className="text-[#C8A252]">{dynasty.collectionGroup}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">{dynasty.chronologyLabel}</span>
                      </div>
                      <h3 className="mt-2.5 font-display text-2xl sm:text-3xl text-[#F2ECE1]">
                        <button
                          type="button"
                          onClick={() => navigate(`/dynasties/${dynasty.id}`)}
                          className="text-left hover:text-[#DFC07A] transition-colors"
                        >
                          {dynasty.name}
                        </button>
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#A69C8E]">
                        {dynasty.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#24201B] pt-4 text-xs">
                      <span className="font-mono text-[#9C9284]">
                        {chCount} Full Chapters · {dynasty.successiveRulers.length} Rulers Indexed
                      </span>
                      <button
                        type="button"
                        onClick={() => navigate(`/dynasties/${dynasty.id}`)}
                        className="inline-flex items-center gap-1 text-[#DFC07A] hover:underline"
                      >
                        Read Monograph <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* C. HISTORICAL PERSONALITIES (6 FEATURED FIGURES) */}
      <section className="border-b border-[#221E19] py-20">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-[#26211B] pb-6">
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-[#C8A252]">
                SECTION III · BIOGRAPHICAL ARCHIVE
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl text-[#F2ECE1]">
                Historical Personalities
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/figures')}
              className="inline-flex items-center gap-2 text-sm text-[#DFC07A] hover:text-[#F2ECE1] whitespace-nowrap shrink-0"
            >
              View All Historical Figures
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredFigures.map((fig) => (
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
                  <h3 className="mt-2.5 font-display text-2xl text-[#F2ECE1] group-hover:text-[#DFC07A] transition-colors">
                    {fig.fullName}
                  </h3>
                  <p className="mt-1 text-xs italic text-[#8E8477]">
                    Also attested as: {fig.alternateNames.slice(0, 2).join(', ')}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#A69C8E] line-clamp-3">
                    {fig.historicalSignificance}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[#221E19] pt-3.5 text-xs text-[#9C9284]">
                  <span>{fig.sourceIds.length} verified source records</span>
                  <span className="text-[#C8A252]">Open Dossier →</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* D. HISTORICAL EXPLORATION (TIMELINE, MAPS, EVENTS) */}
      <section className="border-b border-[#221E19] bg-[#100E0C] py-20">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="border-b border-[#26211B] pb-6">
            <p className="font-mono text-xs tracking-[0.16em] text-[#C8A252]">
              SECTION IV · SPATIAL & CHRONOLOGICAL RESEARCH
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl text-[#F2ECE1]">
              Historical Exploration Instruments
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="flex flex-col justify-between border border-[#26211B] bg-[#141210] p-7">
              <div>
                <Compass className="h-6 w-6 text-[#C8A252]" strokeWidth={1.4} />
                <h3 className="mt-4 font-display text-2xl text-[#F2ECE1]">
                  Interactive BCE–CE Timeline
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A69C8E]">
                  Trace political, military, religious, and scientific milestones across centuries
                  while inspecting coexisting independent kingdoms side by side.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/timeline')}
                className="mt-7 inline-flex items-center gap-2 text-xs font-medium text-[#DFC07A] hover:underline"
              >
                Launch Historical Timeline <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex flex-col justify-between border border-[#26211B] bg-[#141210] p-7">
              <div>
                <Map className="h-6 w-6 text-[#C8A252]" strokeWidth={1.4} />
                <h3 className="mt-4 font-display text-2xl text-[#F2ECE1]">
                  Historical Maps & Cartographic Atlas
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A69C8E]">
                  Inspect approximate imperial territories, ancient capitals, hill forts, battle
                  sites, and trade/naval routes on an interactive Google Maps cartographic canvas.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/maps')}
                className="mt-7 inline-flex items-center gap-2 text-xs font-medium text-[#DFC07A] hover:underline"
              >
                Open Historical Maps <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex flex-col justify-between border border-[#26211B] bg-[#141210] p-7">
              <div>
                <ScrollText className="h-6 w-6 text-[#C8A252]" strokeWidth={1.4} />
                <h3 className="mt-4 font-display text-2xl text-[#F2ECE1]">
                  Historical Events Directory
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A69C8E]">
                  Structured event dossiers spanning battles, treaties, resistance movements,
                  religious councils, and scientific landmarks with causes and verified sources.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/events')}
                className="mt-7 inline-flex items-center gap-2 text-xs font-medium text-[#DFC07A] hover:underline"
              >
                Browse Historical Events <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* E. RECENTLY ADDED CHAPTERS */}
      <section className="border-b border-[#221E19] py-20">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-[#26211B] pb-6">
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-[#C8A252]">
                SECTION V · LONG-FORM BOOK CHAPTERS
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl text-[#F2ECE1]">
                Recently Published Chapters
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/questions')}
              className="inline-flex items-center gap-2 text-sm text-[#DFC07A] hover:text-[#F2ECE1] whitespace-nowrap shrink-0"
            >
              Open Chapter Question Bank
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 divide-y divide-[#24201B] border-y border-[#24201B]">
            {recentChapters.map((chapter) => {
              const progress = readingProgress[chapter.id] || 0;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => navigate(`/chapters/${chapter.id}`)}
                  className="group flex w-full flex-col gap-3 py-5 text-left sm:flex-row sm:items-center sm:justify-between hover:bg-[#141210] px-3 -mx-3 transition-colors"
                >
                  <div className="min-w-0 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#9C9284]">
                      <span className="text-[#C8A252]">{getDynastyName(chapter.dynastyId)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">Chapter {chapter.chapterNumber}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{chapter.chronologySpan}</span>
                      <span aria-hidden="true">·</span>
                      <span>{chapter.readingMinutes} min read</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-2xl text-[#F2ECE1] group-hover:text-[#DFC07A] transition-colors">
                      {chapter.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#A69C8E]">{chapter.subtitle}</p>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    {progress > 0 && (
                      <span className="font-mono text-xs text-[#C8A252]">{progress}% read</span>
                    )}
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#CFC6B6] group-hover:text-[#DFC07A]">
                      <BookOpen className="h-4 w-4" /> Read Chapter
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* F. RESEARCH & SOURCE LIBRARY + ASK THE ARCHIVES */}
      <section className="py-20 bg-[#0F0D0B]">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 border border-[#26211B] bg-[#141210] p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 text-xs font-mono text-[#C8A252]">
                  <Library className="h-4 w-4" />
                  <span>SECTION VI · SOURCE TRANSPARENCY</span>
                </div>
                <h2 className="mt-3 font-display text-3xl text-[#F2ECE1]">
                  Research & Source Library
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#A69C8E]">
                  Every historical claim in this archive is traced back to verified epigraphy,
                  manuscripts, coins, chronicles, and peer-reviewed scholarship—explicitly
                  distinguishing established evidence from scholarly interpretations, disputed
                  claims, and uncertain chronology.
                </p>

                <ul className="mt-6 divide-y divide-[#231F1A] border-y border-[#231F1A]">
                  {publishedSources.slice(0, 4).map((src) => (
                    <li key={src.id}>
                      <button
                        type="button"
                        onClick={() => navigate(`/research?source=${src.id}`)}
                        className="flex w-full items-baseline justify-between gap-4 py-3 text-left hover:text-[#DFC07A] transition-colors"
                      >
                        <div className="min-w-0">
                          <span className="font-mono text-[11px] text-[#C8A252] mr-2.5">
                            {src.accessionCode}
                          </span>
                          <span className="text-sm text-[#F2ECE1]">{src.title}</span>
                        </div>
                        <span className="text-xs text-[#9C9284] whitespace-nowrap shrink-0">
                          {src.category}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => navigate('/research')}
                  className="inline-flex items-center gap-2 border border-[#5C4B2C] px-5 py-2.5 text-xs font-medium text-[#DFC07A] hover:bg-[#1E1A14] transition-colors"
                >
                  Explore All {publishedSources.length} Catalogued Sources
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 border border-[#3B3123] bg-[#16130F] p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 text-xs font-mono text-[#C8A252]">
                  <Sparkles className="h-4 w-4" />
                  <span>GROUNDED RESEARCH ASSISTANT</span>
                </div>
                <h2 className="mt-3 font-display text-3xl text-[#F2ECE1]">Ask the Archives</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#CFC6B6]">
                  Pose complex historiographical questions and receive synthesized answers grounded
                  strictly in our published chapters and catalogued primary sources—never fabricated
                  citations.
                </p>
                <div className="mt-6 space-y-2 border-t border-[#2B2620] pt-5 text-xs text-[#A69C8E]">
                  <p>· Cites exact archive chapters and primary source identifiers</p>
                  <p>· Separates established evidence from historiographical debates</p>
                  <p>· Explicitly acknowledges when published holdings lack evidence</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/ask')}
                  className="inline-flex items-center gap-2 border border-[#C8A252] bg-[#C8A252] px-5 py-2.5 text-xs font-medium text-[#0D0C0B] hover:bg-[#DFC07A] transition-colors"
                >
                  Open Research Desk
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="inline-flex items-center gap-2 border border-[#2B2620] px-5 py-2.5 text-xs text-[#CFC6B6] hover:border-[#5C4B2C] hover:text-[#DFC07A] transition-colors"
                >
                  Editorial Methodology
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
