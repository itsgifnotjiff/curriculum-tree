<script setup lang="ts">
import { computed, ref } from 'vue';
import {
  CheckCircle2,
  Compass,
  ExternalLink,
  Network,
  PlayCircle,
  Sparkles,
} from 'lucide-vue-next';
import { STAGES, SUBJECTS } from '../data/stages';
import { useCurriculumStore } from '../composables/useCurriculumStore';
import { ui } from '../i18n/uiStrings';
import type { CurriculumNode, StageId, SubjectId } from '../types/curriculum';
import SubjectIcon from './SubjectIcon.vue';

const store = useCurriculumStore();
const activeStageAnchor = ref<StageId>('preschool');

const subjectMetaMap = computed(() => {
  const map = new Map<SubjectId, (typeof SUBJECTS)[number]>();
  for (const s of SUBJECTS) map.set(s.id, s);
  return map;
});

const stagesWithNodes = computed(() => {
  const filterSet = store.matchingNodeIds.value;
  const trace = store.highlightedTrace.value;
  const useBeaconFilter = Boolean(store.session.goalBeaconNodeId);

  return STAGES.map((stage) => {
    const nodes = store.activeCurriculumNodes.value
      .filter((n) => {
        if (n.stage !== stage.id) return false;
        if (filterSet && !filterSet.has(n.id)) return false;
        if (useBeaconFilter && !trace.nodeIds.has(n.id)) return false;
        return true;
      })
      .sort((a, b) => {
        if (a.layout.columnOrder !== b.layout.columnOrder) {
          return a.layout.columnOrder - b.layout.columnOrder;
        }
        const subjOrderA = subjectMetaMap.value.get(a.subject)?.order ?? 0;
        const subjOrderB = subjectMetaMap.value.get(b.subject)?.order ?? 0;
        return subjOrderA - subjOrderB;
      });

    let mastered = 0;
    if (store.activeKid.value) {
      for (const n of nodes) {
        if (store.getKidNodeStatus(store.activeKid.value.id, n.id) === 'mastered') {
          mastered++;
        }
      }
    }

    return {
      stage,
      nodes,
      mastered,
    };
  }).filter((group) => group.nodes.length > 0);
});

