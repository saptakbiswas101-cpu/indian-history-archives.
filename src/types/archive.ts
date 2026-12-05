export type WorkflowStage =
  | 'Research'
  | 'Draft'
  | 'Historical Review'
  | 'Editorial Review'
  | 'Approved'
  | 'Published';

export type EpistemicStatus =
  | 'Established Evidence'
  | 'Scholarly Interpretation'
  | 'Disputed Claim'
  | 'Traditional Account'
  | 'Uncertain Chronology';

export type RegionId =
  | 'north'
  | 'south'
  | 'deccan'
  | 'west'
  | 'east'
  | 'northeast'
  | 'northwest';

export type PeriodId =
  | 'prehistoric'
  | 'ancient'
  | 'early-medieval'
  | 'medieval'
  | 'early-modern'
  | 'colonial'
  | 'modern';

export type DynastyCollectionGroup =
  | 'Ancient'
  | 'Early Medieval'
  | 'Northeast India'
  | 'Medieval and Early Modern';

export interface Region {
  id: RegionId;
  name: string;
  modernGeography: string;
  historicalSignificance: string;
}

export interface PeriodTimelinePoint {
  dateLabel: string;
  yearSort: number; // negative for BCE, positive for CE
  title: string;
  description: string;
}

export interface HistoricalPeriod {
  id: PeriodId;
  name: string;
  dateSpan: string;
  startYear: number;
  endYear: number;
  shortDescription: string;
  overview: string[];
  overlapNote: string;
  regions: RegionId[];
  keyDynastyIds: string[];
  keyRulerIds: string[];
  keyEventIds: string[];
  culturalDevelopments: string[];
  technologicalDevelopments: string[];
  timeline: PeriodTimelinePoint[];
  plateKey: 'hero' | 'ancient' | 'south' | 'northeast' | 'maratha';
}

export interface RulerSuccessionEntry {
  rulerId?: string;
  name: string;
  reignPeriod: string;
  yearStart: number;
  yearEnd?: number;
  notes: string;
  uncertainDates?: boolean;
}

export interface LineageNode {
  id: string;
  name: string;
  reign?: string;
  relationToParent?: string;
  uncertainLink?: boolean;
  children?: LineageNode[];
}

export interface ChapterSyllabusItem {
  number: number;
  chapterId?: string; // present if published full chapter exists
  title: string;
  focus: string;
  status: WorkflowStage;
}

export interface Dynasty {
  id: string;
  name: string;
  alternateNames?: string[];
  collectionGroup: DynastyCollectionGroup;
  periodIds: PeriodId[];
  regionIds: RegionId[];
  chronologyLabel: string;
  startYear: number;
  endYear: number;
  founder: string;
  capitals: string[];
  geographicalExtent: string;
  featured: boolean;
  plateKey: 'ancient' | 'south' | 'northeast' | 'maratha';
  status: WorkflowStage;
  summary: string;
  introduction: string;
  origin: string;
  administration: string;
  militaryOrganisation: string;
  economy: string;
  society: string;
  religionAndPhilosophy: string;
  artAndArchitecture: string;
  literatureAndCulture: string;
  importantWars: string;
  foreignRelations: string;
  declineAndSuccession: string;
  historicalLegacy: string;
  successiveRulers: RulerSuccessionEntry[];
  familyTree?: LineageNode;
  familyTreeNote?: string;
  sourceIds: string[];
  chapterSyllabus: ChapterSyllabusItem[];
  updatedAt: string;
}

export interface ChapterSection {
  id: string;
  heading: string;
  subsections?: {
    subheading: string;
    paragraphs: string[];
  }[];
  paragraphs: string[];
  pullQuote?: {
    text: string;
    attribution: string;
  };
  citationIds?: string[];
}

export interface Chapter {
  id: string;
  dynastyId: string;
  periodId: PeriodId;
  regionIds: RegionId[];
  chapterNumber: number;
  title: string;
  subtitle: string;
  chronologySpan: string;
  readingMinutes: number;
  status: WorkflowStage;
  author: string;
  lastReviewed: string;
  introduction: string;
  sections: ChapterSection[];
  keyPersonalities: { name: string; role: string; figureId?: string }[];
  keyDates: { date: string; event: string }[];
  historicalEvidence: {
    statement: string;
    epistemicStatus: EpistemicStatus;
    sourceId: string;
  }[];
  historicalDebates: {
    topic: string;
    perspectives: string;
    epistemicStatus: EpistemicStatus;
  }[];
  citationIds: string[];
  sourceIds: string[];
  relatedChapterIds: string[];
  mapPlaceIds?: string[];
}

export interface HistoricalFigure {
  id: string;
  fullName: string;
  alternateNames: string[];
  birthDate: string;
  deathDate: string;
  dateUncertaintyNote?: string;
  reignOrActivePeriod: string;
  dynastyId: string;
  periodIds: PeriodId[];
  regionIds: RegionId[];
  featured: boolean;
  status: WorkflowStage;
  familyRelationships: { relation: string; name: string; note?: string }[];
  biography: string[];
  politicalActivities: string;
  militaryCampaigns: string;
  administration: string;
  culturalAndReligiousContributions: string;
  conflictingAccounts?: string;
  historicalSignificance: string;
  relatedEventIds: string[];
  sourceIds: string[];
}

export type EventCategory =
  | 'Battles and Wars'
  | 'Treaties'
  | 'Political Developments'
  | 'Revolutions'
  | 'Resistance Movements'
  | 'Religious Developments'
  | 'Cultural Events'
  | 'Scientific Achievements';

