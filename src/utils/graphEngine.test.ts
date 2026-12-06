import { describe, expect, it } from 'vitest';
import { assembleCurriculumNodes } from '../data/modules';
import {
  NODE_HEIGHT,
  NODE_WIDTH,
  compileConstellationGraph,
  tracePathToGoal,
  validateCurriculumDAG,
} from './graphEngine';

describe('Quebec Curriculum Constellation DAG & Bilingual Integrity', () => {
  const allNodes = assembleCurriculumNodes(['mcgill_phys_cs', 'concordia_maca']);

  it('has a valid acyclic DAG with zero duplicate or missing prerequisite IDs', () => {
    expect(allNodes.length).toBeGreaterThanOrEqual(85);
    const result = validateCurriculumDAG(allNodes);
    expect(result.duplicateIds).toEqual([]);
    expect(result.missingPrerequisites).toEqual([]);
    expect(result.cycleDetected).toBe(false);
    expect(result.valid).toBe(true);
  });

  it('provides complete FR and EN translations and valid https:// links on every node', () => {
    for (const node of allNodes) {
      expect(node.title.fr.trim().length, `${node.id} title.fr`).toBeGreaterThan(0);
      expect(node.title.en.trim().length, `${node.id} title.en`).toBeGreaterThan(0);
      expect(node.description.fr.trim().length, `${node.id} desc.fr`).toBeGreaterThan(0);
      expect(node.description.en.trim().length, `${node.id} desc.en`).toBeGreaterThan(0);
      expect(node.kidSpark.fr.trim().length, `${node.id} spark.fr`).toBeGreaterThan(0);
      expect(node.kidSpark.en.trim().length, `${node.id} spark.en`).toBeGreaterThan(0);

      expect(node.officialLinks.length, `${node.id} officialLinks`).toBeGreaterThan(0);
      expect(node.enrichmentLinks.length, `${node.id} enrichmentLinks`).toBeGreaterThan(0);

      for (const link of [...node.officialLinks, ...node.enrichmentLinks]) {
        expect(link.url).toMatch(/^https:\/\//);
      }
    }
  });

  it('includes the exact official Preschool and Grade 1 / ELA curriculum links', () => {
    const allUrls = new Set(
      allNodes.flatMap((n) =>
        n.officialLinks.flatMap((l) => [l.url, l.urlFr ?? '', l.urlEn ?? '']),
      ),
    );
    expect(
      allUrls.has(
        'https://www.quebec.ca/en/education/preschool-elementary-and-secondary-schools/programs-training-evaluation/quebec-education-program/preschool',
      ),
    ).toBe(true);
    expect(
      allUrls.has(
        'https://cdn-contenu.quebec.ca/cdn-contenu/education/pfeq/prescolaire/Programme-cycle-prescolaire-AN.pdf',
      ),
    ).toBe(true);
    expect(
      allUrls.has(
        'https://www.quebec.ca/en/education/preschool-elementary-and-secondary-schools/programs-training-evaluation/quebec-education-program/elementary',
      ),
    ).toBe(true);
    expect(
      allUrls.has(
        'https://www.quebec.ca/en/education/prescolaire-primaire-et-secondaire/programme-formation-ecole-quebecoise/primaire/english-language-arts',
      ),
    ).toBe(true);
  });

  it('traces unbroken prerequisite paths from Preschool all the way to McGill and Concordia capstones', () => {
    const mcgillTrace = tracePathToGoal('mcg-phys-489', allNodes);
    expect(mcgillTrace.nodeIds.has('mcg-phys-489')).toBe(true);
    expect(mcgillTrace.nodeIds.has('van-calc-1')).toBe(true);
    expect(mcgillTrace.nodeIds.has('s2-math-sn5')).toBe(true);
    expect(mcgillTrace.nodeIds.has('pre-curiosity-numbers')).toBe(true);

    const concordiaTrace = tracePathToGoal('con-comp-465-331', allNodes);
    expect(concordiaTrace.nodeIds.has('con-comp-465-331')).toBe(true);
    expect(concordiaTrace.nodeIds.has('van-linear-algebra')).toBe(true);
    expect(concordiaTrace.nodeIds.has('s2-math-sn5')).toBe(true);
    expect(concordiaTrace.nodeIds.has('pre-curiosity-numbers')).toBe(true);
  });

  it('lays out all constellation nodes with zero overlapping bounding boxes', () => {
    const graph = compileConstellationGraph(allNodes);
    expect(graph.nodes.length).toBe(allNodes.length);

    for (let i = 0; i < graph.nodes.length; i++) {
      for (let j = i + 1; j < graph.nodes.length; j++) {
        const a = graph.nodes[i];
        const b = graph.nodes[j];
        const overlapX = a.x < b.x + NODE_WIDTH && a.x + NODE_WIDTH > b.x;
        const overlapY = a.y < b.y + NODE_HEIGHT && a.y + NODE_HEIGHT > b.y;
        expect(
          overlapX && overlapY,
          `Overlap detected between ${a.node.id} and ${b.node.id}`,
        ).toBe(false);
      }
    }
  });
});
