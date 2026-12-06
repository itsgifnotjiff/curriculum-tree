import { computed, reactive, watch } from 'vue';
import type {
  CurriculumNode,
  CustomNodeUserEntry,
  KidAvatarId,
  KidProfile,
  Language,
  LocalizedText,
  MasteryStatus,
  ResourceLink,
  StageId,
  SubjectId,
  UniversityModule,
} from '../types/curriculum';
import {
  BUILTIN_UNIVERSITY_MODULES,
  assembleCurriculumNodes,
} from '../data/modules';
import {
  compileConstellationGraph,
  getAncestors,
  getDescendants,
  tracePathToGoal,
} from '../utils/graphEngine';

export type ThemeMode = 'cosmic' | 'atlas';
export type ViewMode = 'tree' | 'timeline';
export type VanierProfileFilter = 'both' | 'pure_applied' | 'health_life';

interface PersistedFamilyState {
  language: Language;
  theme: ThemeMode;
  viewMode: ViewMode;
  vanierProfile: VanierProfileFilter;
  enabledModules: string[];
  activeKidId: string; // 'family' or a specific KidProfile.id
  kids: KidProfile[];
  customNodeEntries: Record<string, CustomNodeUserEntry>;
  customModules: UniversityModule[];
}

const STORAGE_KEY = 'curriculum_constellation_family_v1';

function createDefaultKids(): KidProfile[] {
  return [
    {
      id: 'kid-1',
      name: 'Explorateur 1',
      avatar: 'rocket',
      color: '#f59e0b',
      currentStage: 'preschool',
      nodeStatus: {
        'pre-curiosity-numbers': 'exploring',
        'pre-sensory-nature': 'exploring',
        'pre-language-stories': 'exploring',
      },
    },
    {
      id: 'kid-2',
      name: 'Explorateur 2',
      avatar: 'telescope',
      color: '#38bdf8',
      currentStage: 'preschool',
      nodeStatus: {},
    },
  ];
}

function loadInitialState(): PersistedFamilyState {
  const fallback: PersistedFamilyState = {
    language: 'fr',
    theme: 'cosmic',
    viewMode: 'tree',
    vanierProfile: 'both',
    enabledModules: ['mcgill_phys_cs', 'concordia_maca'],
    activeKidId: 'kid-1',
    kids: createDefaultKids(),
    customNodeEntries: {},
    customModules: [],
  };

  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PersistedFamilyState>;
    return {
      language: parsed.language === 'en' ? 'en' : 'fr',
      theme: parsed.theme === 'atlas' ? 'atlas' : 'cosmic',
      viewMode: parsed.viewMode === 'timeline' ? 'timeline' : 'tree',
      vanierProfile: parsed.vanierProfile ?? 'both',
      enabledModules: Array.isArray(parsed.enabledModules)
        ? parsed.enabledModules
        : fallback.enabledModules,
      activeKidId: parsed.activeKidId ?? 'kid-1',
      kids:
        Array.isArray(parsed.kids) && parsed.kids.length > 0
          ? parsed.kids
          : fallback.kids,
      customNodeEntries: parsed.customNodeEntries ?? {},
      customModules: Array.isArray(parsed.customModules) ? parsed.customModules : [],
    };
  } catch {
    return fallback;
  }
}

const persisted = reactive<PersistedFamilyState>(loadInitialState());

const session = reactive({
  selectedNodeId: null as string | null,
  hoveredNodeId: null as string | null,
  goalBeaconNodeId: null as string | null,
  activeSubjectFilter: 'all' as 'all' | SubjectId,
  searchQuery: '',
  isFamilyModalOpen: false,
  focusNodeRequest: null as { nodeId: string; timestamp: number } | null,
});

// Sync theme & language attributes on <html> and persist to localStorage
if (typeof window !== 'undefined') {
  const applyDomAttributes = () => {
    document.documentElement.setAttribute('data-theme', persisted.theme);
    document.documentElement.setAttribute('lang', persisted.language);
  };
  applyDomAttributes();

  watch(
    persisted,
    (val) => {
      applyDomAttributes();
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(val));
      } catch {
        // Ignore storage quota errors
      }
    },
    { deep: true },
  );
}

