import { CHAPTERS } from '../data/chapters';
import { DYNASTIES } from '../data/dynasties';
import { HISTORICAL_EVENTS, HISTORICAL_FIGURES } from '../data/figuresAndEvents';
import { HISTORICAL_PERIODS, REGIONS } from '../data/periodsAndRegions';
import {
  CITATIONS,
  GEO_TERRITORIES,
  HISTORICAL_PLACES,
  HISTORICAL_RELATIONSHIPS,
  HISTORICAL_ROUTES,
  INITIAL_EDITORIAL_USERS,
  INITIAL_REVISIONS,
  QUESTIONS,
  SOURCES,
} from '../data/sourcesMapsQuestions';
import type {
  AskArchivesResponse,
  BookmarkRecord,
  Chapter,
  Citation,
  CorrectionSubmission,
  Dynasty,
  EditorialUser,
  GeoTerritoryFeature,
  HistoricalEvent,
  HistoricalFigure,
  HistoricalPeriod,
  HistoricalPlace,
  HistoricalRelationship,
  HistoricalRoute,
  HistoricalSource,
  Question,
  Region,
  RevisionRecord,
  WorkflowStage,
} from '../types/archive';

const STORAGE_KEYS = {
  dynasties: 'iha_custom_dynasties_v1',
  chapters: 'iha_custom_chapters_v1',
  figures: 'iha_custom_figures_v1',
  sources: 'iha_custom_sources_v1',
  questions: 'iha_custom_questions_v1',
  revisions: 'iha_revisions_v1',
  contributors: 'iha_contributors_v1',
  bookmarks: 'iha_bookmarks_v1',
  progress: 'iha_reading_progress_v1',
  corrections: 'iha_corrections_v1',
};

export interface ArchiveSnapshot {
  periods: HistoricalPeriod[];
  regions: Region[];
  dynasties: Dynasty[];
  chapters: Chapter[];
  figures: HistoricalFigure[];
  events: HistoricalEvent[];
  places: HistoricalPlace[];
  sources: HistoricalSource[];
  citations: Citation[];
  questions: Question[];
  territories: GeoTerritoryFeature[];
  routes: HistoricalRoute[];
  relationships: HistoricalRelationship[];
  contributors: EditorialUser[];
  revisions: RevisionRecord[];
  corrections: CorrectionSubmission[];
}

export interface SearchResultItem {
  id: string;
  entityType: 'Dynasty' | 'Historical Figure' | 'Chapter' | 'Event' | 'Place' | 'Source';
  title: string;
  subtitle: string;
  route: string;
  snippet: string;
}

function readLocal<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors in restricted iframe sandboxes
  }
}

function mergeById<T extends { id: string }>(base: T[], overrides: T[]): T[] {
  const map = new Map<string, T>();
  for (const item of base) map.set(item.id, item);
  for (const item of overrides) map.set(item.id, item);
  return Array.from(map.values());
}

/**
 * Isolated REST-aligned API service layer.
 * Currently operates against the bundled academic dataset + browser localStorage
 * for editorial drafts/bookmarks, while routing live AI queries to Express POST /api/ask-archives.
 * Set VITE_API_BASE_URL when connecting to the FastAPI + MongoDB Atlas deployment.
 */
