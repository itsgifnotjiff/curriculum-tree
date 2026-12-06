export type Language = 'fr' | 'en';

export interface LocalizedText {
  fr: string;
  en: string;
}

export type SubjectId =
  | 'math'
  | 'physics'
  | 'chem_bio'
  | 'cs'
  | 'languages'
  | 'humanities';

export type StageId =
  | 'preschool'
  | 'elem_cycle_1'
  | 'elem_cycle_2'
  | 'elem_cycle_3'
  | 'sec_cycle_1'
  | 'sec_cycle_2'
  | 'cegep_s1_s2'
  | 'cegep_s3_s4'
  | 'uni_core'
  | 'uni_advanced';

export type ResourceCategory =
  | 'official_portal'
  | 'official_pdf'
  | 'interactive'
  | 'video'
  | 'game'
  | 'reference';

export interface ResourceLink {
  id: string;
  title: LocalizedText;
  url: string;
  urlFr?: string;
  urlEn?: string;
  provider: string;
  category: ResourceCategory;
  languageBadge: 'FR' | 'EN' | 'FR/EN';
  ageNote?: LocalizedText;
}

export type PathwayTag =
  | 'core_quebec'
  | 'vanier_shared'
  | 'vanier_pure_applied'
  | 'vanier_health_life'
  | 'uni_mcgill_phys_cs'
  | 'uni_concordia_maca'
  | 'uni_custom';

export interface CurriculumNode {
  id: string;
  code?: string;
  title: LocalizedText;
  subtitle?: LocalizedText;
  stage: StageId;
  gradeLabel: LocalizedText;
  ageRange: string;
  subject: SubjectId;
  pathways: PathwayTag[];
  moduleId?: string;
  description: LocalizedText;
  kidSpark: LocalizedText;
  keyConcepts: LocalizedText[];
  prerequisites: string[];
  layout: {
    laneOffset?: number;
    columnOrder: number;
  };
  officialLinks: ResourceLink[];
  enrichmentLinks: ResourceLink[];
}

export interface StageDefinition {
  id: StageId;
  order: number;
  shortTitle: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  ageRange: string;
  institutionLabel: LocalizedText;
  summary: LocalizedText;
  officialPortalFr: string;
  officialPortalEn: string;
}

export interface SubjectDefinition {
  id: SubjectId;
  order: number;
  title: LocalizedText;
  shortTitle: LocalizedText;
  colorVar: string;
  hexDark: string;
  hexLight: string;
  description: LocalizedText;
}

export interface UniversityModule {
  id: string;
  institution: LocalizedText;
  programTitle: LocalizedText;
  shortLabel: LocalizedText;
  familyOwnerBadge?: LocalizedText;
  credits: number;
  accentColor: string;
  officialProgramUrl: string;
  summary: LocalizedText;
  nodes: CurriculumNode[];
  isCustom?: boolean;
}

export type MasteryStatus = 'unstarted' | 'exploring' | 'mastered';

export type KidAvatarId = 'rocket' | 'telescope' | 'atom' | 'owl' | 'sparkles' | 'compass';

export interface KidProfile {
  id: string;
  name: string;
  avatar: KidAvatarId;
  color: string;
  currentStage: StageId;
  nodeStatus: Record<string, MasteryStatus>;
}

export interface CustomNodeUserEntry {
  notes: string;
  customLinks: ResourceLink[];
}