const allModules = computed<UniversityModule[]>(() => [
  ...BUILTIN_UNIVERSITY_MODULES,
  ...persisted.customModules,
]);

const activeCurriculumNodes = computed<CurriculumNode[]>(() => {
  const assembled = assembleCurriculumNodes(
    persisted.enabledModules,
    persisted.customModules,
  );

  // Filter Vanier S4 profile-exclusive options if user narrowed to Pure & Applied or Health & Life
  if (persisted.vanierProfile === 'pure_applied') {
    return assembled.filter(
      (n) =>
        !n.pathways.includes('vanier_health_life') ||
        n.pathways.includes('vanier_shared') ||
        n.pathways.includes('vanier_pure_applied'),
    );
  }
  if (persisted.vanierProfile === 'health_life') {
    return assembled.filter(
      (n) =>
        !n.pathways.includes('vanier_pure_applied') ||
        n.pathways.includes('vanier_shared') ||
        n.pathways.includes('vanier_health_life'),
    );
  }
  return assembled;
});

const compiledGraph = computed(() =>
  compileConstellationGraph(activeCurriculumNodes.value),
);

const selectedNode = computed<CurriculumNode | null>(() => {
  if (!session.selectedNodeId) return null;
  return (
    activeCurriculumNodes.value.find((n) => n.id === session.selectedNodeId) ??
    null
  );
});

const goalBeaconNode = computed<CurriculumNode | null>(() => {
  if (!session.goalBeaconNodeId) return null;
  return (
    activeCurriculumNodes.value.find((n) => n.id === session.goalBeaconNodeId) ??
    null
  );
});

const highlightedTrace = computed(() => {
  if (session.goalBeaconNodeId) {
    return tracePathToGoal(session.goalBeaconNodeId, activeCurriculumNodes.value);
  }
  const focusId = session.hoveredNodeId ?? session.selectedNodeId;
  if (!focusId) {
    return { nodeIds: new Set<string>(), edgeIds: new Set<string>() };
  }
  const ancestors = getAncestors(focusId, activeCurriculumNodes.value);
  const descendants = getDescendants(focusId, activeCurriculumNodes.value);
  const nodeIds = new Set<string>([focusId, ...ancestors, ...descendants]);
  const edgeIds = new Set<string>();

  for (const n of activeCurriculumNodes.value) {
    for (const p of n.prerequisites) {
      const onChain =
        (n.id === focusId && ancestors.has(p)) ||
        (ancestors.has(n.id) && ancestors.has(p)) ||
        (p === focusId && descendants.has(n.id)) ||
        (descendants.has(p) && descendants.has(n.id));
      if (onChain) {
        edgeIds.add(`${p}->${n.id}`);
      }
    }
  }
  return { nodeIds, edgeIds };
});

const matchingNodeIds = computed<Set<string> | null>(() => {
  const q = session.searchQuery.trim().toLowerCase();
  const subj = session.activeSubjectFilter;
  if (!q && subj === 'all') return null;

  const set = new Set<string>();
  for (const n of activeCurriculumNodes.value) {
    if (subj !== 'all' && n.subject !== subj) continue;
    if (!q) {
      set.add(n.id);
      continue;
    }
    const haystack = [
      n.code ?? '',
      n.title.fr,
      n.title.en,
      n.subtitle?.fr ?? '',
      n.subtitle?.en ?? '',
      n.description.fr,
      n.description.en,
      ...n.keyConcepts.flatMap((c) => [c.fr, c.en]),
      ...n.enrichmentLinks.flatMap((l) => [l.provider, l.title.fr, l.title.en]),
    ]
      .join(' ')
      .toLowerCase();

    if (haystack.includes(q)) {
      set.add(n.id);
    }
  }
  return set;
});

