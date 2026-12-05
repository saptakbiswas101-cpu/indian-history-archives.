import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  Landmark,
  Library,
  Map,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';

interface GuideStep {
  number: string;
  eyebrow: string;
  title: string;
  summary: string;
  highlights: string[];
  tip: string;
  ctaLabel: string;
  ctaRoute?: string;
  ctaAction?: 'search';
  icon: typeof Compass;
}

const GUIDE_STEPS: GuideStep[] = [
  {
    number: '01',
    eyebrow: 'WELCOME & ORIENTATION',
    title: 'How to Navigate Indian History Archives',
    summary:
      'Indian History Archives is a free academic encyclopedia documenting the Indian subcontinent across seven overlapping periods, twenty-five sovereign polities, and forty-seven published long-form chapters—backed by primary inscriptions, chronicles, and scholarly citations.',
    highlights: [
      'Every claim is graded transparently under five epistemic standards: Established Evidence, Scholarly Interpretation, Disputed Claim, Traditional Account, and Uncertain Chronology.',
      'All 25 catalogued dynasties—from Ancient Magadha and the Cholas to Northeast India’s Ahom, Koch, Chutia, Kachari, Manipur, and Tripura kingdoms—include complete monographs and readable chapters.',
      'Your reading bookmarks, chapter progress, and font preferences are saved automatically in this browser.',
    ],
    tip: 'You can reopen this Reader’s Guide anytime from the top bar, Archive Directory (☰), or footer.',
    ctaLabel: 'Browse History Library',
    ctaRoute: '/library',
    icon: Compass,
  },
  {
    number: '02',
    eyebrow: 'INSTANT DISCOVERY',
    title: 'Global Search & the Complete Archive Directory',
    summary:
      'Find any dynasty, ruler, battle, chapter, historical place, or primary source in milliseconds without hunting through menus.',
    highlights: [
      'Press / or ⌘K (Ctrl+K on Windows) from anywhere in the app to open the live Global Search Index.',
      'Click the Archive Directory icon (☰) at the top-right to jump directly to any of the twelve archive sections or access your Saved Reading Bookmarks.',
      'Use the dark sub-ribbon beneath the main bar whenever browsing inner pages to switch quickly between Timeline, Maps, Events, Sources, and Question Bank.',
    ],
    tip: 'Try searching "Saraighat", "Uttaramerur", "Rabatak", or "Ranjit Singh" inside Global Search.',
    ctaLabel: 'Open Global Search',
    ctaAction: 'search',
    icon: Search,
  },
  {
    number: '03',
    eyebrow: 'MONOGRAPHS & BOOK READER',
    title: '25 Complete Dynasties & 3-Column Chapter Reader',
    summary:
      'Each dynasty opens a structured institutional monograph covering origin, administration, military, economy, society, art, succession tables, lineage trees, and clickable book-style chapters.',
    highlights: [
      'Click any Volume Chapter card inside a dynasty page to launch the dedicated 3-column Academic Chapter Reader.',
      'Adjust body font scale (S / M / L / XL), track scroll-based reading progress automatically, and bookmark key monographs or chapters.',
      'Click any gold superscript citation [1] inside a chapter to inspect the exact inscription, page locator, and primary source record in the Research Library.',
    ],
    tip: 'Every single dynasty in the directory now contains published chapters—zero under-construction pages.',
    ctaLabel: 'Explore All 25 Dynasties',
    ctaRoute: '/dynasties',
    icon: BookOpen,
  },
  {
    number: '04',
    eyebrow: 'CHRONOLOGY & CARTOGRAPHY',
    title: 'Interactive Timeline, Simultaneous Kingdoms & Historical Maps',
    summary:
      'Indian history never unfolded as a single linear empire—multiple independent polities flourished simultaneously across North, South, Deccan, West, East, and Northeast India.',
    highlights: [
      'In Historical Timeline, select any benchmark year to compare Simultaneous Independent Kingdoms ruling different regions at the same moment.',
      'In Historical Maps, toggle approximate pre-modern territorial overlays, ancient capitals, hill/sea forts, epigraphic sites, battlefields, and trade/naval routes on an interactive Google Maps atlas.',
      'In Historical Events, filter battles, treaties, scientific milestones, and resistance movements with cause-sequence-consequence breakdowns.',
    ],
    tip: 'Map boundaries are drawn with dashed lines to reflect approximate pre-modern frontier zones rather than modern nation-state borders.',
    ctaLabel: 'Open Historical Maps Atlas',
    ctaRoute: '/maps',
    icon: Map,
  },
  {
    number: '05',
    eyebrow: 'EVIDENCE & SELF-ASSESSMENT',
    title: 'Research Source Library & Academic Question Bank',
    summary:
      'Verify every narrative directly against catalogued primary sources, then test conceptual mastery across university-grade assessments.',
    highlights: [
      'Filter 51 catalogued sources across 9 categories (Inscriptions, Primary Sources, Manuscripts, Numismatics, Foreign Travel Accounts, Archaeological Reports, and Scholarly Books).',
      'Practice in the Question Bank across 8 formats—including interactive Chronological Ordering, Source Analysis, Cause-and-Effect, and Essay prompts—across 4 difficulty tiers.',
      'Embedded chapter quizzes also appear at the bottom of major chapters for immediate review.',
    ],
    tip: 'Click any source card in the Research Library to view its Accession Sheet and epistemic status.',
    ctaLabel: 'Visit Research Source Library',
    ctaRoute: '/research',
    icon: Library,
  },
  {
    number: '06',
    eyebrow: 'SOURCE-GROUNDED RESEARCH & GOVERNANCE',
    title: 'Ask the Archives (AI Desk) & Editorial Studio',
    summary:
      'Need to synthesize across multiple eras or check a historiographical debate? Use our strictly grounded AI Research Desk or inspect the archive’s editorial workflow.',
    highlights: [
      'Ask the Archives queries a server-side Gemini research assistant grounded strictly in published archive holdings, separating Established Evidence from Scholarly Debates with exact record citations.',
      'Notice an erratum or additional inscription? Submit a peer-review correction from About the Archive.',
      'Explore the Editorial Console (/admin) to preview the 6-stage scholarly workflow (Research → Draft → Historical Review → Editorial Review → Approved → Published).',
    ],
    tip: 'Ask comparative questions like: "Compare the Ahom Paik system with Vijayanagara’s Nayankara governance."',
    ctaLabel: 'Open Ask the Archives',
    ctaRoute: '/ask',
    icon: Sparkles,
  },
];

