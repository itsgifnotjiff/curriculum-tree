import type { CurriculumNode, UniversityModule } from '../../types/curriculum';
import { PRESCHOOL_ELEMENTARY_NODES } from '../preschoolElementary';
import { SECONDARY_NODES } from '../secondary';
import { CEGEP_VANIER_NODES } from '../cegepVanier';
import { MCGILL_PHYSICS_CS_MODULE } from './mcgillPhysicsCS';
import { CONCORDIA_MACA_MODULE } from './concordiaMathCompApp';

export const BUILTIN_UNIVERSITY_MODULES: UniversityModule[] = [
  MCGILL_PHYSICS_CS_MODULE,
  CONCORDIA_MACA_MODULE,
];

export const CORE_CURRICULUM_NODES: CurriculumNode[] = [
  ...PRESCHOOL_ELEMENTARY_NODES,
  ...SECONDARY_NODES,
  ...CEGEP_VANIER_NODES,
];

export function assembleCurriculumNodes(
  enabledModuleIds: string[],
  customModules: UniversityModule[] = [],
): CurriculumNode[] {
  const allModules = [...BUILTIN_UNIVERSITY_MODULES, ...customModules];
  const activeModuleNodes = allModules
    .filter((mod) => enabledModuleIds.includes(mod.id))
    .flatMap((mod) => mod.nodes);

  return [...CORE_CURRICULUM_NODES, ...activeModuleNodes];
}