const activeKid = computed<KidProfile | null>(() => {
  if (persisted.activeKidId === 'family') return null;
  return persisted.kids.find((k) => k.id === persisted.activeKidId) ?? persisted.kids[0] ?? null;
});

export function useCurriculumStore() {
  const t = (text: LocalizedText | undefined): string => {
    if (!text) return '';
    return text[persisted.language] || text.fr || text.en;
  };

  const resolveLinkUrl = (link: ResourceLink): string => {
    if (persisted.language === 'fr' && link.urlFr) return link.urlFr;
    if (persisted.language === 'en' && link.urlEn) return link.urlEn;
    return link.url;
  };

  const toggleLanguage = () => {
    persisted.language = persisted.language === 'fr' ? 'en' : 'fr';
  };

  const setLanguage = (lang: Language) => {
    persisted.language = lang;
  };

  const toggleTheme = () => {
    persisted.theme = persisted.theme === 'cosmic' ? 'atlas' : 'cosmic';
  };

  const toggleModule = (moduleId: string) => {
    const idx = persisted.enabledModules.indexOf(moduleId);
    if (idx >= 0) {
      persisted.enabledModules.splice(idx, 1);
    } else {
      persisted.enabledModules.push(moduleId);
    }
  };

  const selectNode = (nodeId: string | null) => {
    session.selectedNodeId = nodeId;
  };

  const locateNodeInTree = (nodeId: string) => {
    persisted.viewMode = 'tree';
    session.selectedNodeId = nodeId;
    session.focusNodeRequest = { nodeId, timestamp: Date.now() };
  };

  const toggleGoalBeacon = (nodeId: string) => {
    session.goalBeaconNodeId =
      session.goalBeaconNodeId === nodeId ? null : nodeId;
  };

  const getKidNodeStatus = (kidId: string, nodeId: string): MasteryStatus => {
    const kid = persisted.kids.find((k) => k.id === kidId);
    return kid?.nodeStatus[nodeId] ?? 'unstarted';
  };

  const setKidNodeStatus = (
    kidId: string,
    nodeId: string,
    status: MasteryStatus,
  ) => {
    const kid = persisted.kids.find((k) => k.id === kidId);
    if (!kid) return;
    if (status === 'unstarted') {
      delete kid.nodeStatus[nodeId];
    } else {
      kid.nodeStatus[nodeId] = status;
    }
  };

  const isNodeReadyForKid = (kidId: string, node: CurriculumNode): boolean => {
    const current = getKidNodeStatus(kidId, node.id);
    if (current !== 'unstarted') return false;
    if (node.prerequisites.length === 0) return true;
    return node.prerequisites.every(
      (p) => getKidNodeStatus(kidId, p) === 'mastered',
    );
  };

  // Kid CRUD
  const addKidProfile = (
    name: string,
    avatar: KidAvatarId,
    color: string,
    currentStage: StageId,
  ) => {
    const id = `kid-${Date.now()}`;
    persisted.kids.push({
      id,
      name: name.trim() || `Enfant ${persisted.kids.length + 1}`,
      avatar,
      color,
      currentStage,
      nodeStatus: {},
    });
    persisted.activeKidId = id;
  };

  const updateKidProfile = (
    kidId: string,
    patch: Partial<Pick<KidProfile, 'name' | 'avatar' | 'color' | 'currentStage'>>,
  ) => {
    const kid = persisted.kids.find((k) => k.id === kidId);
    if (!kid) return;
    Object.assign(kid, patch);
  };

  const removeKidProfile = (kidId: string) => {
    if (persisted.kids.length <= 1) return;
    const idx = persisted.kids.findIndex((k) => k.id === kidId);
    if (idx >= 0) {
      persisted.kids.splice(idx, 1);
      if (persisted.activeKidId === kidId) {
        persisted.activeKidId = persisted.kids[0]?.id ?? 'family';
      }
    }
  };

  // Custom per-node family notes & links
  const getCustomEntry = (nodeId: string): CustomNodeUserEntry => {
    return (
      persisted.customNodeEntries[nodeId] ?? {
        notes: '',
        customLinks: [],
      }
    );
  };

  const setNodeNotes = (nodeId: string, notes: string) => {
    if (!persisted.customNodeEntries[nodeId]) {
      persisted.customNodeEntries[nodeId] = { notes: '', customLinks: [] };
    }
    persisted.customNodeEntries[nodeId].notes = notes;
  };

  const addCustomResourceLink = (nodeId: string, link: Omit<ResourceLink, 'id'>) => {
    if (!persisted.customNodeEntries[nodeId]) {
      persisted.customNodeEntries[nodeId] = { notes: '', customLinks: [] };
    }
    persisted.customNodeEntries[nodeId].customLinks.push({
      ...link,
      id: `custom-${Date.now()}`,
    });
  };

  const removeCustomResourceLink = (nodeId: string, linkId: string) => {
    const entry = persisted.customNodeEntries[nodeId];
    if (!entry) return;
    entry.customLinks = entry.customLinks.filter((l) => l.id !== linkId);
  };

  // Custom University Modules
  const importCustomUniversityModule = (mod: UniversityModule) => {
    const cleanMod: UniversityModule = { ...mod, isCustom: true };
    const existingIdx = persisted.customModules.findIndex((m) => m.id === cleanMod.id);
    if (existingIdx >= 0) {
      persisted.customModules[existingIdx] = cleanMod;
    } else {
      persisted.customModules.push(cleanMod);
    }
    if (!persisted.enabledModules.includes(cleanMod.id)) {
      persisted.enabledModules.push(cleanMod.id);
    }
  };

  const removeCustomUniversityModule = (moduleId: string) => {
    persisted.customModules = persisted.customModules.filter((m) => m.id !== moduleId);
    persisted.enabledModules = persisted.enabledModules.filter((id) => id !== moduleId);
  };

  // Backup Export / Import
  const exportBackupJson = (): string => {
    return JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        version: 1,
        data: persisted,
      },
      null,
      2,
    );
  };

  const importBackupJson = (rawJson: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(rawJson);
      const data = (parsed.data ?? parsed) as Partial<PersistedFamilyState>;
      if (!Array.isArray(data.kids) || data.kids.length === 0) {
        return {
          ok: false,
          error:
            persisted.language === 'fr'
              ? 'Fichier JSON invalide : aucun profil enfant trouvé.'
              : 'Invalid JSON backup: no kid profiles found.',
        };
      }
      persisted.language = data.language === 'en' ? 'en' : 'fr';
      persisted.theme = data.theme === 'atlas' ? 'atlas' : 'cosmic';
      persisted.vanierProfile = data.vanierProfile ?? 'both';
      persisted.enabledModules = Array.isArray(data.enabledModules)
        ? data.enabledModules
        : ['mcgill_phys_cs', 'concordia_maca'];
      persisted.kids = data.kids;
      persisted.activeKidId = data.activeKidId ?? data.kids[0].id;
      persisted.customNodeEntries = data.customNodeEntries ?? {};
      persisted.customModules = Array.isArray(data.customModules)
        ? data.customModules
        : [];
      return { ok: true };
    } catch (e) {
      return {
        ok: false,
        error: e instanceof Error ? e.message : 'Invalid JSON',
      };
    }
  };

  return {
    persisted,
    session,
    allModules,
    activeCurriculumNodes,
    compiledGraph,
    selectedNode,
    goalBeaconNode,
    highlightedTrace,
    matchingNodeIds,
    activeKid,
    t,
    resolveLinkUrl,
    toggleLanguage,
    setLanguage,
    toggleTheme,
    toggleModule,
    selectNode,
    locateNodeInTree,
    toggleGoalBeacon,
    getKidNodeStatus,
    setKidNodeStatus,
    isNodeReadyForKid,
    addKidProfile,
    updateKidProfile,
    removeKidProfile,
    getCustomEntry,
    setNodeNotes,
    addCustomResourceLink,
    removeCustomResourceLink,
    importCustomUniversityModule,
    removeCustomUniversityModule,
    exportBackupJson,
    importBackupJson,
  };
}
