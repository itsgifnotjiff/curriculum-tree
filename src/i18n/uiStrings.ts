import type { Language } from '../types/curriculum';

export const UI_STRINGS = {
  appTitle: {
    fr: 'Constellation Scolaire',
    en: 'Curriculum Constellation',
  },
  appSubtitle: {
    fr: 'Maternelle → Cégep Vanier → McGill & Concordia',
    en: 'Preschool → Vanier CEGEP → McGill & Concordia',
  },
  viewTree: {
    fr: 'Arbre stellaire',
    en: 'Skill Tree',
  },
  viewTimeline: {
    fr: 'Ligne du temps',
    en: 'Timeline',
  },
  searchPlaceholder: {
    fr: 'Rechercher un cours, code (SN5, PHYS 357…), 3Blue1Brown…',
    en: 'Search skill, code (SN5, PHYS 357…), 3Blue1Brown…',
  },
  allKidsOverview: {
    fr: 'Vue Famille (Tous)',
    en: 'Family View (All)',
  },
  manageFamilyBtn: {
    fr: 'Famille & Sauvegarde',
    en: 'Family & Backup',
  },
  allSubjects: {
    fr: 'Toutes les constellations',
    en: 'All Constellations',
  },
  vanierLabel: {
    fr: 'Vanier 200.B1 :',
    en: 'Vanier 200.B1:',
  },
  vanierBoth: {
    fr: 'Pures + Santé',
    en: 'Pure + Health',
  },
  vanierPure: {
    fr: 'Sciences pures',
    en: 'Pure & Applied',
  },
  vanierHealth: {
    fr: 'Santé & Vie',
    en: 'Health & Life',
  },
  uniModulesLabel: {
    fr: 'Modules universitaires :',
    en: 'University Modules:',
  },
  beaconActivePrefix: {
    fr: 'Parcours illuminé depuis la maternelle vers :',
    en: 'Path illuminated from Preschool to:',
  },
  clearBeacon: {
    fr: 'Effacer le tracé',
    en: 'Clear Path',
  },
  fitScreen: {
    fr: 'Tout voir',
    en: 'Fit All',
  },
  locateInTree: {
    fr: 'Voir dans l’arbre',
    en: 'Locate in Tree',
  },
  traceGoalBtn: {
    fr: 'Illuminer le parcours depuis la maternelle',
    en: 'Illuminate Path from Preschool',
  },
  stopTraceBtn: {
    fr: 'Arrêter l’illumination du parcours',
    en: 'Clear Illuminated Path',
  },
  statusUnstarted: {
    fr: 'À découvrir',
    en: 'To Explore',
  },
  statusExploring: {
    fr: 'En exploration',
    en: 'Exploring Now',
  },
  statusMastered: {
    fr: 'Maîtrisé !',
    en: 'Mastered!',
  },
  kidSparkHeading: {
    fr: 'Étincelle de curiosité (à explorer ensemble)',
    en: 'Curiosity Spark (Explore Together)',
  },
  keyConceptsHeading: {
    fr: 'Notions et compétences clés',
    en: 'Key Concepts & Skills',
  },
  prereqsHeading: {
    fr: 'S’appuie sur (Préalables)',
    en: 'Builds Upon (Prerequisites)',
  },
  unlocksHeading: {
    fr: 'Débloque ensuite',
    en: 'Unlocks Next',
  },
  officialLinksHeading: {
    fr: 'Programmes et documents officiels',
    en: 'Official Curriculum & Portals',
  },
  enrichmentLinksHeading: {
    fr: 'Découvertes, vidéos & simulations interactives',
    en: 'Cool Videos, Simulations & Interactive Links',
  },
  addCustomLinkBtn: {
    fr: '+ Ajouter un lien coup de cœur',
    en: '+ Add Favorite Link',
  },
  familyNotesHeading: {
    fr: 'Journal & souvenirs de famille',
    en: 'Family Notes & Memories',
  },
  familyNotesPlaceholder: {
    fr: 'Ex. : Expérience réalisée un dimanche pluvieux, vidéo adorée, questions posées…',
    en: 'E.g., Tried this kitchen experiment together, favorite video moment, questions asked…',
  },
  noPrereqsRoot: {
    fr: 'Racine fondatrice (aucun préalable — point de départ dès 4 ans !)',
    en: 'Foundational root (no prerequisites — starts right at age 4!)',
  },
  capstoneReached: {
    fr: 'Sommet universitaire atteint !',
    en: 'University Capstone Summit!',
  },
  themeCosmic: {
    fr: 'Mode Nuit stellaire',
    en: 'Cosmic Night Mode',
  },
  themeAtlas: {
    fr: 'Mode Atlas clair',
    en: 'Daylight Atlas Mode',
  },
} as const;

export function ui(key: keyof typeof UI_STRINGS, lang: Language): string {
  return UI_STRINGS[key][lang];
}
