import type {
  CurriculumNode,
  StageDefinition,
  StageId,
  SubjectDefinition,
  SubjectId,
} from '../types/curriculum';
import { STAGES, SUBJECTS } from '../data/stages';

export const NODE_WIDTH = 238;
export const NODE_HEIGHT = 96;
export const SUB_COL_STRIDE_X = 286;
export const STAGE_INNER_PAD_X = 52;
export const STAGE_GAP_X = 32;
export const STAGE_HEADER_HEIGHT = 86;
export const LANE_INNER_PAD_Y = 30;
export const ROW_STRIDE_Y = 122;

export interface PositionedNode {
  node: CurriculumNode;
  x: number;
  y: number;
  centerX: number;
  centerY: number;
  stageOrder: number;
  subjectOrder: number;
}

export interface StageBandLayout {
  stage: StageDefinition;
  x: number;
  width: number;
  subColumnCount: number;
}

export interface SubjectLaneLayout {
  subject: SubjectDefinition;
  y: number;
  height: number;
}

export interface GraphEdge {
  id: string;
  sourceId: string;
  targetId: string;
  pathD: string;
  targetSubject: SubjectId;
  targetModuleId?: string;
}

export interface CompiledGraph {
  nodes: PositionedNode[];
  nodeMap: Map<string, PositionedNode>;
  edges: GraphEdge[];
  stageBands: StageBandLayout[];
  subjectLanes: SubjectLaneLayout[];
  totalWidth: number;
  totalHeight: number;
}

export function compileConstellationGraph(rawNodes: CurriculumNode[]): CompiledGraph {
  // 1. Determine sub-columns per stage
  const stageMaxSubCol = new Map<StageId, number>();
  for (const st of STAGES) {
    stageMaxSubCol.set(st.id, 0);
  }
  for (const n of rawNodes) {
    const prev = stageMaxSubCol.get(n.stage) ?? 0;
    if (n.layout.columnOrder > prev) {
      stageMaxSubCol.set(n.stage, n.layout.columnOrder);
    }
  }

  // Build horizontal stage bands
  const stageBands: StageBandLayout[] = [];
  const stageBandMap = new Map<StageId, StageBandLayout>();
  let cursorX = 48;

  for (const stage of STAGES) {
    const maxCol = stageMaxSubCol.get(stage.id) ?? 0;
    const subColumnCount = maxCol + 1;
    const width =
      STAGE_INNER_PAD_X * 2 +
      (subColumnCount - 1) * SUB_COL_STRIDE_X +
      NODE_WIDTH;
    const band: StageBandLayout = {
      stage,
      x: cursorX,
      width,
      subColumnCount,
    };
    stageBands.push(band);
    stageBandMap.set(stage.id, band);
    cursorX += width + STAGE_GAP_X;
  }

  // 2. Group nodes by (subject, stage, subColumn) to guarantee zero vertical overlap
  const cellGroups = new Map<string, CurriculumNode[]>();
  const subjectMaxStack = new Map<SubjectId, number>();
  for (const subj of SUBJECTS) {
    subjectMaxStack.set(subj.id, 1);
  }

  for (const node of rawNodes) {
    const key = `${node.subject}::${node.stage}::${node.layout.columnOrder}`;
    const bucket = cellGroups.get(key) ?? [];
    bucket.push(node);
    cellGroups.set(key, bucket);
  }

  // Sort each bucket deterministically (by moduleId then laneOffset then id)
  for (const [key, bucket] of cellGroups.entries()) {
    bucket.sort((a, b) => {
      const modCmp = (a.moduleId ?? '').localeCompare(b.moduleId ?? '');
      if (modCmp !== 0) return modCmp;
      const offA = a.layout.laneOffset ?? 0;
      const offB = b.layout.laneOffset ?? 0;
      if (offA !== offB) return offA - offB;
      return a.id.localeCompare(b.id);
    });
    const subjId = key.split('::')[0] as SubjectId;
    const prevMax = subjectMaxStack.get(subjId) ?? 1;
    if (bucket.length > prevMax) {
      subjectMaxStack.set(subjId, bucket.length);
    }
  }

  // Build vertical subject lanes
  const subjectLanes: SubjectLaneLayout[] = [];
  const subjectLaneMap = new Map<SubjectId, SubjectLaneLayout>();
  let cursorY = STAGE_HEADER_HEIGHT + 24;

  for (const subj of SUBJECTS) {
    const maxStack = subjectMaxStack.get(subj.id) ?? 1;
    const height =
      LANE_INNER_PAD_Y * 2 +
      (maxStack - 1) * ROW_STRIDE_Y +
      NODE_HEIGHT;
    const lane: SubjectLaneLayout = {
      subject: subj,
      y: cursorY,
      height,
    };
    subjectLanes.push(lane);
    subjectLaneMap.set(subj.id, lane);
    cursorY += height + 16;
  }

  // 3. Position every node cleanly
  const positionedNodes: PositionedNode[] = [];
  const nodeMap = new Map<string, PositionedNode>();

  for (const [key, bucket] of cellGroups.entries()) {
    const first = bucket[0];
    const band = stageBandMap.get(first.stage)!;
    const lane = subjectLaneMap.get(first.subject)!;

    const x =
      band.x + STAGE_INNER_PAD_X + first.layout.columnOrder * SUB_COL_STRIDE_X;
    const stackHeight = (bucket.length - 1) * ROW_STRIDE_Y + NODE_HEIGHT;
    const startY = lane.y + (lane.height - stackHeight) / 2;

    bucket.forEach((node, idx) => {
      // Gentle organic star-wave offset when single node in cell so constellations feel alive
      const waveOffset =
        bucket.length === 1
          ? Math.sin((band.stage.order + first.layout.columnOrder) * 1.35 + lane.subject.order) * 10
          : 0;
      const y = Math.round(startY + idx * ROW_STRIDE_Y + waveOffset);

      const pNode: PositionedNode = {
        node,
        x: Math.round(x),
        y,
        centerX: Math.round(x + NODE_WIDTH / 2),
        centerY: Math.round(y + NODE_HEIGHT / 2),
        stageOrder: band.stage.order,
        subjectOrder: lane.subject.order,
      };
      positionedNodes.push(pNode);
      nodeMap.set(node.id, pNode);
    });
  }

  // 4. Compile cubic Bezier edges
  const edges: GraphEdge[] = [];
  for (const target of positionedNodes) {
    for (const prereqId of target.node.prerequisites) {
      const source = nodeMap.get(prereqId);
      if (!source) continue;

      const x1 = source.x + NODE_WIDTH;
      const y1 = source.centerY;
      const x2 = target.x;
      const y2 = target.centerY;
      const dx = Math.max(76, Math.abs(x2 - x1) * 0.44);
      const pathD = `M ${x1} ${y1} C ${Math.round(x1 + dx)} ${y1}, ${Math.round(x2 - dx)} ${y2}, ${x2} ${y2}`;

      edges.push({
        id: `${source.node.id}->${target.node.id}`,
        sourceId: source.node.id,
        targetId: target.node.id,
        pathD,
        targetSubject: target.node.subject,
        targetModuleId: target.node.moduleId,
      });
    }
  }

  return {
    nodes: positionedNodes,
    nodeMap,
    edges,
    stageBands,
    subjectLanes,
    totalWidth: cursorX + 48,
    totalHeight: cursorY + 56,
  };
}

