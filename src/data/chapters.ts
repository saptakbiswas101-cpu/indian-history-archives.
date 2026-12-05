import type { Chapter } from '../types/archive';
import { CHAPTERS_PART_ONE } from './chaptersMauryaGuptaAhom';
import { CHAPTERS_PART_TWO } from './chaptersMarathaCholaVjn';
import { CHAPTERS_MAURYA_EXTENDED_AND_ANCIENT } from './chaptersMauryaExtendedAndAncient';
import { CHAPTERS_EARLY_MEDIEVAL_AND_NORTHEAST } from './chaptersEarlyMedievalAndNortheast';
import { CHAPTERS_MEDIEVAL_AND_EARLY_MODERN } from './chaptersMedievalAndEarlyModern';

export const CHAPTERS: Chapter[] = [
  ...CHAPTERS_PART_ONE,
  ...CHAPTERS_MAURYA_EXTENDED_AND_ANCIENT,
  ...CHAPTERS_PART_TWO,
  ...CHAPTERS_EARLY_MEDIEVAL_AND_NORTHEAST,
  ...CHAPTERS_MEDIEVAL_AND_EARLY_MODERN,
];
