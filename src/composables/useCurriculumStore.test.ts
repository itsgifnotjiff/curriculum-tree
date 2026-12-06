import { describe, expect, it } from 'vitest';
import { useCurriculumStore } from './useCurriculumStore';

describe('useCurriculumStore end-to-end reactive workflows', () => {
  it('defaults to French (fr) and Cosmic theme, and toggles cleanly to English (en)', () => {
    const store = useCurriculumStore();
    expect(store.persisted.language).toBe('fr');
    expect(store.persisted.theme).toBe('cosmic');

    const preschoolNode = store.activeCurriculumNodes.value.find(
      (n) => n.id === 'pre-curiosity-numbers',
    )!;
    expect(store.t(preschoolNode.title)).toContain('Éveil aux nombres');
    expect(store.resolveLinkUrl(preschoolNode.officialLinks[1])).toContain(
      'Programme-cycle-prescolaire.pdf',
    );

    store.setLanguage('en');
    expect(store.t(preschoolNode.title)).toContain('Early Numbers');
    expect(store.resolveLinkUrl(preschoolNode.officialLinks[1])).toContain(
      'Programme-cycle-prescolaire-AN.pdf',
    );

    // Restore French default
    store.setLanguage('fr');
  });

  it('dynamically filters Vanier 200.B1 Pure & Applied vs Health & Life options and Modular Universities', () => {
    const store = useCurriculumStore();

    // Both modules enabled by default
    expect(
      store.activeCurriculumNodes.value.some((n) => n.id === 'mcg-phys-357'),
    ).toBe(true);
    expect(
      store.activeCurriculumNodes.value.some((n) => n.id === 'con-comp-367'),
    ).toBe(true);

    // Toggle McGill off -> only Concordia university nodes remain
    store.toggleModule('mcgill_phys_cs');
    expect(
      store.activeCurriculumNodes.value.some((n) => n.id === 'mcg-phys-357'),
    ).toBe(false);
    expect(
      store.activeCurriculumNodes.value.some((n) => n.id === 'con-comp-367'),
    ).toBe(true);
    store.toggleModule('mcgill_phys_cs'); // re-enable

    // Vanier Pure & Applied vs Health & Life
    store.persisted.vanierProfile = 'pure_applied';
    expect(
      store.activeCurriculumNodes.value.some((n) => n.id === 'van-opt-astro-eng'),
    ).toBe(true);
    expect(
      store.activeCurriculumNodes.value.some((n) => n.id === 'van-opt-org-chem'),
    ).toBe(false);

    store.persisted.vanierProfile = 'health_life';
    expect(
      store.activeCurriculumNodes.value.some((n) => n.id === 'van-opt-org-chem'),
    ).toBe(true);
    expect(
      store.activeCurriculumNodes.value.some((n) => n.id === 'van-opt-astro-eng'),
    ).toBe(false);

    store.persisted.vanierProfile = 'both';
  });

  it('tracks multi-kid mastery, custom links/notes, Goal Beacon path tracing, and JSON backup round-trips', () => {
    const store = useCurriculumStore();
    store.addKidProfile('Léo', 'atom', '#34d399', 'elem_cycle_1');
    const leo = store.persisted.kids.find((k) => k.name === 'Léo')!;
    expect(leo).toBeDefined();

    store.setKidNodeStatus(leo.id, 'pre-curiosity-numbers', 'mastered');
    expect(store.getKidNodeStatus(leo.id, 'pre-curiosity-numbers')).toBe(
      'mastered',
    );

    const grade1Math = store.activeCurriculumNodes.value.find(
      (n) => n.id === 'e1-number-sense',
    )!;
    expect(store.isNodeReadyForKid(leo.id, grade1Math)).toBe(true);

    // Custom link & family note
    store.setNodeNotes('e3-electricity-cosmos', 'Zoomed Scale of the Universe 2 together!');
    store.addCustomResourceLink('e3-electricity-cosmos', {
      title: { fr: 'Vidéo cosmos préférée', en: 'Favorite cosmos video' },
      url: 'https://htwins.net/scale2/',
      provider: 'Famille',
      category: 'interactive',
      languageBadge: 'FR/EN',
    });
    expect(store.getCustomEntry('e3-electricity-cosmos').notes).toContain(
      'Scale of the Universe 2',
    );
    expect(store.getCustomEntry('e3-electricity-cosmos').customLinks.length).toBe(
      1,
    );

    // Goal Beacon path trace
    store.toggleGoalBeacon('mcg-phys-357');
    expect(store.highlightedTrace.value.nodeIds.has('mcg-phys-357')).toBe(true);
    expect(store.highlightedTrace.value.nodeIds.has('pre-curiosity-numbers')).toBe(
      true,
    );
    store.toggleGoalBeacon('mcg-phys-357');

    // Export & re-import JSON backup
    const exported = store.exportBackupJson();
    const res = store.importBackupJson(exported);
    expect(res.ok).toBe(true);
    expect(store.persisted.kids.some((k) => k.name === 'Léo')).toBe(true);
  });
});