export function getAncestors(
  startNodeId: string,
  allNodes: CurriculumNode[],
): Set<string> {
  const byId = new Map(allNodes.map((n) => [n.id, n]));
  const visited = new Set<string>();
  const stack = [...(byId.get(startNodeId)?.prerequisites ?? [])];

  while (stack.length > 0) {
    const curr = stack.pop()!;
    if (visited.has(curr)) continue;
    const node = byId.get(curr);
    if (!node) continue;
    visited.add(curr);
    for (const p of node.prerequisites) {
      if (!visited.has(p)) stack.push(p);
    }
  }
  return visited;
}

export function getDescendants(
  startNodeId: string,
  allNodes: CurriculumNode[],
): Set<string> {
  const childrenMap = new Map<string, string[]>();
  for (const n of allNodes) {
    for (const p of n.prerequisites) {
      const list = childrenMap.get(p) ?? [];
      list.push(n.id);
      childrenMap.set(p, list);
    }
  }

  const visited = new Set<string>();
  const stack = [...(childrenMap.get(startNodeId) ?? [])];
  while (stack.length > 0) {
    const curr = stack.pop()!;
    if (visited.has(curr)) continue;
    visited.add(curr);
    for (const child of childrenMap.get(curr) ?? []) {
      if (!visited.has(child)) stack.push(child);
    }
  }
  return visited;
}

export function tracePathToGoal(
  goalNodeId: string,
  allNodes: CurriculumNode[],
): { nodeIds: Set<string>; edgeIds: Set<string> } {
  const ancestors = getAncestors(goalNodeId, allNodes);
  const nodeIds = new Set<string>([goalNodeId, ...ancestors]);
  const edgeIds = new Set<string>();

  for (const n of allNodes) {
    if (!nodeIds.has(n.id)) continue;
    for (const p of n.prerequisites) {
      if (nodeIds.has(p)) {
        edgeIds.add(`${p}->${n.id}`);
      }
    }
  }
  return { nodeIds, edgeIds };
}

export interface DAGValidationResult {
  valid: boolean;
  duplicateIds: string[];
  missingPrerequisites: Array<{ nodeId: string; missingPrereqId: string }>;
  cycleDetected: boolean;
}

export function validateCurriculumDAG(nodes: CurriculumNode[]): DAGValidationResult {
  const seen = new Set<string>();
  const duplicateIds: string[] = [];
  for (const n of nodes) {
    if (seen.has(n.id)) duplicateIds.push(n.id);
    seen.add(n.id);
  }

  const byId = new Map(nodes.map((n) => [n.id, n]));
  const missingPrerequisites: Array<{ nodeId: string; missingPrereqId: string }> = [];
  for (const n of nodes) {
    for (const p of n.prerequisites) {
      if (!byId.has(p)) {
        missingPrerequisites.push({ nodeId: n.id, missingPrereqId: p });
      }
    }
  }

  // Cycle detection via 3-color DFS (0 = unvisited, 1 = visiting, 2 = done)
  const color = new Map<string, number>();
  let cycleDetected = false;

  const dfs = (id: string) => {
    color.set(id, 1);
    const node = byId.get(id);
    if (node) {
      for (const p of node.prerequisites) {
        if (!byId.has(p)) continue;
        const state = color.get(p) ?? 0;
        if (state === 1) {
          cycleDetected = true;
          return;
        }
        if (state === 0) dfs(p);
      }
    }
    color.set(id, 2);
  };

  for (const n of nodes) {
    if ((color.get(n.id) ?? 0) === 0) {
      dfs(n.id);
    }
  }

  return {
    valid: duplicateIds.length === 0 && missingPrerequisites.length === 0 && !cycleDetected,
    duplicateIds,
    missingPrerequisites,
    cycleDetected,
  };
}