export function ArchiveGuideModal() {
  const { guideOpen, closeGuide, navigate, setSearchOpen } = useArchive();
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    if (!guideOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeGuide();
      } else if (e.key === 'ArrowRight') {
        setStepIndex((prev) => Math.min(prev + 1, GUIDE_STEPS.length - 1));
      } else if (e.key === 'ArrowLeft') {
        setStepIndex((prev) => Math.max(prev - 1, 0));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [guideOpen, closeGuide]);

  if (!guideOpen) return null;

  const current = GUIDE_STEPS[stepIndex];
  const StepIcon = current.icon;
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === GUIDE_STEPS.length - 1;

  const handleActionJump = () => {
    closeGuide();
    if (current.ctaAction === 'search') {
      setSearchOpen(true);
    } else if (current.ctaRoute) {
      navigate(current.ctaRoute);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="archive-guide-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6"
      onClick={closeGuide}
    >
      <div
        className="w-full max-w-2xl border border-[#3B3123] bg-[#12100E] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Masthead */}
        <div className="flex items-center justify-between border-b border-[#26211B] bg-[#171410] px-6 py-4">
          <div className="flex items-center gap-3">
            <Landmark className="h-4 w-4 text-[#C8A252]" />
            <span className="font-mono text-xs tracking-[0.16em] text-[#C8A252]">
              READER’S ORIENTATION GUIDE · {current.number} / 0{GUIDE_STEPS.length}
            </span>
          </div>
          <button
            type="button"
            onClick={closeGuide}
            aria-label="Close Reader’s Guide"
            className="inline-flex items-center gap-1.5 text-xs text-[#9C9284] hover:text-[#F2ECE1] transition-colors"
          >
            <span>Skip</span>
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Step Navigation Strip */}
        <div className="grid grid-cols-6 border-b border-[#221E19] bg-[#0F0D0B]">
          {GUIDE_STEPS.map((step, idx) => (
            <button
              key={step.number}
              type="button"
              onClick={() => setStepIndex(idx)}
              className={`py-2.5 text-center font-mono text-[11px] transition-colors border-b-2 ${
                idx === stepIndex
                  ? 'border-[#C8A252] bg-[#181511] text-[#DFC07A]'
                  : idx < stepIndex
                  ? 'border-[#5C4B2C] text-[#A69C8E] hover:text-[#F2ECE1]'
                  : 'border-transparent text-[#6E665C] hover:text-[#CFC6B6]'
              }`}
            >
              {step.number}
            </button>
          ))}
        </div>

        {/* Step Body */}
        <div className="px-6 py-7 sm:px-8 max-h-[70vh] overflow-y-auto">
          <div className="flex items-center gap-3 text-xs font-mono tracking-[0.14em] text-[#C8A252]">
            <StepIcon className="h-4 w-4 shrink-0" />
            <span>{current.eyebrow}</span>
          </div>

          <h2
            id="archive-guide-title"
            className="mt-2.5 font-display text-3xl sm:text-4xl text-[#F2ECE1] leading-tight"
          >
            {current.title}
          </h2>

          <p className="mt-4 text-sm sm:text-base leading-[1.75] text-[#CFC6B6]">
            {current.summary}
          </p>

          <ul className="mt-6 space-y-3 border-t border-[#26211B] pt-5">
            {current.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm leading-relaxed text-[#D8D0C2]">
                <span className="mt-1 font-mono text-[11px] text-[#C8A252] shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 border border-[#2F281F] bg-[#171410] px-4 py-3 text-xs leading-relaxed text-[#A69C8E]">
            <span className="font-mono text-[#C8A252]">TIP: </span>
            {current.tip}
          </div>
        </div>

        {/* Footer Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#26211B] bg-[#14120F] px-6 py-4">
          <button
            type="button"
            onClick={handleActionJump}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#DFC07A] hover:underline"
          >
            <span>{current.ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              disabled={isFirst}
              onClick={() => setStepIndex((prev) => Math.max(prev - 1, 0))}
              className="inline-flex items-center gap-1.5 border border-[#2B2620] px-3.5 py-2 text-xs text-[#CFC6B6] hover:border-[#5C4B2C] hover:text-[#F2ECE1] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Previous</span>
            </button>

            {isLast ? (
              <button
                type="button"
                onClick={closeGuide}
                className="inline-flex items-center gap-1.5 border border-[#C8A252] bg-[#C8A252] px-4 py-2 text-xs font-medium text-[#0D0C0B] hover:bg-[#DFC07A] transition-colors"
              >
                <span>Begin Exploring</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setStepIndex((prev) => Math.min(prev + 1, GUIDE_STEPS.length - 1))}
                className="inline-flex items-center gap-1.5 border border-[#C8A252] bg-[#C8A252] px-4 py-2 text-xs font-medium text-[#0D0C0B] hover:bg-[#DFC07A] transition-colors"
              >
                <span>Next Step</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
