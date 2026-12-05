import { useState } from 'react';
import { CheckCircle2, Database, Scale, ShieldCheck } from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';
import { archiveApi } from '../services/archiveApi';
import type { CorrectionSubmission } from '../types/archive';

export function AboutArchiveView() {
  const { refreshSnapshot, navigate } = useArchive();
  const [targetType, setTargetType] = useState<CorrectionSubmission['targetType']>('chapter');
  const [targetTitle, setTargetTitle] = useState('');
  const [submittedBy, setSubmittedBy] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [supportingSource, setSupportingSource] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetTitle.trim() || !submittedBy.trim() || !details.trim()) return;
    archiveApi.submitCorrection({
      targetType,
      targetTitle: targetTitle.trim(),
      submittedBy: submittedBy.trim(),
      email: email.trim() || undefined,
      details: details.trim(),
      supportingSource: supportingSource.trim() || undefined,
    });
    refreshSnapshot();
    setSubmitted(true);
    setTargetTitle('');
    setDetails('');
    setSupportingSource('');
  };

  return (
    <div className="mx-auto max-w-[1160px] px-6 py-14 space-y-16">
      <header className="border-b border-[#26211B] pb-8">
        <p className="font-mono text-xs tracking-[0.18em] text-[#C8A252]">
          INSTITUTIONAL CHARTER & EDITORIAL POLICY
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-6xl text-[#F2ECE1]">
          About Indian History Archives
        </h1>
        <p className="mt-4 font-display text-2xl italic text-[#DFC07A]">
          “Every dynasty has a story. Every ruler has a history. Every event deserves documentation.
          Every historical claim deserves evidence.”
        </p>
        <p className="mt-5 max-w-3xl text-base leading-[1.82] text-[#CFC6B6]">
          Indian History Archives is designed as a free, publicly accessible academic encyclopedia
          dedicated to documenting the entire sweep of Indian subcontinent history without
          discrimination across regions, communities, religions, languages, or political traditions.
        </p>
      </header>

      {/* Editorial Standards */}
      <section id="methodology" className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="border border-[#26211B] bg-[#13110F] p-6">
          <Scale className="h-5 w-5 text-[#C8A252]" />
          <h2 className="mt-4 font-display text-2xl text-[#F2ECE1]">Epistemic Rigor</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#A69C8E]">
            Every article distinguishes verified primary evidence (epigraphy, archaeology, dated
            coinage) from scholarly interpretations, disputed claims, traditional accounts, and
            uncertain chronology. Dates are qualified with <em>c.</em> wherever exact years cannot
            be proven.
          </p>
        </div>

        <div className="border border-[#26211B] bg-[#13110F] p-6">
          <ShieldCheck className="h-5 w-5 text-[#C8A252]" />
          <h2 className="mt-4 font-display text-2xl text-[#F2ECE1]">Six-Stage Peer Workflow</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#A69C8E]">
            Content progresses from Research → Draft → Historical Review → Editorial Review →
            Approved → Published. Only verified Published holdings appear in public reading views
            and Ask the Archives retrieval.
          </p>
        </div>

        <div className="border border-[#26211B] bg-[#13110F] p-6">
          <Database className="h-5 w-5 text-[#C8A252]" />
          <h2 className="mt-4 font-display text-2xl text-[#F2ECE1]">
            Transparent Architecture
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#A69C8E]">
            This live preview executes React/TypeScript against an isolated API service adapter
            (local archive + browser persistence for bookmarks and drafts) alongside an Express
            server-side Gemini RAG bridge. A complete Python FastAPI + MongoDB Atlas (16
            collections) + Firebase Auth blueprint is included for production deployment.
          </p>
        </div>
      </section>

      {/* 16-Collection Database Blueprint Summary */}
      <section className="border border-[#26211B] bg-[#13110F] p-7">
        <p className="font-mono text-xs text-[#C8A252]">
          MONGODB ATLAS 16-COLLECTION SCHEMA ARCHITECTURE
        </p>
        <h2 className="mt-2 font-display text-3xl text-[#F2ECE1]">
          Relational Integrity Across Interconnected Collections
        </h2>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 font-mono text-xs text-[#CFC6B6]">
          {[
            'historical_periods',
            'regions',
            'dynasties',
            'rulers',
            'chapters',
            'events',
            'places',
            'sources',
            'citations',
            'questions',
            'maps',
            'relationships',
            'media',
            'users',
            'bookmarks',
            'corrections',
          ].map((col) => (
            <div key={col} className="border border-[#25201B] bg-[#100E0C] px-3 py-2 text-[#DFC07A]">
              {col}
            </div>
          ))}
        </div>
      </section>

      {/* Public Errata & Corrections Submission Form */}
      <section id="corrections" className="border border-[#362E24] bg-[#14120F] p-7 sm:p-8">
        <p className="font-mono text-xs text-[#C8A252]">READER ERRATA & CONTACT</p>
        <h2 className="mt-2 font-display text-3xl text-[#F2ECE1]">
          Submit a Historical Correction or Citation Suggestion
        </h2>
        <p className="mt-2 text-sm text-[#A69C8E]">
          Scholars, students, and readers may flag chronological nuances, missing inscriptions, or
          citation updates. Submissions route directly into the Editorial Console review queue.
        </p>

        {submitted && (
          <div className="mt-5 flex items-center justify-between gap-3 border border-[#4B6B50] bg-[#142016] px-4 py-3 text-xs text-[#DFEFE1]">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#7BB383]" />
              Thank you—your errata submission has been logged for editorial review.
            </span>
            <button
              type="button"
              onClick={() => navigate('/admin')}
              className="text-[#DFC07A] underline"
            >
              Inspect in Editorial Console →
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <select
            value={targetType}
            onChange={(e) => setTargetType(e.target.value as CorrectionSubmission['targetType'])}
            className="border border-[#2B2620] bg-[#100E0C] px-3.5 py-2.5 text-xs text-[#F2ECE1]"
          >
            <option value="chapter">Chapter</option>
            <option value="dynasty">Dynasty Monograph</option>
            <option value="figure">Historical Figure</option>
            <option value="event">Historical Event</option>
            <option value="source">Primary / Secondary Source</option>
            <option value="general">General Archive Inquiry</option>
          </select>

          <input
            type="text"
            required
            value={targetTitle}
            onChange={(e) => setTargetTitle(e.target.value)}
            placeholder="Article, Chapter, or Source Title *"
            className="border border-[#2B2620] bg-[#100E0C] px-3.5 py-2.5 text-xs text-[#F2ECE1]"
          />

          <input
            type="text"
            required
            value={submittedBy}
            onChange={(e) => setSubmittedBy(e.target.value)}
            placeholder="Your Name / Institutional Affiliation *"
            className="border border-[#2B2620] bg-[#100E0C] px-3.5 py-2.5 text-xs text-[#F2ECE1]"
          />

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Contact Email (optional)"
            className="border border-[#2B2620] bg-[#100E0C] px-3.5 py-2.5 text-xs text-[#F2ECE1]"
          />

          <input
            type="text"
            value={supportingSource}
            onChange={(e) => setSupportingSource(e.target.value)}
            placeholder="Supporting Inscription, Manuscript, or Peer-Reviewed Citation"
            className="sm:col-span-2 border border-[#2B2620] bg-[#100E0C] px-3.5 py-2.5 text-xs text-[#F2ECE1]"
          />

          <textarea
            rows={4}
            required
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Describe the proposed factual revision, chronological qualification, or bibliographic addition *"
            className="sm:col-span-2 border border-[#2B2620] bg-[#100E0C] p-3.5 text-xs text-[#F2ECE1]"
          />

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="border border-[#C8A252] bg-[#C8A252] px-6 py-2.5 text-xs font-medium text-[#0D0C0B] hover:bg-[#DFC07A]"
            >
              Submit to Editorial Review Queue
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