export interface HistoricalEvent {
  id: string;
  title: string;
  category: EventCategory;
  dateLabel: string;
  yearSort: number;
  approximateDate: boolean;
  location: string;
  placeId?: string;
  regionIds: RegionId[];
  periodId: PeriodId;
  dynastyIds: string[];
  figureIds: string[];
  chapterIds: string[];
  status: WorkflowStage;
  background: string;
  causes: string[];
  sequenceOfEvents: string[];
  consequences: string[];
  historicalSignificance: string;
  epistemicStatus: EpistemicStatus;
  sourceIds: string[];
}

export interface HistoricalPlace {
  id: string;
  name: string;
  historicalNames: string[];
  placeType: 'Capital' | 'Fort' | 'Battle Site' | 'Epigraphic Site' | 'Port & Trade Hub';
  coordinates: [number, number]; // [lat, lng]
  regionId: RegionId;
  periodIds: PeriodId[];
  dynastyIds: string[];
  description: string;
  linkedEventId?: string;
}

export type SourceCategory =
  | 'Primary Sources'
  | 'Inscriptions'
  | 'Manuscripts'
  | 'Archaeological Evidence'
  | 'Coins'
  | 'Historical Literature'
  | 'Scholarly Books'
  | 'Academic Journals'
  | 'Archival Records';

export interface HistoricalSource {
  id: string;
  accessionCode: string;
  title: string;
  authorOrInstitution: string;
  publicationOrOriginDate: string;
  language: string;
  category: SourceCategory;
  originalOrTranslated: 'Original' | 'Translation' | 'Bilingual Critical Edition' | 'Secondary Synthesis';
  identifierOrPages: string;
  digitalLink?: string;
  licensingAndCopyright: string;
  epistemicStatus: EpistemicStatus;
  summary: string;
  relatedDynastyIds: string[];
  status: WorkflowStage;
}

export interface Citation {
  id: string;
  sourceId: string;
  claim: string;
  locator: string;
  epistemicStatus: EpistemicStatus;
  note?: string;
}

export type QuestionType =
  | 'Multiple-Choice'
  | 'True or False'
  | 'Chronological Ordering'
  | 'Short-Answer'
  | 'Long-Answer'
  | 'Analytical'
  | 'Comparative'
  | 'Research-Based';

export type QuestionDifficulty =
  | 'Beginner'
  | 'Intermediate'
  | 'Advanced'
  | 'Research Level';

export interface Question {
  id: string;
  chapterId: string;
  dynastyId: string;
  type: QuestionType;
  difficulty: QuestionDifficulty;
  prompt: string;
  options?: string[]; // for Multiple-Choice or True/False
  orderingItems?: string[]; // scrambled or canonical list for Chronological Ordering
  correctOrder?: string[]; // canonical order for Chronological Ordering
  answer: string;
  explanation: string;
  sourceIds: string[];
  status: WorkflowStage;
}

export interface GeoTerritoryFeature {
  id: string;
  dynastyId: string;
  name: string;
  eraLabel: string;
  periodId: PeriodId;
  yearApprox: number;
  color: string;
  accuracyCaveat: string;
  polygon: [number, number][]; // [lat, lng] rings
}

export interface HistoricalRoute {
  id: string;
  name: string;
  routeType: 'Imperial Highway' | 'Maritime Trade & Naval' | 'Riverine & Frontier' | 'Military Campaign';
  periodId: PeriodId;
  dynastyIds: string[];
  description: string;
  coordinates: [number, number][];
}

export interface HistoricalRelationship {
  id: string;
  fromType: 'dynasty' | 'ruler' | 'chapter' | 'event' | 'place';
  fromId: string;
  relation: string;
  toType: 'dynasty' | 'ruler' | 'chapter' | 'event' | 'place' | 'source' | 'region';
  toId: string;
  certainty: EpistemicStatus;
}

export interface MediaAsset {
  id: string;
  key: 'hero' | 'ancient' | 'south' | 'northeast' | 'maratha';
  url: string;
  caption: string;
  archivalPlateNumber: string;
  attributionNote: string;
}

export interface EditorialUser {
  id: string;
  name: string;
  role: 'Chief Historian' | 'Managing Editor' | 'Epigraphy Reviewer' | 'Contributing Scholar';
  specialization: string;
  active: boolean;
}

export interface BookmarkRecord {
  id: string;
  itemType: 'chapter' | 'dynasty' | 'figure' | 'source';
  itemId: string;
  title: string;
  subtitle: string;
  route: string;
  savedAt: string;
}

export interface CorrectionSubmission {
  id: string;
  targetType: 'chapter' | 'dynasty' | 'figure' | 'event' | 'source' | 'general';
  targetTitle: string;
  submittedBy: string;
  email?: string;
  details: string;
  supportingSource?: string;
  status: 'Pending Review' | 'Accepted' | 'Archived';
  submittedAt: string;
}

export interface RevisionRecord {
  id: string;
  entityType: 'dynasty' | 'chapter' | 'figure' | 'source' | 'question';
  entityId: string;
  entityTitle: string;
  editorName: string;
  fromStage?: WorkflowStage;
  toStage: WorkflowStage;
  note: string;
  timestamp: string;
}

export interface AskArchivesResponse {
  answer: string;
  evidenceSummary: string;
  insufficientEvidence: boolean;
  establishedFacts: string[];
  scholarlyDebates: string[];
  citedChapters: { id: string; title: string; route: string; relevance: string }[];
  citedSources: { id: string; title: string; route: string; epistemicNote: string }[];
}
