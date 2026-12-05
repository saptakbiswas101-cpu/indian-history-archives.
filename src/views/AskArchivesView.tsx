import { useState } from 'react';
import { AlertTriangle, ArrowRight, BookOpen, Loader2, Scale, Send, Sparkles } from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';
import { archiveApi } from '../services/archiveApi';
import type { AskArchivesResponse } from '../types/archive';

const SAMPLE_QUESTIONS = [
  'How did Ashoka’s public policy of Dhamma differ from sectarian Buddhism, and what inscriptions verify this?',
  'Compare the Paik system of the Ahom Kingdom with Chhatrapati Shivaji Maharaj’s salaried Ashtapradhan governance.',
  'What do the Uttaramerur inscriptions tell us about Chola local governance, and how do historians debate Chola centralization?',
  'Was the Battle of Talikota (1565) the sudden end of the Vijayanagara Empire, and what happened afterward?',
];

export function AskArchivesView() {
  const { snapshot, navigate } = useArchive();
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AskArchivesResponse | null>(null);
  const [retrieved, setRetrieved] = useState<
    {
      id: string;
      type: string;
      title: string;
      subtitle?: string;
      route: string;
      epistemicStatus?: string;
    }[]
  >([]);

  const runInquiry = async (promptText: string) => {
    const clean = promptText.trim();
    if (!clean) return;
    setQuery(clean);
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await archiveApi.askArchives(snapshot, clean);
      setResult(data.response);
      setRetrieved(data.retrievedRecords);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to reach the server-side Ask the Archives endpoint.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-14">
      <header className="border-b border-[#26211B] pb-8">
        <div className="flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#C8A252]">
          <Sparkles className="h-4 w-4" />
          <span>RETRIEVAL-AUGMENTED RESEARCH DESK</span>
        </div>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl text-[#F2ECE1]">
          Ask the Archives
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#CFC6B6]">
          Ask complex historiographical questions across Indian History Archives. Queries retrieve
          only published chapters, biographical dossiers, event records, and catalogued primary
          sources—synthesized server-side via Gemini with strict non-fabrication safeguards.
        </p>
      </header>

      {/* Query Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          runInquiry(query);
        }}
        className="mt-8 border border-[#3B3123] bg-[#14120F] p-5"
      >
        <label htmlFor="archive-query" className="block font-mono text-xs text-[#C8A252] mb-2">
          ENTER HISTORICAL RESEARCH QUESTION
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id="archive-query"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., How did Lachit Borphukan’s riverine strategy defeat Mughal forces at Saraighat?"
            className="flex-1 border border-[#2B2620] bg-[#0F0D0B] px-4 py-3 text-sm text-[#F2ECE1] placeholder-[#7D7468] focus:border-[#C8A252] focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || query.trim().length < 3}
            className="inline-flex items-center justify-center gap-2 border border-[#C8A252] bg-[#C8A252] px-6 py-3 text-xs font-medium text-[#0D0C0B] hover:bg-[#DFC07A] disabled:opacity-45 whitespace-nowrap shrink-0"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Consulting Holdings...
              </>
            ) : (
              <>
                <Send className="h-3.5 w-3.5" /> Query Archive
              </>
            )}
          </button>
        </div>

        <div className="mt-4 space-y-2">
          <p className="text-[11px] text-[#9C9284]">Sample archival research prompts:</p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {SAMPLE_QUESTIONS.map((sq) => (
              <button
                key={sq}
                type="button"
                onClick={() => runInquiry(sq)}
                className="border border-[#24201B] bg-[#11100E] px-3 py-2 text-left text-xs text-[#CFC6B6] hover:border-[#5C4B2C] hover:text-[#DFC07A] transition-colors"
              >
                {sq}
              </button>
            ))}
          </div>
        </div>
      </form>

      {/* Error State */}
      {error && (
        <div className="mt-8 border border-[#6E3630] bg-[#1F1211] p-5 text-sm text-[#F4D9D6]">
          <div className="flex items-center gap-2 font-mono text-xs text-[#E59288]">
            <AlertTriangle className="h-4 w-4" />
            <span>RESEARCH SYNTHESIS ERROR</span>
          </div>
          <p className="mt-2">{error}</p>
        </div>
      )}

      {/* Grounded Synthesis Output */}
      {result && (
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <article className="lg:col-span-8 space-y-7 border border-[#2B2620] bg-[#13110F] p-6 sm:p-8">
            <header className="border-b border-[#24201B] pb-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono text-[#C8A252]">
                  {result.insufficientEvidence
                    ? 'INSUFFICIENT EVIDENCE IN CURRENT HOLDINGS'
                    : result.evidenceSummary.toUpperCase()}
                </span>
                <span className="font-mono text-[11px] text-[#9C9284]">
                  Grounded in {retrieved.length} retrieved records
                </span>
              </div>
              <h2 className="mt-2 font-display text-3xl text-[#F2ECE1]">
                Archival Research Synthesis
              </h2>
            </header>

            <div className="space-y-4 text-base leading-[1.82] text-[#E6DFD3]">
              {result.answer.split('\n').filter(Boolean).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {result.establishedFacts.length > 0 && (
              <section className="border-t border-[#24201B] pt-6">
                <h3 className="font-mono text-xs text-[#C8A252]">
                  ESTABLISHED EVIDENCE FROM ARCHIVE
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#CFC6B6]">
                  {result.establishedFacts.map((fact, i) => (
                    <li key={i} className="border-b border-[#211D18] pb-2 last:border-b-0">
                      {fact}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {result.scholarlyDebates.length > 0 && (
              <section className="border border-[#362E24] bg-[#16130F] p-5">
                <div className="flex items-center gap-2 font-mono text-xs text-[#C8A252]">
                  <Scale className="h-3.5 w-3.5" />
                  <span>HISTORIOGRAPHICAL DEBATES & CAVEATS</span>
                </div>
                <ul className="mt-3 space-y-2 text-sm text-[#CFC6B6]">
                  {result.scholarlyDebates.map((deb, i) => (
                    <li key={i}>· {deb}</li>
                  ))}
                </ul>
              </section>
            )}
          </article>

          {/* Right Column: Citations & Retrieved Context Audit Trail */}
          <aside className="lg:col-span-4 space-y-6">
            {result.citedChapters.length > 0 && (
              <div className="border border-[#26211B] bg-[#13110F] p-5">
                <p className="font-mono text-xs text-[#C8A252] mb-3">
                  CITED ARCHIVE CHAPTERS & DOSSIERS
                </p>
                <ul className="space-y-3 text-xs">
                  {result.citedChapters.map((ch) => (
                    <li key={ch.id} className="border-b border-[#221E19] pb-3 last:border-b-0">
                      <button
                        type="button"
                        onClick={() => navigate(ch.route)}
                        className="group text-left"
                      >
                        <p className="font-display text-lg text-[#DFC07A] group-hover:underline">
                          {ch.title}
                        </p>
                        <p className="mt-1 text-[#9C9284]">{ch.relevance}</p>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {result.citedSources.length > 0 && (
              <div className="border border-[#26211B] bg-[#13110F] p-5">
                <p className="font-mono text-xs text-[#C8A252] mb-3">
                  CITED PRIMARY & SECONDARY SOURCES
                </p>
                <ul className="space-y-3 text-xs">
                  {result.citedSources.map((src) => (
                    <li key={src.id} className="border-b border-[#221E19] pb-3 last:border-b-0">
                      <button
                        type="button"
                        onClick={() => navigate(src.route)}
                        className="text-left hover:text-[#DFC07A]"
                      >
                        <p className="text-sm text-[#F2ECE1]">{src.title}</p>
                        <p className="mt-1 text-[#9C9284]">{src.epistemicNote}</p>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="border border-[#26211B] bg-[#12100E] p-5">
              <p className="font-mono text-xs text-[#9C9284] mb-3">
                RETRIEVAL TRANSPARENCY ({retrieved.length} RECORDS)
              </p>
              <ul className="space-y-2 text-xs">
                {retrieved.map((rec) => (
                  <li key={`${rec.type}-${rec.id}`}>
                    <button
                      type="button"
                      onClick={() => navigate(rec.route)}
                      className="flex w-full items-center justify-between gap-2 text-left text-[#A69C8E] hover:text-[#DFC07A]"
                    >
                      <span className="inline-flex items-center gap-1.5 truncate">
                        <BookOpen className="h-3 w-3 shrink-0 text-[#C8A252]" />
                        <span className="truncate">{rec.title}</span>
                      </span>
                      <ArrowRight className="h-3 w-3 shrink-0" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
