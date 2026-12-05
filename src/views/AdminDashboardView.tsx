import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  FilePlus2,
  History,
  Lock,
  LogOut,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';
import { archiveApi } from '../services/archiveApi';
import type {
  Chapter,
  Dynasty,
  DynastyCollectionGroup,
  EpistemicStatus,
  HistoricalFigure,
  HistoricalSource,
  PeriodId,
  Question,
  QuestionDifficulty,
  QuestionType,
  SourceCategory,
  WorkflowStage,
} from '../types/archive';

const WORKFLOW_STAGES: WorkflowStage[] = [
  'Research',
  'Draft',
  'Historical Review',
  'Editorial Review',
  'Approved',
  'Published',
];

type AdminTab =
  | 'overview'
  | 'dynasties'
  | 'chapters'
  | 'figures'
  | 'sources'
  | 'questions'
  | 'revisions'
  | 'contributors';

export function AdminDashboardView() {
  const { snapshot, refreshSnapshot, editorialSession, signInEditor, signOutEditor, navigate } =
    useArchive();
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);

  // New Dynasty Form State
  const [dynName, setDynName] = useState('');
  const [dynFounder, setDynFounder] = useState('');
  const [dynChronology, setDynChronology] = useState('');
  const [dynGroup, setDynGroup] = useState<DynastyCollectionGroup>('Ancient');
  const [dynSummary, setDynSummary] = useState('');

  // New Chapter Form State
  const [chDynastyId, setChDynastyId] = useState('maurya');
  const [chNumber, setChNumber] = useState(5);
  const [chTitle, setChTitle] = useState('');
  const [chSubtitle, setChSubtitle] = useState('');
  const [chSpan, setChSpan] = useState('');
  const [chIntro, setChIntro] = useState('');
  const [chBody, setChBody] = useState('');
  const [chStage, setChStage] = useState<WorkflowStage>('Draft');

  // New Figure Form State
  const [figName, setFigName] = useState('');
  const [figDynastyId, setFigDynastyId] = useState('maurya');
  const [figPeriod, setFigPeriod] = useState('');
  const [figBio, setFigBio] = useState('');

  // New Source Form State
  const [srcTitle, setSrcTitle] = useState('');
  const [srcAuthor, setSrcAuthor] = useState('');
  const [srcCategory, setSrcCategory] = useState<SourceCategory>('Primary Sources');
  const [srcEpistemic, setSrcEpistemic] = useState<EpistemicStatus>('Established Evidence');
  const [srcSummary, setSrcSummary] = useState('');

  // New Question Form State
  const [qChapterId, setQChapterId] = useState('ch-maurya-01');
  const [qType, setQType] = useState<QuestionType>('Multiple-Choice');
  const [qDifficulty, setQDifficulty] = useState<QuestionDifficulty>('Intermediate');
  const [qPrompt, setQPrompt] = useState('');
  const [qAnswer, setQAnswer] = useState('');
  const [qExplanation, setQExplanation] = useState('');

  // New Contributor State
  const [contribName, setContribName] = useState('');
  const [contribRole, setContribRole] = useState<
    'Chief Historian' | 'Managing Editor' | 'Epigraphy Reviewer' | 'Contributing Scholar'
  >('Contributing Scholar');
  const [contribSpec, setContribSpec] = useState('');

  const notify = (msg: string) => {
    setFeedbackBanner(msg);
    setTimeout(() => setFeedbackBanner(null), 4000);
  };

  const analytics = useMemo(() => {
    const pubDyn = snapshot.dynasties.filter((d) => d.status === 'Published').length;
    const pubCh = snapshot.chapters.filter((c) => c.status === 'Published').length;
    const draftCh = snapshot.chapters.filter((c) => c.status !== 'Published').length;
    const pubSrc = snapshot.sources.filter((s) => s.status === 'Published').length;
    const pendingCorr = snapshot.corrections.filter((c) => c.status === 'Pending Review').length;
    return { pubDyn, pubCh, draftCh, pubSrc, pendingCorr };
  }, [snapshot]);

  // Protected Editorial Access Gate
  if (!editorialSession) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-20">
        <div className="border border-[#3A3125] bg-[#14120F] p-8 sm:p-10">
          <div className="flex items-center gap-2 font-mono text-xs text-[#C8A252]">
            <Lock className="h-4 w-4" />
            <span>PROTECTED EDITORIAL ACCESS GATE</span>
          </div>
          <h1 className="mt-3 font-display text-4xl text-[#F2ECE1]">
            Editorial & Publishing Console
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#CFC6B6]">
            Only authorized editors may modify archive records or advance entries through the
            six-stage publishing workflow (Research → Draft → Historical Review → Editorial Review →
            Approved → Published).
          </p>
          <p className="mt-3 border border-[#2B2620] bg-[#100E0C] p-3.5 text-xs text-[#A69C8E]">
            <span className="font-mono text-[#C8A252]">LOCAL PREVIEW NOTICE:</span> This preview
            runs against the isolated client API adapter and browser localStorage—NOT a live
            Firebase Authentication or MongoDB Atlas backend. See the FastAPI + Firebase Auth
            blueprint in the repository for production JWT role enforcement.
          </p>

          <div className="mt-6 space-y-2.5">
            <p className="font-mono text-xs text-[#9C9284]">
              SELECT EDITORIAL PROFILE TO ENTER LOCAL CONSOLE:
            </p>
            {snapshot.contributors
              .filter((u) => u.active)
              .map((editor) => (
                <button
                  key={editor.id}
                  type="button"
                  onClick={() => signInEditor(editor)}
                  className="flex w-full items-center justify-between border border-[#2B2620] bg-[#171411] px-4 py-3 text-left hover:border-[#C8A252] transition-colors"
                >
                  <div>
                    <p className="font-display text-xl text-[#F2ECE1]">{editor.name}</p>
                    <p className="text-xs text-[#9C9284]">
                      {editor.role} · {editor.specialization}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#DFC07A]">Enter →</span>
                </button>
              ))}
          </div>
        </div>
      </div>
    );
  }

  const updateChapterStage = (chapter: Chapter, nextStage: WorkflowStage) => {
    const updated: Chapter = { ...chapter, status: nextStage, lastReviewed: new Date().toISOString().slice(0, 10) };
    archiveApi.saveChapter(
      updated,
      editorialSession.name,
      `Workflow transition from ${chapter.status} to ${nextStage}`,
      chapter.status
    );
    refreshSnapshot();
    notify(`Updated "${chapter.title}" to ${nextStage}. Public visibility synchronized.`);
  };

  const updateDynastyStage = (dynasty: Dynasty, nextStage: WorkflowStage) => {
    const updated: Dynasty = { ...dynasty, status: nextStage, updatedAt: new Date().toISOString().slice(0, 10) };
    archiveApi.saveDynasty(
      updated,
      editorialSession.name,
      `Changed polity status to ${nextStage}`,
      dynasty.status
    );
    refreshSnapshot();
    notify(`Updated "${dynasty.name}" to ${nextStage}.`);
  };

  const handleCreateDynasty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dynName.trim() || !dynFounder.trim()) return;
    const slug = dynName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const record: Dynasty = {
      id: `${slug}-${Date.now().toString().slice(-4)}`,
      name: dynName.trim(),
      collectionGroup: dynGroup,
      periodIds: ['ancient'],
      regionIds: ['north'],
      chronologyLabel: dynChronology.trim() || 'Chronology under editorial review',
      startYear: 0,
      endYear: 100,
      founder: dynFounder.trim(),
      capitals: ['To be verified'],
      geographicalExtent: 'Under archival documentation.',
      featured: false,
      plateKey: 'ancient',
      status: 'Draft',
      summary: dynSummary.trim() || 'Draft editorial record awaiting peer review.',
      introduction: dynSummary.trim() || 'Draft editorial record.',
      origin: 'Pending historical review.',
      administration: 'Pending historical review.',
      militaryOrganisation: 'Pending historical review.',
      economy: 'Pending historical review.',
      society: 'Pending historical review.',
      religionAndPhilosophy: 'Pending historical review.',
      artAndArchitecture: 'Pending historical review.',
      literatureAndCulture: 'Pending historical review.',
      importantWars: 'Pending historical review.',
      foreignRelations: 'Pending historical review.',
      declineAndSuccession: 'Pending historical review.',
      historicalLegacy: 'Pending historical review.',
      successiveRulers: [],
      sourceIds: [],
      chapterSyllabus: [],
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    archiveApi.saveDynasty(record, editorialSession.name, 'Created new dynasty draft');
    refreshSnapshot();
    setDynName('');
    setDynFounder('');
    setDynChronology('');
    setDynSummary('');
    notify(`Created draft polity "${record.name}". Advance to Published to display publicly.`);
  };

  const handleCreateChapter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chTitle.trim() || !chIntro.trim()) return;
    const targetDyn = snapshot.dynasties.find((d) => d.id === chDynastyId);
    const chapter: Chapter = {
      id: `ch-${chDynastyId}-${Date.now().toString().slice(-4)}`,
      dynastyId: chDynastyId,
      periodId: (targetDyn?.periodIds[0] || 'ancient') as PeriodId,
      regionIds: targetDyn?.regionIds || ['north'],
      chapterNumber: Number(chNumber) || 1,
      title: chTitle.trim(),
      subtitle: chSubtitle.trim() || 'Editorial monograph chapter',
      chronologySpan: chSpan.trim() || targetDyn?.chronologyLabel || 'Dates under verification',
      readingMinutes: Math.max(5, Math.round((chIntro.length + chBody.length) / 900)),
      status: chStage,
      author: editorialSession.name,
      lastReviewed: new Date().toISOString().slice(0, 10),
      introduction: chIntro.trim(),
      sections: [
        {
          id: 'sec-1',
          heading: '1. Historical Documentation',
          paragraphs: chBody
            .split('\n')
            .map((p) => p.trim())
            .filter(Boolean),
        },
      ],
      keyPersonalities: [],
      keyDates: [],
      historicalEvidence: [],
      historicalDebates: [],
      citationIds: [],
      sourceIds: targetDyn?.sourceIds.slice(0, 2) || [],
      relatedChapterIds: [],
    };
    archiveApi.saveChapter(chapter, editorialSession.name, `Authored chapter in stage: ${chStage}`);
    refreshSnapshot();
    setChTitle('');
    setChSubtitle('');
    setChSpan('');
    setChIntro('');
    setChBody('');
    notify(`Saved Chapter "${chapter.title}" (${chapter.status}).`);
  };

  const handleCreateFigure = (e: React.FormEvent) => {
    e.preventDefault();
    if (!figName.trim() || !figBio.trim()) return;
    const slug = figName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const fig: HistoricalFigure = {
      id: `${slug}-${Date.now().toString().slice(-4)}`,
      fullName: figName.trim(),
      alternateNames: [],
      birthDate: 'Under verification',
      deathDate: 'Under verification',
      reignOrActivePeriod: figPeriod.trim() || 'Chronology under verification',
      dynastyId: figDynastyId,
      periodIds: ['ancient'],
      regionIds: ['north'],
      featured: false,
      status: 'Draft',
      familyRelationships: [],
      biography: [figBio.trim()],
      politicalActivities: 'Pending editorial verification.',
      militaryCampaigns: 'Pending editorial verification.',
      administration: 'Pending editorial verification.',
      culturalAndReligiousContributions: 'Pending editorial verification.',
      historicalSignificance: figBio.trim().slice(0, 180),
      relatedEventIds: [],
      sourceIds: [],
    };
    archiveApi.saveFigure(fig, editorialSession.name, 'Created new historical figure draft');
    refreshSnapshot();
    setFigName('');
    setFigPeriod('');
    setFigBio('');
    notify(`Created draft profile for "${fig.fullName}".`);
  };

  const handleCreateSource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!srcTitle.trim() || !srcAuthor.trim()) return;
    const source: HistoricalSource = {
      id: `src-custom-${Date.now().toString().slice(-4)}`,
      accessionCode: `IHA-NEW-${snapshot.sources.length + 1}`,
      title: srcTitle.trim(),
      authorOrInstitution: srcAuthor.trim(),
      publicationOrOriginDate: 'Date verified upon editorial review',
      language: 'English / Primary Script',
      category: srcCategory,
      originalOrTranslated: 'Secondary Synthesis',
      identifierOrPages: 'Catalogued via Editorial Console',
      licensingAndCopyright: 'Cited strictly for scholarly verification.',
      epistemicStatus: srcEpistemic,
      summary: srcSummary.trim() || 'Archival source entry.',
      relatedDynastyIds: [],
      status: 'Published',
    };
    archiveApi.saveSource(source, editorialSession.name, 'Catalogued new historical source');
    refreshSnapshot();
    setSrcTitle('');
    setSrcAuthor('');
    setSrcSummary('');
    notify(`Catalogued "${source.title}" (${source.accessionCode}).`);
  };

  const handleCreateQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qPrompt.trim() || !qAnswer.trim()) return;
    const ch = snapshot.chapters.find((c) => c.id === qChapterId);
    const question: Question = {
      id: `q-custom-${Date.now().toString().slice(-4)}`,
      chapterId: qChapterId,
      dynastyId: ch?.dynastyId || 'maurya',
      type: qType,
      difficulty: qDifficulty,
      prompt: qPrompt.trim(),
      options:
        qType === 'True or False'
          ? ['True', 'False']
          : qType === 'Multiple-Choice'
            ? [qAnswer.trim(), 'Alternative distractor A', 'Alternative distractor B']
            : undefined,
      answer: qAnswer.trim(),
      explanation: qExplanation.trim() || 'Grounded in published chapter documentation.',
      sourceIds: ch?.sourceIds.slice(0, 1) || [],
      status: 'Published',
    };
    archiveApi.saveQuestion(question, editorialSession.name, 'Added chapter assessment question');
    refreshSnapshot();
    setQPrompt('');
    setQAnswer('');
    setQExplanation('');
    notify('Added new question to the Question Bank.');
  };

  const handleAddContributor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contribName.trim()) return;
    archiveApi.addContributor({
      name: contribName.trim(),
      role: contribRole,
      specialization: contribSpec.trim() || 'General South Asian History',
      active: true,
    });
    refreshSnapshot();
    setContribName('');
    setContribSpec('');
    notify('Added editorial contributor to roster.');
  };

  return (
    <div className="mx-auto max-w-[1440px] px-6 py-10">
      {/* Header */}
      <header className="flex flex-col gap-4 border-b border-[#26211B] pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-[#C8A252]">
            <ShieldCheck className="h-4 w-4" />
            <span>EDITORIAL & PUBLISHING CONSOLE · LOCAL ADAPTER MODE</span>
          </div>
          <h1 className="mt-2 font-display text-4xl text-[#F2ECE1]">
            Archive Governance & Workflow
          </h1>
          <p className="mt-1 text-xs text-[#9C9284]">
            Signed in locally as <span className="text-[#DFC07A]">{editorialSession.name}</span> (
            {editorialSession.role}) · Only items in <span className="text-[#F2ECE1]">Published</span>{' '}
            stage appear in the public archive.
          </p>
        </div>

        <button
          type="button"
          onClick={signOutEditor}
          className="inline-flex items-center gap-2 border border-[#2B2620] px-4 py-2 text-xs text-[#CFC6B6] hover:border-[#5C4B2C] hover:text-[#DFC07A] self-start lg:self-auto"
        >
          <LogOut className="h-3.5 w-3.5" /> Exit Editorial Session
        </button>
      </header>

      {feedbackBanner && (
        <div className="mt-5 flex items-center gap-2 border border-[#4B6B50] bg-[#142016] px-4 py-3 text-xs text-[#DFEFE1]">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7BB383]" />
          <span>{feedbackBanner}</span>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="mt-6 flex flex-wrap gap-1.5 border-b border-[#24201B] pb-4">
        {(
          [
            ['overview', 'Overview Analytics'],
            ['chapters', `Chapters & Pipeline (${snapshot.chapters.length})`],
            ['dynasties', `Dynasties (${snapshot.dynasties.length})`],
            ['figures', `Figures (${snapshot.figures.length})`],
            ['sources', `Sources (${snapshot.sources.length})`],
            ['questions', `Question Bank (${snapshot.questions.length})`],
            ['revisions', `Revision History (${snapshot.revisions.length})`],
            ['contributors', `Contributors (${snapshot.contributors.length})`],
          ] as [AdminTab, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`px-3.5 py-2 text-xs transition-colors whitespace-nowrap ${
              activeTab === id
                ? 'border border-[#C8A252] bg-[#211B13] text-[#DFC07A]'
                : 'border border-[#26211B] bg-[#13110F] text-[#A69C8E] hover:text-[#F2ECE1]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW ANALYTICS */}
      {activeTab === 'overview' && (
        <div className="mt-8 space-y-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
            {[
              { label: 'Published Dynasties', value: analytics.pubDyn },
              { label: 'Published Chapters', value: analytics.pubCh },
              { label: 'In-Pipeline Chapters', value: analytics.draftCh },
              { label: 'Catalogued Sources', value: analytics.pubSrc },
              { label: 'Pending Errata Reviews', value: analytics.pendingCorr },
            ].map((stat) => (
              <div key={stat.label} className="border border-[#26211B] bg-[#13110F] p-5">
                <p className="font-mono text-3xl text-[#DFC07A] tabular-nums">{stat.value}</p>
                <p className="mt-1 text-xs text-[#9C9284]">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Publishing Pipeline Guide */}
          <div className="border border-[#26211B] bg-[#13110F] p-6">
            <p className="font-mono text-xs text-[#C8A252] mb-4">
              SIX-STAGE ACADEMIC PUBLISHING PIPELINE
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {WORKFLOW_STAGES.map((stage, idx) => (
                <div key={stage} className="border border-[#28231D] bg-[#171411] p-3.5">
                  <span className="font-mono text-[10px] text-[#C8A252]">STAGE 0{idx + 1}</span>
                  <p className="mt-1 font-display text-lg text-[#F2ECE1]">{stage}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Reader Errata / Corrections Queue */}
          <div className="border border-[#26211B] bg-[#13110F] p-6">
            <p className="font-mono text-xs text-[#C8A252] mb-3">
              READER ERRATA & SCHOLARLY SUBMISSIONS ({snapshot.corrections.length})
            </p>
            {snapshot.corrections.length === 0 ? (
              <p className="text-xs text-[#9C9284]">
                No pending reader corrections yet. Submissions sent from About the Archive appear
                here for editorial verification.
              </p>
            ) : (
              <ul className="divide-y divide-[#24201B]">
                {snapshot.corrections.map((corr) => (
                  <li key={corr.id} className="py-3.5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs font-mono text-[#C8A252]">
                        {corr.targetType.toUpperCase()} · {corr.targetTitle} · {corr.status}
                      </p>
                      <p className="mt-1 text-sm text-[#F2ECE1]">{corr.details}</p>
                      <p className="mt-0.5 text-xs text-[#9C9284]">
                        Submitted by {corr.submittedBy}
                        {corr.supportingSource ? ` · Source: ${corr.supportingSource}` : ''}
                      </p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          archiveApi.updateCorrectionStatus(corr.id, 'Accepted');
                          refreshSnapshot();
                          notify('Marked reader submission as Accepted.');
                        }}
                        className="border border-[#4B6B50] px-2.5 py-1 text-xs text-[#8BC493]"
                      >
                        Accept
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          archiveApi.updateCorrectionStatus(corr.id, 'Archived');
                          refreshSnapshot();
                          notify('Archived reader submission.');
                        }}
                        className="border border-[#2B2620] px-2.5 py-1 text-xs text-[#9C9284]"
                      >
                        Archive
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: CHAPTERS & PIPELINE */}
      {activeTab === 'chapters' && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-3">
            <h2 className="font-display text-2xl text-[#F2ECE1]">
              Chapter Workflow & Public Visibility Control
            </h2>
            <p className="text-xs text-[#9C9284]">
              Moving any chapter off “Published” immediately removes it from the public archive;
              moving a draft to “Published” makes it readable live.
            </p>
            <div className="divide-y divide-[#24201B] border border-[#26211B] bg-[#13110F]">
              {snapshot.chapters.map((ch) => (
                <div
                  key={ch.id}
                  className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-[#C8A252]">
                      {ch.dynastyId.toUpperCase()} · CH. {ch.chapterNumber} · {ch.status}
                    </p>
                    <p className="font-display text-lg text-[#F2ECE1] truncate">{ch.title}</p>
                    {ch.status === 'Published' && (
                      <button
                        type="button"
                        onClick={() => navigate(`/chapters/${ch.id}`)}
                        className="text-[11px] text-[#DFC07A] hover:underline"
                      >
                        View Live Chapter →
                      </button>
                    )}
                  </div>
                  <select
                    aria-label={`Workflow stage for ${ch.title}`}
                    value={ch.status}
                    onChange={(e) => updateChapterStage(ch, e.target.value as WorkflowStage)}
                    className="border border-[#3A3125] bg-[#181511] px-3 py-1.5 font-mono text-xs text-[#DFC07A] shrink-0"
                  >
                    {WORKFLOW_STAGES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleCreateChapter}
            className="lg:col-span-5 border border-[#26211B] bg-[#13110F] p-6 space-y-4 self-start"
          >
            <div className="flex items-center gap-2 font-mono text-xs text-[#C8A252]">
              <FilePlus2 className="h-4 w-4" />
              <span>AUTHOR NEW CHAPTER</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <select
                value={chDynastyId}
                onChange={(e) => setChDynastyId(e.target.value)}
                className="border border-[#2B2620] bg-[#100E0C] px-3 py-2 text-xs text-[#F2ECE1]"
              >
                {snapshot.dynasties.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min={1}
                value={chNumber}
                onChange={(e) => setChNumber(Number(e.target.value))}
                placeholder="Chapter #"
                className="border border-[#2B2620] bg-[#100E0C] px-3 py-2 text-xs text-[#F2ECE1]"
              />
            </div>
            <input
              type="text"
              required
              value={chTitle}
              onChange={(e) => setChTitle(e.target.value)}
              placeholder="Chapter Title *"
              className="w-full border border-[#2B2620] bg-[#100E0C] px-3 py-2 text-xs text-[#F2ECE1]"
            />
            <input
              type="text"
              value={chSubtitle}
              onChange={(e) => setChSubtitle(e.target.value)}
              placeholder="Subtitle / Scope"
              className="w-full border border-[#2B2620] bg-[#100E0C] px-3 py-2 text-xs text-[#F2ECE1]"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={chSpan}
                onChange={(e) => setChSpan(e.target.value)}
                placeholder="Chronology (e.g., c. 298–272 BCE)"
                className="border border-[#2B2620] bg-[#100E0C] px-3 py-2 text-xs text-[#F2ECE1]"
              />
              <select
                value={chStage}
                onChange={(e) => setChStage(e.target.value as WorkflowStage)}
                className="border border-[#2B2620] bg-[#100E0C] px-3 py-2 text-xs text-[#DFC07A]"
              >
                {WORKFLOW_STAGES.map((st) => (
                  <option key={st} value={st}>
                    Initial Stage: {st}
                  </option>
                ))}
              </select>
            </div>
            <textarea
              rows={3}
              required
              value={chIntro}
              onChange={(e) => setChIntro(e.target.value)}
              placeholder="Chapter Introduction *"
              className="w-full border border-[#2B2620] bg-[#100E0C] p-3 text-xs text-[#F2ECE1]"
            />
            <textarea
              rows={5}
              value={chBody}
              onChange={(e) => setChBody(e.target.value)}
              placeholder="Section paragraphs (separate paragraphs by blank lines)..."
              className="w-full border border-[#2B2620] bg-[#100E0C] p-3 text-xs text-[#F2ECE1]"
            />
            <button
              type="submit"
              className="w-full border border-[#C8A252] bg-[#C8A252] py-2.5 text-xs font-medium text-[#0D0C0B] hover:bg-[#DFC07A]"
            >
              Save Chapter to Archive Pipeline
            </button>
          </form>
        </div>
      )}

      {/* TAB 3: DYNASTIES */}
      {activeTab === 'dynasties' && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 divide-y divide-[#24201B] border border-[#26211B] bg-[#13110F]">
            {snapshot.dynasties.map((d) => (
              <div key={d.id} className="flex items-center justify-between gap-4 p-4">
                <div>
                  <p className="font-mono text-[11px] text-[#C8A252]">
                    {d.collectionGroup} · {d.chronologyLabel}
                  </p>
                  <p className="font-display text-xl text-[#F2ECE1]">{d.name}</p>
                </div>
                <select
                  aria-label={`Status for ${d.name}`}
                  value={d.status}
                  onChange={(e) => updateDynastyStage(d, e.target.value as WorkflowStage)}
                  className="border border-[#3A3125] bg-[#181511] px-3 py-1.5 font-mono text-xs text-[#DFC07A]"
                >
                  {WORKFLOW_STAGES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleCreateDynasty}
            className="lg:col-span-5 border border-[#26211B] bg-[#13110F] p-6 space-y-4 self-start"
          >
            <p className="font-mono text-xs text-[#C8A252]">REGISTER NEW DYNASTY / KINGDOM</p>
            <input
              type="text"
              required
              value={dynName}
              onChange={(e) => setDynName(e.target.value)}
              placeholder="Polity Name (e.g., Hoysala Empire) *"
              className="w-full border border-[#2B2620] bg-[#100E0C] px-3 py-2 text-xs text-[#F2ECE1]"
            />
            <input
              type="text"
              required
              value={dynFounder}
              onChange={(e) => setDynFounder(e.target.value)}
              placeholder="Founder *"
              className="w-full border border-[#2B2620] bg-[#100E0C] px-3 py-2 text-xs text-[#F2ECE1]"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={dynChronology}
                onChange={(e) => setDynChronology(e.target.value)}
                placeholder="Chronology (e.g., c. 1026–1343 CE)"
                className="border border-[#2B2620] bg-[#100E0C] px-3 py-2 text-xs text-[#F2ECE1]"
              />
              <select
                value={dynGroup}
                onChange={(e) => setDynGroup(e.target.value as DynastyCollectionGroup)}
                className="border border-[#2B2620] bg-[#100E0C] px-3 py-2 text-xs text-[#F2ECE1]"
              >
                <option value="Ancient">Ancient</option>
                <option value="Early Medieval">Early Medieval</option>
                <option value="Northeast India">Northeast India</option>
                <option value="Medieval and Early Modern">Medieval and Early Modern</option>
              </select>
            </div>
            <textarea
              rows={4}
              value={dynSummary}
              onChange={(e) => setDynSummary(e.target.value)}
              placeholder="Concise scholarly overview..."
              className="w-full border border-[#2B2620] bg-[#100E0C] p-3 text-xs text-[#F2ECE1]"
            />
            <button
              type="submit"
              className="w-full border border-[#C8A252] bg-[#C8A252] py-2.5 text-xs font-medium text-[#0D0C0B]"
            >
              Create Dynasty Draft
            </button>
          </form>
        </div>
      )}

      {/* TAB 4: HISTORICAL FIGURES */}
      {activeTab === 'figures' && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 divide-y divide-[#24201B] border border-[#26211B] bg-[#13110F]">
            {snapshot.figures.map((fig) => (
              <div key={fig.id} className="flex items-center justify-between gap-4 p-4">
                <div>
                  <p className="font-mono text-[11px] text-[#C8A252]">{fig.reignOrActivePeriod}</p>
                  <p className="font-display text-xl text-[#F2ECE1]">{fig.fullName}</p>
                </div>
                <select
                  aria-label={`Status for ${fig.fullName}`}
                  value={fig.status}
                  onChange={(e) => {
                    const next = e.target.value as WorkflowStage;
                    archiveApi.saveFigure(
                      { ...fig, status: next },
                      editorialSession.name,
                      `Figure status updated to ${next}`,
                      fig.status
                    );
                    refreshSnapshot();
                    notify(`Updated ${fig.fullName} to ${next}.`);
                  }}
                  className="border border-[#3A3125] bg-[#181511] px-3 py-1.5 font-mono text-xs text-[#DFC07A]"
                >
                  {WORKFLOW_STAGES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleCreateFigure}
            className="lg:col-span-5 border border-[#26211B] bg-[#13110F] p-6 space-y-4 self-start"
          >
            <p className="font-mono text-xs text-[#C8A252]">ADD HISTORICAL PERSONALITY</p>
            <input
              type="text"
              required
              value={figName}
              onChange={(e) => setFigName(e.target.value)}
              placeholder="Full Name *"
              className="w-full border border-[#2B2620] bg-[#100E0C] px-3 py-2 text-xs text-[#F2ECE1]"
            />
            <select
              value={figDynastyId}
              onChange={(e) => setFigDynastyId(e.target.value)}
              className="w-full border border-[#2B2620] bg-[#100E0C] px-3 py-2 text-xs text-[#F2ECE1]"
            >
              {snapshot.dynasties.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={figPeriod}
              onChange={(e) => setFigPeriod(e.target.value)}
              placeholder="Reign / Active Period"
              className="w-full border border-[#2B2620] bg-[#100E0C] px-3 py-2 text-xs text-[#F2ECE1]"
            />
            <textarea
              rows={4}
              required
              value={figBio}
              onChange={(e) => setFigBio(e.target.value)}
              placeholder="Biographical entry & historical significance *"
              className="w-full border border-[#2B2620] bg-[#100E0C] p-3 text-xs text-[#F2ECE1]"
            />
            <button
              type="submit"
              className="w-full border border-[#C8A252] bg-[#C8A252] py-2.5 text-xs font-medium text-[#0D0C0B]"
            >
              Create Figure Draft
            </button>
          </form>
        </div>
      )}

      {/* TAB 5: SOURCES */}
      {activeTab === 'sources' && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 divide-y divide-[#24201B] border border-[#26211B] bg-[#13110F]">
            {snapshot.sources.map((src) => (
              <div key={src.id} className="p-4">
                <p className="font-mono text-[11px] text-[#C8A252]">
                  {src.accessionCode} · {src.category} · {src.epistemicStatus}
                </p>
                <p className="font-display text-xl text-[#F2ECE1]">{src.title}</p>
                <p className="text-xs text-[#9C9284]">{src.authorOrInstitution}</p>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleCreateSource}
            className="lg:col-span-5 border border-[#26211B] bg-[#13110F] p-6 space-y-4 self-start"
          >
            <p className="font-mono text-xs text-[#C8A252]">CATALOGUE HISTORICAL SOURCE</p>
            <input
              type="text"
              required
              value={srcTitle}
              onChange={(e) => setSrcTitle(e.target.value)}
              placeholder="Source Title *"
              className="w-full border border-[#2B2620] bg-[#100E0C] px-3 py-2 text-xs text-[#F2ECE1]"
            />
            <input
              type="text"
              required
              value={srcAuthor}
              onChange={(e) => setSrcAuthor(e.target.value)}
              placeholder="Author / Institution *"
              className="w-full border border-[#2B2620] bg-[#100E0C] px-3 py-2 text-xs text-[#F2ECE1]"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={srcCategory}
                onChange={(e) => setSrcCategory(e.target.value as SourceCategory)}
                className="border border-[#2B2620] bg-[#100E0C] px-3 py-2 text-xs text-[#F2ECE1]"
              >
                <option value="Primary Sources">Primary Sources</option>
                <option value="Inscriptions">Inscriptions</option>
                <option value="Manuscripts">Manuscripts</option>
                <option value="Archaeological Evidence">Archaeological Evidence</option>
                <option value="Coins">Coins</option>
                <option value="Historical Literature">Historical Literature</option>
                <option value="Scholarly Books">Scholarly Books</option>
                <option value="Academic Journals">Academic Journals</option>
                <option value="Archival Records">Archival Records</option>
              </select>
              <select
                value={srcEpistemic}
                onChange={(e) => setSrcEpistemic(e.target.value as EpistemicStatus)}
                className="border border-[#2B2620] bg-[#100E0C] px-3 py-2 text-xs text-[#F2ECE1]"
              >
                <option value="Established Evidence">Established Evidence</option>
                <option value="Scholarly Interpretation">Scholarly Interpretation</option>
                <option value="Disputed Claim">Disputed Claim</option>
                <option value="Traditional Account">Traditional Account</option>
                <option value="Uncertain Chronology">Uncertain Chronology</option>
              </select>
            </div>
            <textarea
              rows={4}
              value={srcSummary}
              onChange={(e) => setSrcSummary(e.target.value)}
              placeholder="Source provenance & historiographical scope..."
              className="w-full border border-[#2B2620] bg-[#100E0C] p-3 text-xs text-[#F2ECE1]"
            />
            <button
              type="submit"
              className="w-full border border-[#C8A252] bg-[#C8A252] py-2.5 text-xs font-medium text-[#0D0C0B]"
            >
              Add to Source Library
            </button>
          </form>
        </div>
      )}

      {/* TAB 6: QUESTION BANK MANAGEMENT */}
      {activeTab === 'questions' && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 divide-y divide-[#24201B] border border-[#26211B] bg-[#13110F]">
            {snapshot.questions.map((q) => (
              <div key={q.id} className="p-4">
                <p className="font-mono text-[11px] text-[#C8A252]">
                  {q.type} · {q.difficulty} · {q.chapterId}
                </p>
                <p className="mt-1 text-sm text-[#F2ECE1]">{q.prompt}</p>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleCreateQuestion}
            className="lg:col-span-5 border border-[#26211B] bg-[#13110F] p-6 space-y-4 self-start"
          >
            <p className="font-mono text-xs text-[#C8A252]">AUTHOR CHAPTER ASSESSMENT QUESTION</p>
            <select
              value={qChapterId}
              onChange={(e) => setQChapterId(e.target.value)}
              className="w-full border border-[#2B2620] bg-[#100E0C] px-3 py-2 text-xs text-[#F2ECE1]"
            >
              {snapshot.chapters.map((c) => (
                <option key={c.id} value={c.id}>
                  Ch. {c.chapterNumber}: {c.title}
                </option>
              ))}
            </select>
            <div className="grid grid-cols-2 gap-3">
              <select
                value={qType}
                onChange={(e) => setQType(e.target.value as QuestionType)}
                className="border border-[#2B2620] bg-[#100E0C] px-3 py-2 text-xs text-[#F2ECE1]"
              >
                <option value="Multiple-Choice">Multiple-Choice</option>
                <option value="True or False">True or False</option>
                <option value="Short-Answer">Short-Answer</option>
                <option value="Long-Answer">Long-Answer</option>
                <option value="Analytical">Analytical</option>
                <option value="Comparative">Comparative</option>
                <option value="Research-Based">Research-Based</option>
              </select>
              <select
                value={qDifficulty}
                onChange={(e) => setQDifficulty(e.target.value as QuestionDifficulty)}
                className="border border-[#2B2620] bg-[#100E0C] px-3 py-2 text-xs text-[#F2ECE1]"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                <option value="Research Level">Research Level</option>
              </select>
            </div>
            <textarea
              rows={3}
              required
              value={qPrompt}
              onChange={(e) => setQPrompt(e.target.value)}
              placeholder="Question Prompt *"
              className="w-full border border-[#2B2620] bg-[#100E0C] p-3 text-xs text-[#F2ECE1]"
            />
            <textarea
              rows={2}
              required
              value={qAnswer}
              onChange={(e) => setQAnswer(e.target.value)}
              placeholder="Verified Answer *"
              className="w-full border border-[#2B2620] bg-[#100E0C] p-3 text-xs text-[#F2ECE1]"
            />
            <textarea
              rows={2}
              value={qExplanation}
              onChange={(e) => setQExplanation(e.target.value)}
              placeholder="Scholarly Explanation & Citation Note"
              className="w-full border border-[#2B2620] bg-[#100E0C] p-3 text-xs text-[#F2ECE1]"
            />
            <button
              type="submit"
              className="w-full border border-[#C8A252] bg-[#C8A252] py-2.5 text-xs font-medium text-[#0D0C0B]"
            >
              Publish Question
            </button>
          </form>
        </div>
      )}

      {/* TAB 7: REVISION HISTORY */}
      {activeTab === 'revisions' && (
        <div className="mt-8 border border-[#26211B] bg-[#13110F] p-6">
          <div className="flex items-center gap-2 font-mono text-xs text-[#C8A252] mb-4">
            <History className="h-4 w-4" />
            <span>EDITORIAL AUDIT & REVISION LOG</span>
          </div>
          <ol className="divide-y divide-[#24201B]">
            {snapshot.revisions.map((rev) => (
              <li key={rev.id} className="py-3.5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[#9C9284]">
                  <span className="text-[#DFC07A]">
                    {rev.entityType.toUpperCase()} · {rev.fromStage ? `${rev.fromStage} → ` : ''}
                    {rev.toStage}
                  </span>
                  <span>{new Date(rev.timestamp).toLocaleString()}</span>
                </div>
                <p className="mt-1 font-display text-lg text-[#F2ECE1]">{rev.entityTitle}</p>
                <p className="mt-0.5 text-[#A69C8E]">
                  {rev.editorName} — {rev.note}
                </p>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* TAB 8: CONTRIBUTORS */}
      {activeTab === 'contributors' && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 divide-y divide-[#24201B] border border-[#26211B] bg-[#13110F]">
            {snapshot.contributors.map((u) => (
              <div key={u.id} className="flex items-center justify-between gap-4 p-4">
                <div>
                  <p className="font-display text-xl text-[#F2ECE1]">{u.name}</p>
                  <p className="text-xs text-[#9C9284]">
                    {u.role} · {u.specialization}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    archiveApi.toggleContributorActive(u.id);
                    refreshSnapshot();
                  }}
                  className={`border px-3 py-1 font-mono text-xs ${
                    u.active
                      ? 'border-[#4B6B50] text-[#8BC493]'
                      : 'border-[#4A3D28] text-[#9C9284]'
                  }`}
                >
                  {u.active ? 'Active' : 'Suspended'}
                </button>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleAddContributor}
            className="lg:col-span-5 border border-[#26211B] bg-[#13110F] p-6 space-y-4 self-start"
          >
            <div className="flex items-center gap-2 font-mono text-xs text-[#C8A252]">
              <Users className="h-4 w-4" />
              <span>ADD EDITORIAL CONTRIBUTOR</span>
            </div>
            <input
              type="text"
              required
              value={contribName}
              onChange={(e) => setContribName(e.target.value)}
              placeholder="Scholar Full Name *"
              className="w-full border border-[#2B2620] bg-[#100E0C] px-3 py-2 text-xs text-[#F2ECE1]"
            />
            <select
              value={contribRole}
              onChange={(e) =>
                setContribRole(
                  e.target.value as
                    | 'Chief Historian'
                    | 'Managing Editor'
                    | 'Epigraphy Reviewer'
                    | 'Contributing Scholar'
                )
              }
              className="w-full border border-[#2B2620] bg-[#100E0C] px-3 py-2 text-xs text-[#F2ECE1]"
            >
              <option value="Contributing Scholar">Contributing Scholar</option>
              <option value="Epigraphy Reviewer">Epigraphy Reviewer</option>
              <option value="Managing Editor">Managing Editor</option>
              <option value="Chief Historian">Chief Historian</option>
            </select>
            <input
              type="text"
              value={contribSpec}
              onChange={(e) => setContribSpec(e.target.value)}
              placeholder="Historical Specialization"
              className="w-full border border-[#2B2620] bg-[#100E0C] px-3 py-2 text-xs text-[#F2ECE1]"
            />
            <button
              type="submit"
              className="w-full border border-[#C8A252] bg-[#C8A252] py-2.5 text-xs font-medium text-[#0D0C0B]"
            >
              Add Contributor
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