function scrollToStage(stageId: StageId) {
  activeStageAnchor.value = stageId;
  const el = document.getElementById(`timeline-stage-${stageId}`);
  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function cycleCardStatus(e: MouseEvent, node: CurriculumNode) {
  e.stopPropagation();
  if (!store.activeKid.value) return;
  const curr = store.getKidNodeStatus(store.activeKid.value.id, node.id);
  const next =
    curr === 'unstarted'
      ? 'exploring'
      : curr === 'exploring'
        ? 'mastered'
        : 'unstarted';
  store.setKidNodeStatus(store.activeKid.value.id, node.id, next);
}
</script>

<template>
  <div class="starfield-bg flex h-full w-full overflow-hidden">
    <!-- Left Sticky Chronological Era Scrubber -->
    <aside
      class="hidden w-64 shrink-0 overflow-y-auto border-r p-4 lg:block"
      :style="{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
      }"
    >
      <p
        class="mb-3 text-[11px] font-bold uppercase tracking-wider"
        :style="{ color: 'var(--text-muted)' }"
      >
        {{
          store.persisted.language === 'fr'
            ? 'Parcours chronologique (4 → 22 ans)'
            : 'Chronological Journey (Ages 4 → 22)'
        }}
      </p>

      <div class="relative space-y-1.5">
        <button
          v-for="group in stagesWithNodes"
          :key="group.stage.id"
          type="button"
          class="flex w-full cursor-pointer items-center justify-between rounded-xl border px-3 py-2 text-left transition"
          :style="{
            borderColor:
              activeStageAnchor === group.stage.id
                ? '#f59e0b'
                : 'var(--border-subtle)',
            backgroundColor:
              activeStageAnchor === group.stage.id
                ? 'var(--bg-surface-hover)'
                : 'transparent',
          }"
          @click="scrollToStage(group.stage.id)"
        >
          <div class="min-w-0">
            <div class="text-[10px] font-bold text-amber-400">
              {{ group.stage.ageRange }} {{ store.persisted.language === 'fr' ? 'ans' : 'yrs' }}
            </div>
            <div class="truncate text-xs font-semibold">
              {{ store.t(group.stage.shortTitle) }}
            </div>
          </div>

          <span
            v-if="store.activeKid.value"
            class="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] font-semibold"
          >
            {{ group.mastered }}/{{ group.nodes.length }}
          </span>
          <span
            v-else
            class="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px]"
          >
            {{ group.nodes.length }}
          </span>
        </button>
      </div>
    </aside>

    <!-- Main Scrollable Timeline Stream -->
    <main class="flex-1 overflow-y-auto px-4 py-6 sm:px-8">
      <div class="mx-auto max-w-6xl space-y-10 pb-20">
        <section
          v-for="group in stagesWithNodes"
          :id="`timeline-stage-${group.stage.id}`"
          :key="group.stage.id"
          class="scroll-mt-6"
        >
          <!-- Stage Milestone Banner -->
          <div
            class="mb-4 rounded-2xl border p-5 backdrop-blur-md"
            :style="{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }"
          >
            <div class="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <span
                    class="rounded-full bg-amber-500/20 px-3 py-0.5 text-xs font-bold text-amber-400"
                  >
                    {{ group.stage.ageRange }}
                    {{ store.persisted.language === 'fr' ? 'ans' : 'years old' }}
                  </span>
                  <span
                    class="text-xs font-semibold"
                    :style="{ color: 'var(--text-muted)' }"
                  >
                    {{ store.t(group.stage.institutionLabel) }}
                  </span>
                </div>
                <h2 class="font-display mt-1.5 text-xl font-bold">
                  {{ store.t(group.stage.title) }}
                </h2>
                <p class="mt-1 max-w-3xl text-xs leading-relaxed" :style="{ color: 'var(--text-secondary)' }">
                  {{ store.t(group.stage.summary) }}
                </p>
              </div>

              <a
                :href="
                  store.persisted.language === 'fr'
                    ? group.stage.officialPortalFr
                    : group.stage.officialPortalEn
                "
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition hover:border-amber-400"
                :style="{ borderColor: 'var(--border-subtle)' }"
              >
                <span>{{
                  store.persisted.language === 'fr' ? 'Portail officiel' : 'Official Portal'
                }}</span>
                <ExternalLink :size="13" />
              </a>
            </div>

            <!-- Active Kid Stage Progress Bar -->
            <div v-if="store.activeKid.value" class="mt-4">
              <div class="mb-1 flex justify-between text-[11px] opacity-80">
                <span>{{ store.activeKid.value.name }}</span>
                <span>
                  {{ group.mastered }} / {{ group.nodes.length }}
                  {{ store.persisted.language === 'fr' ? 'jalons maîtrisés' : 'milestones mastered' }}
                </span>
              </div>
              <div class="h-1.5 w-full overflow-hidden rounded-full bg-slate-500/20">
                <div
                  class="h-full rounded-full transition-all duration-300"
                  :style="{
                    width: `${Math.round((group.mastered / group.nodes.length) * 100)}%`,
                    backgroundColor: store.activeKid.value.color,
                  }"
                />
              </div>
            </div>
          </div>

          <!-- Stage Nodes Grid -->
          <div class="grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3">
            <article
              v-for="node in group.nodes"
              :key="node.id"
              class="flex cursor-pointer flex-col justify-between rounded-2xl border p-4 transition hover:-translate-y-0.5 hover:border-amber-400/60"
              :style="{
                backgroundColor: 'var(--node-bg)',
                borderColor:
                  store.session.selectedNodeId === node.id
                    ? subjectMetaMap.get(node.subject)?.colorVar
                    : 'var(--border-subtle)',
              }"
              @click="store.selectNode(node.id)"
            >
              <div>
                <!-- Card Top Bar -->
                <div class="flex items-center justify-between gap-2">
                  <div class="flex min-w-0 items-center gap-1.5">
                    <span
                      class="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/5"
                      :style="{ color: subjectMetaMap.get(node.subject)?.colorVar }"
                    >
                      <SubjectIcon :subject="node.subject" :size="14" />
                    </span>
                    <span
                      class="truncate text-[11px] font-bold"
                      :style="{ color: subjectMetaMap.get(node.subject)?.colorVar }"
                    >
                      {{ store.t(subjectMetaMap.get(node.subject)?.shortTitle) }}
                    </span>
                    <span
                      v-if="node.code"
                      class="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold"
                    >
                      {{ node.code }}
                    </span>
                  </div>

                  <!-- Quick Status Button -->
                  <button
                    v-if="store.activeKid.value"
                    type="button"
                    class="cursor-pointer rounded-full p-1 transition hover:bg-white/10"
                    @click="cycleCardStatus($event, node)"
                  >
                    <CheckCircle2
                      v-if="
                        store.getKidNodeStatus(store.activeKid.value.id, node.id) ===
                        'mastered'
                      "
                      :size="17"
                      :style="{ color: store.activeKid.value.color }"
                    />
                    <Sparkles
                      v-else-if="
                        store.getKidNodeStatus(store.activeKid.value.id, node.id) ===
                        'exploring'
                      "
                      :size="16"
                      class="text-amber-400"
                    />
                    <span
                      v-else
                      class="block h-3.5 w-3.5 rounded-full border opacity-40"
                      :style="{ borderColor: 'var(--text-muted)' }"
                    />
                  </button>
                </div>

                <!-- Title & Description -->
                <h3 class="mt-2.5 text-sm font-bold leading-snug">
                  {{ store.t(node.title) }}
                </h3>
                <p
                  class="mt-1.5 line-clamp-2 text-xs leading-relaxed"
                  :style="{ color: 'var(--text-secondary)' }"
                >
                  {{ store.t(node.description) }}
                </p>

                <!-- Kid Spark Quote Preview -->
                <p
                  class="mt-2.5 line-clamp-2 rounded-xl border border-amber-500/20 bg-amber-500/5 px-2.5 py-1.5 text-[11px] italic"
                  :style="{ color: 'var(--text-secondary)' }"
                >
                  {{ store.t(node.kidSpark) }}
                </p>
              </div>

              <!-- Footer: Resource Pills + Locate in Tree -->
              <div class="mt-3.5 border-t pt-2.5" :style="{ borderColor: 'var(--border-subtle)' }">
                <div class="mb-2 flex flex-wrap gap-1.5">
                  <a
                    v-for="link in node.enrichmentLinks.slice(0, 2)"
                    :key="link.id"
                    :href="store.resolveLinkUrl(link)"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex max-w-full items-center gap-1 rounded-lg bg-indigo-500/15 px-2 py-0.5 text-[10px] font-semibold text-indigo-300 transition hover:bg-indigo-500/25"
                    @click.stop
                  >
                    <PlayCircle :size="11" class="shrink-0" />
                    <span class="truncate">{{ link.provider }}</span>
                  </a>
                </div>

                <div class="flex items-center justify-between gap-2 text-[11px]">
                  <button
                    type="button"
                    class="inline-flex cursor-pointer items-center gap-1 font-semibold text-amber-400 transition hover:underline"
                    @click.stop="store.locateNodeInTree(node.id)"
                  >
                    <Network :size="12" />
                    <span>{{ ui('locateInTree', store.persisted.language) }}</span>
                  </button>

                  <button
                    type="button"
                    class="inline-flex cursor-pointer items-center gap-1 opacity-70 transition hover:text-amber-300 hover:opacity-100"
                    @click.stop="store.toggleGoalBeacon(node.id)"
                  >
                    <Compass :size="12" />
                    <span>{{
                      store.persisted.language === 'fr' ? 'Tracer parcours' : 'Trace path'
                    }}</span>
                  </button>
                </div>
              </div>
            </article>
          </div>
        </section>
      </div>
    </main>
  </div>
</template>