export const archiveApi = {
  getConfig() {
    const remoteBaseUrl = import.meta.env.VITE_API_BASE_URL || '';
    return {
      mode: remoteBaseUrl ? 'remote-fastapi' : 'local-archive-adapter',
      remoteBaseUrl,
    };
  },

  loadSnapshot(): ArchiveSnapshot {
    const customDynasties = readLocal<Dynasty[]>(STORAGE_KEYS.dynasties, []);
    const customChapters = readLocal<Chapter[]>(STORAGE_KEYS.chapters, []);
    const customFigures = readLocal<HistoricalFigure[]>(STORAGE_KEYS.figures, []);
    const customSources = readLocal<HistoricalSource[]>(STORAGE_KEYS.sources, []);
    const customQuestions = readLocal<Question[]>(STORAGE_KEYS.questions, []);
    const revisions = readLocal<RevisionRecord[]>(STORAGE_KEYS.revisions, INITIAL_REVISIONS);
    const contributors = readLocal<EditorialUser[]>(
      STORAGE_KEYS.contributors,
      INITIAL_EDITORIAL_USERS
    );
    const corrections = readLocal<CorrectionSubmission[]>(STORAGE_KEYS.corrections, []);

    return {
      periods: HISTORICAL_PERIODS,
      regions: REGIONS,
      dynasties: mergeById(DYNASTIES, customDynasties),
      chapters: mergeById(CHAPTERS, customChapters),
      figures: mergeById(HISTORICAL_FIGURES, customFigures),
      events: HISTORICAL_EVENTS,
      places: HISTORICAL_PLACES,
      sources: mergeById(SOURCES, customSources),
      citations: CITATIONS,
      questions: mergeById(QUESTIONS, customQuestions),
      territories: GEO_TERRITORIES,
      routes: HISTORICAL_ROUTES,
      relationships: HISTORICAL_RELATIONSHIPS,
      contributors,
      revisions,
      corrections,
    };
  },

  searchPublished(snapshot: ArchiveSnapshot, rawQuery: string): SearchResultItem[] {
    const q = rawQuery.trim().toLowerCase();
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    const matches = (text: string) => {
      const hay = text.toLowerCase();
      return tokens.every((t) => hay.includes(t));
    };

    const results: SearchResultItem[] = [];

    for (const d of snapshot.dynasties) {
      if (d.status !== 'Published') continue;
      if (
        matches(
          `${d.name} ${d.alternateNames?.join(' ') || ''} ${d.founder} ${d.capitals.join(' ')} ${d.summary}`
        )
      ) {
        results.push({
          id: `dyn-${d.id}`,
          entityType: 'Dynasty',
          title: d.name,
          subtitle: `${d.collectionGroup} · ${d.chronologyLabel}`,
          route: `/dynasties/${d.id}`,
          snippet: d.summary,
        });
      }
    }

    for (const f of snapshot.figures) {
      if (f.status !== 'Published') continue;
      if (
        matches(
          `${f.fullName} ${f.alternateNames.join(' ')} ${f.reignOrActivePeriod} ${f.biography.join(' ')}`
        )
      ) {
        results.push({
          id: `fig-${f.id}`,
          entityType: 'Historical Figure',
          title: f.fullName,
          subtitle: f.reignOrActivePeriod,
          route: `/figures/${f.id}`,
          snippet: f.historicalSignificance,
        });
      }
    }

    for (const c of snapshot.chapters) {
      if (c.status !== 'Published') continue;
      const bodyText = c.sections.map((s) => `${s.heading} ${s.paragraphs.join(' ')}`).join(' ');
      if (matches(`${c.title} ${c.subtitle} ${c.introduction} ${bodyText}`)) {
        results.push({
          id: `ch-${c.id}`,
          entityType: 'Chapter',
          title: `Ch. ${c.chapterNumber}: ${c.title}`,
          subtitle: `${c.chronologySpan} · ${c.readingMinutes} min read`,
          route: `/chapters/${c.id}`,
          snippet: c.subtitle,
        });
      }
    }

    for (const e of snapshot.events) {
      if (e.status !== 'Published') continue;
      if (matches(`${e.title} ${e.category} ${e.location} ${e.background} ${e.historicalSignificance}`)) {
        results.push({
          id: `ev-${e.id}`,
          entityType: 'Event',
          title: e.title,
          subtitle: `${e.category} · ${e.dateLabel}`,
          route: `/events?event=${e.id}`,
          snippet: e.historicalSignificance,
        });
      }
    }

    for (const p of snapshot.places) {
      if (matches(`${p.name} ${p.historicalNames.join(' ')} ${p.placeType} ${p.description}`)) {
        results.push({
          id: `pl-${p.id}`,
          entityType: 'Place',
          title: p.name,
          subtitle: `${p.placeType} · ${p.historicalNames.join(', ')}`,
          route: `/maps?place=${p.id}`,
          snippet: p.description,
        });
      }
    }

    for (const s of snapshot.sources) {
      if (s.status !== 'Published') continue;
      if (matches(`${s.title} ${s.authorOrInstitution} ${s.category} ${s.language} ${s.summary}`)) {
        results.push({
          id: `src-${s.id}`,
          entityType: 'Source',
          title: s.title,
          subtitle: `${s.category} · ${s.accessionCode}`,
          route: `/research?source=${s.id}`,
          snippet: s.summary,
        });
      }
    }

    return results.slice(0, 32);
  },

  // Bookmarks & Reading Progress
  getBookmarks(): BookmarkRecord[] {
    return readLocal<BookmarkRecord[]>(STORAGE_KEYS.bookmarks, []);
  },

  toggleBookmark(record: Omit<BookmarkRecord, 'savedAt'>): BookmarkRecord[] {
    const current = readLocal<BookmarkRecord[]>(STORAGE_KEYS.bookmarks, []);
    const exists = current.some((b) => b.id === record.id);
    const updated = exists
      ? current.filter((b) => b.id !== record.id)
      : [{ ...record, savedAt: new Date().toISOString() }, ...current];
    writeLocal(STORAGE_KEYS.bookmarks, updated);
    return updated;
  },

  getReadingProgress(): Record<string, number> {
    return readLocal<Record<string, number>>(STORAGE_KEYS.progress, {});
  },

  saveChapterProgress(chapterId: string, percent: number): Record<string, number> {
    const current = readLocal<Record<string, number>>(STORAGE_KEYS.progress, {});
    const clamped = Math.max(0, Math.min(100, Math.round(percent)));
    if ((current[chapterId] || 0) < clamped || clamped === 100) {
      current[chapterId] = clamped;
      writeLocal(STORAGE_KEYS.progress, current);
    }
    return { ...current };
  },

  // Reader Errata / Corrections
  submitCorrection(
    input: Omit<CorrectionSubmission, 'id' | 'status' | 'submittedAt'>
  ): CorrectionSubmission {
    const current = readLocal<CorrectionSubmission[]>(STORAGE_KEYS.corrections, []);
    const entry: CorrectionSubmission = {
      ...input,
      id: `corr-${Date.now()}`,
      status: 'Pending Review',
      submittedAt: new Date().toISOString(),
    };
    writeLocal(STORAGE_KEYS.corrections, [entry, ...current]);
    return entry;
  },

  updateCorrectionStatus(id: string, status: CorrectionSubmission['status']): void {
    const current = readLocal<CorrectionSubmission[]>(STORAGE_KEYS.corrections, []);
    const updated = current.map((c) => (c.id === id ? { ...c, status } : c));
    writeLocal(STORAGE_KEYS.corrections, updated);
  },

  // Admin Editorial Mutations + Revision History
  logRevision(entry: Omit<RevisionRecord, 'id' | 'timestamp'>): void {
    const current = readLocal<RevisionRecord[]>(STORAGE_KEYS.revisions, INITIAL_REVISIONS);
    const next: RevisionRecord = {
      ...entry,
      id: `rev-${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    writeLocal(STORAGE_KEYS.revisions, [next, ...current].slice(0, 80));
  },

  saveDynasty(dynasty: Dynasty, editorName: string, note: string, fromStage?: WorkflowStage): void {
    const custom = readLocal<Dynasty[]>(STORAGE_KEYS.dynasties, []);
    const merged = mergeById(custom, [dynasty]);
    writeLocal(STORAGE_KEYS.dynasties, merged);
    this.logRevision({
      entityType: 'dynasty',
      entityId: dynasty.id,
      entityTitle: dynasty.name,
      editorName,
      fromStage,
      toStage: dynasty.status,
      note,
    });
  },

  saveChapter(chapter: Chapter, editorName: string, note: string, fromStage?: WorkflowStage): void {
    const custom = readLocal<Chapter[]>(STORAGE_KEYS.chapters, []);
    const merged = mergeById(custom, [chapter]);
    writeLocal(STORAGE_KEYS.chapters, merged);
    this.logRevision({
      entityType: 'chapter',
      entityId: chapter.id,
      entityTitle: chapter.title,
      editorName,
      fromStage,
      toStage: chapter.status,
      note,
    });
  },

  saveFigure(figure: HistoricalFigure, editorName: string, note: string, fromStage?: WorkflowStage): void {
    const custom = readLocal<HistoricalFigure[]>(STORAGE_KEYS.figures, []);
    const merged = mergeById(custom, [figure]);
    writeLocal(STORAGE_KEYS.figures, merged);
    this.logRevision({
      entityType: 'figure',
      entityId: figure.id,
      entityTitle: figure.fullName,
      editorName,
      fromStage,
      toStage: figure.status,
      note,
    });
  },

  saveSource(source: HistoricalSource, editorName: string, note: string, fromStage?: WorkflowStage): void {
    const custom = readLocal<HistoricalSource[]>(STORAGE_KEYS.sources, []);
    const merged = mergeById(custom, [source]);
    writeLocal(STORAGE_KEYS.sources, merged);
    this.logRevision({
      entityType: 'source',
      entityId: source.id,
      entityTitle: source.title,
      editorName,
      fromStage,
      toStage: source.status,
      note,
    });
  },

  saveQuestion(question: Question, editorName: string, note: string, fromStage?: WorkflowStage): void {
    const custom = readLocal<Question[]>(STORAGE_KEYS.questions, []);
    const merged = mergeById(custom, [question]);
    writeLocal(STORAGE_KEYS.questions, merged);
    this.logRevision({
      entityType: 'question',
      entityId: question.id,
      entityTitle: question.prompt.slice(0, 72),
      editorName,
      fromStage,
      toStage: question.status,
      note,
    });
  },

  addContributor(user: Omit<EditorialUser, 'id'>): EditorialUser {
    const current = readLocal<EditorialUser[]>(
      STORAGE_KEYS.contributors,
      INITIAL_EDITORIAL_USERS
    );
    const created: EditorialUser = { ...user, id: `ed-${Date.now()}` };
    writeLocal(STORAGE_KEYS.contributors, [...current, created]);
    return created;
  },

  toggleContributorActive(id: string): void {
    const current = readLocal<EditorialUser[]>(
      STORAGE_KEYS.contributors,
      INITIAL_EDITORIAL_USERS
    );
    writeLocal(
      STORAGE_KEYS.contributors,
      current.map((u) => (u.id === id ? { ...u, active: !u.active } : u))
    );
  },

  // Live Retrieval-Augmented Generation over Published Archive Holdings
  async askArchives(
    snapshot: ArchiveSnapshot,
    query: string
  ): Promise<{
    response: AskArchivesResponse;
    retrievedRecords: {
      id: string;
      type: 'chapter' | 'source' | 'dynasty' | 'figure' | 'event';
      title: string;
      subtitle?: string;
      route: string;
      epistemicStatus?: string;
      score: number;
    }[];
  }> {
    const stopWords = new Set([
      'the', 'and', 'for', 'with', 'about', 'what', 'when', 'where', 'who', 'why', 'how',
      'was', 'were', 'did', 'does', 'are', 'from', 'into', 'that', 'this', 'their', 'indian',
      'history', 'empire', 'kingdom', 'dynasty', 'between', 'during', 'explain', 'compare',
    ]);
    const rawTokens = query
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, ' ')
      .split(/\s+/)
      .filter((t) => t.length >= 3 && !stopWords.has(t));

    const scoreText = (text: string) => {
      const lower = text.toLowerCase();
      let score = 0;
      for (const token of rawTokens) {
        if (lower.includes(token)) {
          score += 2;
          // Bonus for exact word boundary match
          if (new RegExp(`\\b${token}`).test(lower)) score += 1;
        }
      }
      return score;
    };

    type Candidate = {
      id: string;
      type: 'chapter' | 'source' | 'dynasty' | 'figure' | 'event';
      title: string;
      subtitle?: string;
      route: string;
      epistemicStatus?: string;
      excerpt: string;
      score: number;
    };

    const candidates: Candidate[] = [];

    for (const ch of snapshot.chapters.filter((c) => c.status === 'Published')) {
      const text = `${ch.title} ${ch.subtitle} ${ch.introduction} ${ch.sections
        .map((s) => `${s.heading} ${s.paragraphs.join(' ')}`)
        .join(' ')} ${ch.historicalEvidence.map((e) => e.statement).join(' ')} ${ch.historicalDebates
        .map((d) => `${d.topic} ${d.perspectives}`)
        .join(' ')}`;
      const score = scoreText(text);
      if (score > 0) {
        candidates.push({
          id: ch.id,
          type: 'chapter',
          title: `Chapter ${ch.chapterNumber}: ${ch.title}`,
          subtitle: ch.chronologySpan,
          route: `/chapters/${ch.id}`,
          epistemicStatus: 'Published Peer-Reviewed Chapter',
          excerpt: `${ch.introduction}\n${ch.sections
            .map((s) => `${s.heading}: ${s.paragraphs.join(' ')}`)
            .join('\n')}\nEvidence: ${ch.historicalEvidence
            .map((e) => `[${e.epistemicStatus}] ${e.statement}`)
            .join(' | ')}\nDebates: ${ch.historicalDebates
            .map((d) => `${d.topic}: ${d.perspectives}`)
            .join(' | ')}`.slice(0, 2600),
          score: score + 2,
        });
      }
    }

    for (const fig of snapshot.figures.filter((f) => f.status === 'Published')) {
      const text = `${fig.fullName} ${fig.alternateNames.join(' ')} ${fig.biography.join(' ')} ${fig.politicalActivities} ${fig.militaryCampaigns} ${fig.administration} ${fig.conflictingAccounts || ''}`;
      const score = scoreText(text);
      if (score > 0) {
        candidates.push({
          id: fig.id,
          type: 'figure',
          title: fig.fullName,
          subtitle: fig.reignOrActivePeriod,
          route: `/figures/${fig.id}`,
          epistemicStatus: fig.dateUncertaintyNote ? 'Biographical Dossier (Qualified Dates)' : 'Biographical Dossier',
          excerpt: `${fig.biography.join(' ')} Political: ${fig.politicalActivities} Military: ${fig.militaryCampaigns} Administration: ${fig.administration} Conflicting Accounts: ${fig.conflictingAccounts || 'None noted'}`.slice(
            0,
            1800
          ),
          score: score + 1,
        });
      }
    }

    for (const ev of snapshot.events.filter((e) => e.status === 'Published')) {
      const text = `${ev.title} ${ev.category} ${ev.location} ${ev.background} ${ev.causes.join(' ')} ${ev.sequenceOfEvents.join(' ')} ${ev.consequences.join(' ')}`;
      const score = scoreText(text);
      if (score > 0) {
        candidates.push({
          id: ev.id,
          type: 'event',
          title: ev.title,
          subtitle: `${ev.category} · ${ev.dateLabel}`,
          route: `/events?event=${ev.id}`,
          epistemicStatus: ev.epistemicStatus,
          excerpt: `Date: ${ev.dateLabel}. Location: ${ev.location}. Background: ${ev.background} Sequence: ${ev.sequenceOfEvents.join(' ')} Consequences: ${ev.consequences.join(' ')}`.slice(
            0,
            1600
          ),
          score,
        });
      }
    }

    for (const dyn of snapshot.dynasties.filter((d) => d.status === 'Published')) {
      const text = `${dyn.name} ${dyn.founder} ${dyn.introduction} ${dyn.administration} ${dyn.economy} ${dyn.artAndArchitecture} ${dyn.declineAndSuccession}`;
      const score = scoreText(text);
      if (score > 0) {
        candidates.push({
          id: dyn.id,
          type: 'dynasty',
          title: dyn.name,
          subtitle: dyn.chronologyLabel,
          route: `/dynasties/${dyn.id}`,
          epistemicStatus: 'Published Dynasty Monograph',
          excerpt: `${dyn.introduction} Administration: ${dyn.administration} Economy: ${dyn.economy} Decline: ${dyn.declineAndSuccession}`.slice(
            0,
            1600
          ),
          score,
        });
      }
    }

    for (const src of snapshot.sources.filter((s) => s.status === 'Published')) {
      const text = `${src.title} ${src.authorOrInstitution} ${src.category} ${src.summary} ${src.identifierOrPages}`;
      const score = scoreText(text);
      if (score > 0) {
        candidates.push({
          id: src.id,
          type: 'source',
          title: src.title,
          subtitle: `${src.accessionCode} · ${src.category}`,
          route: `/research?source=${src.id}`,
          epistemicStatus: src.epistemicStatus,
          excerpt: `${src.authorOrInstitution} (${src.publicationOrOriginDate}, ${src.language}). ${src.summary} Identifier: ${src.identifierOrPages}`,
          score,
        });
      }
    }

    const topCandidates = candidates
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);

    const res = await fetch('/api/ask-archives', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query,
        contextExcerpts: topCandidates.map(({ score: _score, ...rest }) => rest),
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || `Archive research service returned HTTP ${res.status}`);
    }

    return {
      response: data as AskArchivesResponse,
      retrievedRecords: topCandidates.map(({ excerpt: _excerpt, ...meta }) => meta),
    };
  },
};
