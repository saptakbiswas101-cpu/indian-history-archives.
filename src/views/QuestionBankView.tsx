import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useArchive } from '../context/ArchiveContext';
import type { Question, QuestionDifficulty, QuestionType } from '../types/archive';

const QUESTION_TYPES: ('All' | QuestionType)[] = [
  'All',
  'Multiple-Choice',
  'True or False',
  'Chronological Ordering',
  'Short-Answer',
  'Long-Answer',
  'Analytical',
  'Comparative',
  'Research-Based',
];

const DIFFICULTIES: ('All' | QuestionDifficulty)[] = [
  'All',
  'Beginner',
  'Intermediate',
  'Advanced',
  'Research Level',
];

export function QuestionBankView({ initialChapterId }: { initialChapterId?: string }) {
  const { snapshot, navigate } = useArchive();
  const [dynastyFilter, setDynastyFilter] = useState<string>('all');
  const [chapterFilter, setChapterFilter] = useState<string>(initialChapterId || 'all');
  const [typeFilter, setTypeFilter] = useState<'All' | QuestionType>('All');
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | QuestionDifficulty>('All');

  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [orderingState, setOrderingState] = useState<Record<string, string[]>>({});
  const [textDrafts, setTextDrafts] = useState<Record<string, string>>({});
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (initialChapterId) setChapterFilter(initialChapterId);
  }, [initialChapterId]);

  const publishedQuestions = useMemo(
    () => snapshot.questions.filter((q) => q.status === 'Published'),
    [snapshot.questions]
  );

  // Initialize chronological ordering state
  useEffect(() => {
    setOrderingState((prev) => {
      const next = { ...prev };
      for (const q of publishedQuestions) {
        if (q.type === 'Chronological Ordering' && q.orderingItems && !next[q.id]) {
          next[q.id] = [...q.orderingItems];
        }
      }
      return next;
    });
  }, [publishedQuestions]);

  const filtered = useMemo(() => {
    return publishedQuestions.filter((q) => {
      if (dynastyFilter !== 'all' && q.dynastyId !== dynastyFilter) return false;
      if (chapterFilter !== 'all' && q.chapterId !== chapterFilter) return false;
      if (typeFilter !== 'All' && q.type !== typeFilter) return false;
      if (difficultyFilter !== 'All' && q.difficulty !== difficultyFilter) return false;
      return true;
    });
  }, [publishedQuestions, dynastyFilter, chapterFilter, typeFilter, difficultyFilter]);

  const scoreSummary = useMemo(() => {
    let attempted = 0;
    let correct = 0;
    for (const q of filtered) {
      if (!checkedQuestions[q.id]) continue;
      if (q.type === 'Multiple-Choice' || q.type === 'True or False') {
        attempted++;
        if (selectedOptions[q.id] === q.answer) correct++;
      } else if (q.type === 'Chronological Ordering' && q.correctOrder) {
        attempted++;
        const current = orderingState[q.id] || [];
        if (
          current.length === q.correctOrder.length &&
          current.every((val, idx) => val === q.correctOrder![idx])
        ) {
          correct++;
        }
      }
    }
    return { attempted, correct };
  }, [filtered, checkedQuestions, selectedOptions, orderingState]);

  const moveOrderItem = (qId: string, idx: number, dir: -1 | 1) => {
    setOrderingState((prev) => {
      const list = [...(prev[qId] || [])];
      const target = idx + dir;
      if (target < 0 || target >= list.length) return prev;
      [list[idx], list[target]] = [list[target], list[idx]];
      return { ...prev, [qId]: list };
    });
  };

  const resetPractice = () => {
    setSelectedOptions({});
    setCheckedQuestions({});
    setTextDrafts({});
    const resetOrder: Record<string, string[]> = {};
    for (const q of publishedQuestions) {
      if (q.type === 'Chronological Ordering' && q.orderingItems) {
        resetOrder[q.id] = [...q.orderingItems];
      }
    }
    setOrderingState(resetOrder);
  };

  const getChapterTitle = (cid: string) => {
    const ch = snapshot.chapters.find((c) => c.id === cid);
    return ch ? `Ch. ${ch.chapterNumber}: ${ch.title}` : cid;
  };

  const getDynastyName = (did: string) =>
    snapshot.dynasties.find((d) => d.id === did)?.name || did;

  const isQuestionCorrect = (q: Question): boolean | null => {
    if (!checkedQuestions[q.id]) return null;
    if (q.type === 'Multiple-Choice' || q.type === 'True or False') {
      return selectedOptions[q.id] === q.answer;
    }
    if (q.type === 'Chronological Ordering' && q.correctOrder) {
      const curr = orderingState[q.id] || [];
      return curr.every((v, idx) => v === q.correctOrder![idx]);
    }
    return null;
  };

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-14">
      <header className="border-b border-[#26211B] pb-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-[#C8A252]">
              ACADEMIC QUESTION BANK · EIGHT ASSESSMENT FORMATS
            </p>
            <h1 className="mt-2.5 font-display text-4xl sm:text-5xl text-[#F2ECE1]">
              Chapter-by-Chapter Research Assessments
            </h1>
          </div>
          <div className="flex items-center gap-4">
            {scoreSummary.attempted > 0 && (
              <div className="border border-[#3B3123] bg-[#16130F] px-4 py-2 font-mono text-xs text-[#DFC07A] tabular-nums">
                Objective Score: {scoreSummary.correct} / {scoreSummary.attempted}
              </div>
            )}
            <button
              type="button"
              onClick={resetPractice}
              className="inline-flex items-center gap-1.5 border border-[#2B2620] px-3 py-2 text-xs text-[#CFC6B6] hover:border-[#5C4B2C]"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Session
            </button>
          </div>
        </div>

        {/* Multi-Axis Filters */}
        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <select
            aria-label="Filter by dynasty"
            value={dynastyFilter}
            onChange={(e) => {
              setDynastyFilter(e.target.value);
              setChapterFilter('all');
            }}
            className="border border-[#2B2620] bg-[#141210] px-3 py-2.5 text-xs text-[#CFC6B6]"
          >
            <option value="all">All Featured Dynasties</option>
            {snapshot.dynasties
              .filter((d) => d.featured)
              .map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
          </select>

          <select
            aria-label="Filter by chapter"
            value={chapterFilter}
            onChange={(e) => setChapterFilter(e.target.value)}
            className="border border-[#2B2620] bg-[#141210] px-3 py-2.5 text-xs text-[#CFC6B6]"
          >
            <option value="all">All Chapters</option>
            {snapshot.chapters
              .filter(
                (c) =>
                  c.status === 'Published' &&
                  (dynastyFilter === 'all' || c.dynastyId === dynastyFilter)
              )
              .map((c) => (
                <option key={c.id} value={c.id}>
                  {getDynastyName(c.dynastyId)} — Ch. {c.chapterNumber}: {c.title}
                </option>
              ))}
          </select>

          <select
            aria-label="Filter by question format"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as 'All' | QuestionType)}
            className="border border-[#2B2620] bg-[#141210] px-3 py-2.5 text-xs text-[#CFC6B6]"
          >
            {QUESTION_TYPES.map((t) => (
              <option key={t} value={t}>
                Format: {t}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by difficulty"
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value as 'All' | QuestionDifficulty)}
            className="border border-[#2B2620] bg-[#141210] px-3 py-2.5 text-xs text-[#CFC6B6]"
          >
            {DIFFICULTIES.map((d) => (
              <option key={d} value={d}>
                Level: {d}
              </option>
            ))}
          </select>
        </div>
      </header>

      {/* Questions List */}
      <div className="mt-10 space-y-6">
        {filtered.length === 0 ? (
          <div className="border border-[#26211B] bg-[#13110F] p-12 text-center">
            <p className="font-display text-2xl text-[#F2ECE1]">
              No Questions Match Selected Filters
            </p>
            <p className="mt-2 text-sm text-[#9C9284]">
              Broaden your chapter, format, or difficulty filter to practice additional questions.
            </p>
          </div>
        ) : (
          filtered.map((q, index) => {
            const checked = Boolean(checkedQuestions[q.id]);
            const verdict = isQuestionCorrect(q);
            const isObjective = q.type === 'Multiple-Choice' || q.type === 'True or False';
            const isOrdering = q.type === 'Chronological Ordering';

            return (
              <article
                key={q.id}
                className="border border-[#26211B] bg-[#13110F] p-6 sm:p-7 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9C9284]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[#C8A252]">
                      ITEM {String(index + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{q.type}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#DFC07A]">{q.difficulty}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/chapters/${q.chapterId}`)}
                    className="inline-flex items-center gap-1.5 text-[#CFC6B6] hover:text-[#DFC07A]"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-[#C8A252]" />
                    <span>
                      {getDynastyName(q.dynastyId)} · {getChapterTitle(q.chapterId)}
                    </span>
                  </button>
                </div>

                <h2 className="font-display text-2xl text-[#F2ECE1] leading-snug">{q.prompt}</h2>

                {/* Objective MCQ / True-False */}
                {isObjective && q.options && (
                  <div className="space-y-2 pt-1">
                    {q.options.map((opt) => {
                      const picked = selectedOptions[q.id] === opt;
                      const isAns = opt === q.answer;
                      let cls =
                        'border-[#2B2620] bg-[#171411] text-[#CFC6B6] hover:border-[#5C4B2C]';
                      if (checked && isAns) {
                        cls = 'border-[#5F8A64] bg-[#142016] text-[#E6F4E8]';
                      } else if (checked && picked && !isAns) {
                        cls = 'border-[#9E4F46] bg-[#241413] text-[#F4D9D6]';
                      } else if (picked) {
                        cls = 'border-[#C8A252] bg-[#211C15] text-[#DFC07A]';
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setSelectedOptions((prev) => ({ ...prev, [q.id]: opt }))
                          }
                          className={`block w-full border px-4 py-3 text-left text-sm transition-colors ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                    <div className="pt-2">
                      <button
                        type="button"
                        disabled={!selectedOptions[q.id]}
                        onClick={() =>
                          setCheckedQuestions((prev) => ({ ...prev, [q.id]: true }))
                        }
                        className="border border-[#C8A252] bg-[#C8A252] px-4 py-2 text-xs font-medium text-[#0D0C0B] hover:bg-[#DFC07A] disabled:opacity-40"
                      >
                        Check Answer
                      </button>
                    </div>
                  </div>
                )}

                {/* Interactive Chronological Ordering */}
                {isOrdering && orderingState[q.id] && (
                  <div className="space-y-2 pt-1">
                    {orderingState[q.id].map((item, idx) => (
                      <div
                        key={item}
                        className="flex items-center justify-between gap-3 border border-[#2B2620] bg-[#171411] px-4 py-2.5 text-sm text-[#F2ECE1]"
                      >
                        <span className="flex items-center gap-3">
                          <span className="font-mono text-xs text-[#C8A252]">{idx + 1}.</span>
                          <span>{item}</span>
                        </span>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => moveOrderItem(q.id, idx, -1)}
                            disabled={idx === 0}
                            aria-label="Move earlier"
                            className="border border-[#2B2620] p-1 text-[#9C9284] hover:text-[#DFC07A] disabled:opacity-30"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveOrderItem(q.id, idx, 1)}
                            disabled={idx === orderingState[q.id].length - 1}
                            aria-label="Move later"
                            className="border border-[#2B2620] p-1 text-[#9C9284] hover:text-[#DFC07A] disabled:opacity-30"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          setCheckedQuestions((prev) => ({ ...prev, [q.id]: true }))
                        }
                        className="border border-[#C8A252] bg-[#C8A252] px-4 py-2 text-xs font-medium text-[#0D0C0B] hover:bg-[#DFC07A]"
                      >
                        Verify Chronological Sequence
                      </button>
                    </div>
                  </div>
                )}

                {/* Open-Ended Scholarly / Analytical / Research Prompts */}
                {!isObjective && !isOrdering && (
                  <div className="space-y-3 pt-1">
                    <textarea
                      rows={3}
                      value={textDrafts[q.id] || ''}
                      onChange={(e) =>
                        setTextDrafts((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      placeholder="Draft your analytical response or key historiographical points before reviewing the model answer..."
                      className="w-full border border-[#2B2620] bg-[#100E0C] p-3.5 text-sm text-[#F2ECE1] placeholder-[#7D7468] focus:border-[#C8A252] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setCheckedQuestions((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                      }
                      className="border border-[#5C4B2C] bg-[#1C1712] px-4 py-2 text-xs font-medium text-[#DFC07A] hover:bg-[#251E16]"
                    >
                      {checked ? 'Hide Model Answer' : 'Reveal Model Answer & References'}
                    </button>
                  </div>
                )}

                {/* Answer & Explanation Panel */}
                {checked && (
                  <div className="border-t border-[#26211B] bg-[#16130F] p-5 space-y-3 text-sm">
                    <div className="flex items-center gap-2 font-mono text-xs">
                      {verdict === true && (
                        <span className="inline-flex items-center gap-1.5 text-[#7BB383]">
                          <CheckCircle2 className="h-4 w-4" /> CORRECT VERIFICATION
                        </span>
                      )}
                      {verdict === false && (
                        <span className="inline-flex items-center gap-1.5 text-[#D87C72]">
                          <XCircle className="h-4 w-4" /> REVIEW EXPECTED ANSWER
                        </span>
                      )}
                      {verdict === null && (
                        <span className="text-[#C8A252]">SCHOLARLY MODEL RESPONSE</span>
                      )}
                    </div>
                    <p className="text-[#F2ECE1] leading-relaxed">{q.answer}</p>
                    <p className="text-xs leading-relaxed text-[#A69C8E]">{q.explanation}</p>
                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#24201B] text-xs">
                      <span className="text-[#9C9284]">Verified References:</span>
                      {q.sourceIds.map((sid) => {
                        const src = snapshot.sources.find((s) => s.id === sid);
                        if (!src) return null;
                        return (
                          <button
                            key={sid}
                            type="button"
                            onClick={() => navigate(`/research?source=${sid}`)}
                            className="text-[#DFC07A] underline decoration-[#5C4B2C] underline-offset-4"
                          >
                            {src.title} ({src.accessionCode})
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
