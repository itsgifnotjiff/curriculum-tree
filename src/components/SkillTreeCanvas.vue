<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import {
  CheckCircle2,
  Compass,
  ExternalLink,
  Maximize2,
  Sparkles,
  ZoomIn,
  ZoomOut,
} from 'lucide-vue-next';
import { SUBJECTS } from '../data/stages';
import { useCurriculumStore } from '../composables/useCurriculumStore';
import { ui } from '../i18n/uiStrings';
import {
  NODE_HEIGHT,
  NODE_WIDTH,
  type PositionedNode,
} from '../utils/graphEngine';
import type { SubjectId } from '../types/curriculum';
import SubjectIcon from './SubjectIcon.vue';

const store = useCurriculumStore();

const viewportRef = ref<HTMLDivElement | null>(null);
const viewportWidth = ref(1280);
const viewportHeight = ref(720);

const panX = ref(24);
const panY = ref(16);
const scale = ref(0.76);

const isDragging = ref(false);
let dragStartX = 0;
let dragStartY = 0;
let panOriginX = 0;
let panOriginY = 0;
let movedDuringDrag = false;

const MIN_SCALE = 0.24;
const MAX_SCALE = 1.6;

const subjectMetaMap = computed(() => {
  const map = new Map<SubjectId, (typeof SUBJECTS)[number]>();
  for (const s of SUBJECTS) map.set(s.id, s);
  return map;
});

const moduleColorMap = computed(() => {
  const map = new Map<string, { color: string; short: string }>();
  for (const m of store.allModules.value) {
    map.set(m.id, {
      color: m.accentColor,
      short: m.id.startsWith('mcgill')
        ? 'McGill'
        : m.id.startsWith('concordia')
          ? 'Concordia'
          : store.t(m.institution),
    });
  }
  return map;
});

function updateViewportDimensions() {
  if (!viewportRef.value) return;
  viewportWidth.value = viewportRef.value.clientWidth;
  viewportHeight.value = viewportRef.value.clientHeight;
}

let resizeObserver: ResizeObserver | null = null;

onMounted(() => {
  updateViewportDimensions();
  if (viewportRef.value && typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(updateViewportDimensions);
    resizeObserver.observe(viewportRef.value);
  }
});

onBeforeUnmount(() => {
  resizeObserver?.disconnect();
});

function clampScale(next: number): number {
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, next));
}

function zoomAtPoint(nextScaleRaw: number, clientX: number, clientY: number) {
  if (!viewportRef.value) return;
  const rect = viewportRef.value.getBoundingClientRect();
  const localX = clientX - rect.left;
  const localY = clientY - rect.top;

  const nextScale = clampScale(nextScaleRaw);
  const worldX = (localX - panX.value) / scale.value;
  const worldY = (localY - panY.value) / scale.value;

  scale.value = nextScale;
  panX.value = localX - worldX * nextScale;
  panY.value = localY - worldY * nextScale;
}

function onWheel(e: WheelEvent) {
  e.preventDefault();
  const factor = e.deltaY < 0 ? 1.11 : 0.9;
  zoomAtPoint(scale.value * factor, e.clientX, e.clientY);
}

function onPointerDown(e: PointerEvent) {
  // Ignore right-clicks or clicks on interactive buttons inside controls
  if (e.button !== 0) return;
  const target = e.target as HTMLElement | null;
  if (target?.closest('[data-no-pan]')) return;

  isDragging.value = true;
  movedDuringDrag = false;
  dragStartX = e.clientX;
  dragStartY = e.clientY;
  panOriginX = panX.value;
  panOriginY = panY.value;
  (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
}

function onPointerMove(e: PointerEvent) {
  if (!isDragging.value) return;
  const dx = e.clientX - dragStartX;
  const dy = e.clientY - dragStartY;
  if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
    movedDuringDrag = true;
  }
  panX.value = panOriginX + dx;
  panY.value = panOriginY + dy;
}

function onPointerUp(e: PointerEvent) {
  if (!isDragging.value) return;
  isDragging.value = false;
  try {
    (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
  } catch {
    // ignore
  }
}

function fitAllGraph() {
  updateViewportDimensions();
  const g = store.compiledGraph.value;
  const pad = 40;
  const scaleX = (viewportWidth.value - pad * 2) / g.totalWidth;
  const scaleY = (viewportHeight.value - pad * 2) / g.totalHeight;
  const fit = clampScale(Math.min(scaleX, scaleY));
  scale.value = fit;
  panX.value = Math.round((viewportWidth.value - g.totalWidth * fit) / 2);
  panY.value = Math.round((viewportHeight.value - g.totalHeight * fit) / 2);
}

function jumpToStageBand(stageX: number, stageWidth: number) {
  updateViewportDimensions();
  const targetScale = clampScale(Math.max(scale.value, 0.72));
  scale.value = targetScale;
  const centerStageX = stageX + stageWidth / 2;
  panX.value = Math.round(viewportWidth.value / 2 - centerStageX * targetScale);
  panY.value = Math.min(36, Math.max(-220, panY.value));
}

function centerOnNode(nodeId: string) {
  const pNode = store.compiledGraph.value.nodeMap.get(nodeId);
  if (!pNode) return;
  updateViewportDimensions();
  const targetScale = 0.9;
  scale.value = targetScale;
  // Offset slightly left when inspector drawer is open on the right
  const usableWidth = viewportWidth.value > 960 ? viewportWidth.value - 420 : viewportWidth.value;
  panX.value = Math.round(usableWidth / 2 - pNode.centerX * targetScale);
  panY.value = Math.round(viewportHeight.value / 2 - pNode.centerY * targetScale);
}

watch(
  () => store.session.focusNodeRequest,
  (req) => {
    if (req) centerOnNode(req.nodeId);
  },
);

function handleNodeClick(pNode: PositionedNode) {
  if (movedDuringDrag) return;
  store.selectNode(pNode.node.id);
}

function cycleActiveKidMastery(e: MouseEvent, nodeId: string) {
  e.stopPropagation();
  const kid = store.activeKid.value;
  if (!kid) return;
  const curr = store.getKidNodeStatus(kid.id, nodeId);
  const next =
    curr === 'unstarted'
      ? 'exploring'
      : curr === 'exploring'
        ? 'mastered'
        : 'unstarted';
  store.setKidNodeStatus(kid.id, nodeId, next);
}

function isNodeDimmed(nodeId: string): boolean {
  const filterSet = store.matchingNodeIds.value;
  if (filterSet && !filterSet.has(nodeId)) return true;

  const trace = store.highlightedTrace.value;
  if (trace.nodeIds.size > 0 && !trace.nodeIds.has(nodeId)) return true;

  return false;
}

function getEdgeColor(targetSubject: SubjectId, edgeId: string): string {
  if (store.session.goalBeaconNodeId && store.highlightedTrace.value.edgeIds.has(edgeId)) {
    return '#fbbf24';
  }
  return subjectMetaMap.value.get(targetSubject)?.colorVar ?? '#94a3b8';
}

// Minimap click navigation
function onMinimapClick(e: MouseEvent) {
  const el = e.currentTarget as HTMLElement;
  const rect = el.getBoundingClientRect();
  const ratioX = (e.clientX - rect.left) / rect.width;
  const ratioY = (e.clientY - rect.top) / rect.height;
  const worldX = ratioX * store.compiledGraph.value.totalWidth;
  const worldY = ratioY * store.compiledGraph.value.totalHeight;
  panX.value = Math.round(viewportWidth.value / 2 - worldX * scale.value);
  panY.value = Math.round(viewportHeight.value / 2 - worldY * scale.value);
}

const minimapViewportBox = computed(() => {
  const g = store.compiledGraph.value;
  const left = Math.max(0, (-panX.value / scale.value / g.totalWidth) * 100);
  const top = Math.max(0, (-panY.value / scale.value / g.totalHeight) * 100);
  const width = Math.min(100 - left, (viewportWidth.value / scale.value / g.totalWidth) * 100);
  const height = Math.min(100 - top, (viewportHeight.value / scale.value / g.totalHeight) * 100);
  return {
    left: `${left}%`,
    top: `${top}%`,
    width: `${Math.max(6, width)}%`,
    height: `${Math.max(10, height)}%`,
  };
});
</script>

<template>
  <div
    ref="viewportRef"
    class="starfield-bg relative h-full w-full select-none overflow-hidden"
    :class="isDragging ? 'cursor-grabbing' : 'cursor-grab'"
    @wheel="onWheel"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerUp"
  >
    <!-- Transformed World Layer -->
    <div
      class="origin-top-left will-change-transform"
      :style="{
        width: `${store.compiledGraph.value.totalWidth}px`,
        height: `${store.compiledGraph.value.totalHeight}px`,
        transform: `translate3d(${panX}px, ${panY}px, 0) scale(${scale})`,
      }"
    >
      <!-- Stage Vertical Columns & Headers -->
      <div
        v-for="(band, idx) in store.compiledGraph.value.stageBands"
        :key="band.stage.id"
        class="absolute top-3 bottom-4 rounded-3xl border transition-colors"
        :style="{
          left: `${band.x}px`,
          width: `${band.width}px`,
          backgroundColor:
            idx % 2 === 0 ? 'var(--bg-stage-band-even)' : 'var(--bg-stage-band-odd)',
          borderColor: 'var(--border-subtle)',
        }"
      >
        <div
          class="flex items-start justify-between gap-2 border-b px-4 py-3"
          :style="{ borderColor: 'var(--border-subtle)' }"
        >
          <div>
            <div class="flex items-center gap-2">
              <span
                class="rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-bold text-amber-400"
              >
                {{ band.stage.ageRange }} {{ store.persisted.language === 'fr' ? 'ans' : 'yrs' }}
              </span>
              <span class="text-[11px] font-medium" :style="{ color: 'var(--text-muted)' }">
                {{ store.t(band.stage.institutionLabel) }}
              </span>
            </div>
            <h2 class="font-display mt-1 text-sm font-bold leading-snug">
              {{ store.t(band.stage.shortTitle) }}
            </h2>
          </div>

          <a
            data-no-pan
            :href="
              store.persisted.language === 'fr'
                ? band.stage.officialPortalFr
                : band.stage.officialPortalEn
            "
            target="_blank"
            rel="noopener noreferrer"
            class="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border opacity-65 transition hover:border-amber-400 hover:opacity-100"
            :style="{ borderColor: 'var(--border-subtle)' }"
            :title="
              store.persisted.language === 'fr'
                ? 'Portail officiel de ce cycle'
                : 'Official stage portal'
            "
          >
            <ExternalLink :size="13" />
          </a>
        </div>
      </div>

      <!-- Horizontal Constellation Lane Labels (Left Anchors) -->
      <div
        v-for="lane in store.compiledGraph.value.subjectLanes"
        :key="lane.subject.id"
        class="pointer-events-none absolute left-4 flex items-center gap-2 rounded-r-xl px-2.5 py-1 opacity-75"
        :style="{
          top: `${lane.y + 8}px`,
          color: lane.subject.colorVar,
        }"
      >
        <SubjectIcon :subject="lane.subject.id" :size="16" />
        <span class="font-display text-xs font-bold uppercase tracking-wider">
          {{ store.t(lane.subject.shortTitle) }}
        </span>
      </div>

      <!-- SVG Prerequisite Constellation Threads -->
      <svg
        class="pointer-events-none absolute inset-0 overflow-visible"
        :width="store.compiledGraph.value.totalWidth"
        :height="store.compiledGraph.value.totalHeight"
      >
        <defs>
          <filter id="constellation-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g v-for="edge in store.compiledGraph.value.edges" :key="edge.id">
          <!-- Soft Halo Underlay on Traced Edges -->
          <path
            v-if="store.highlightedTrace.value.edgeIds.has(edge.id)"
            :d="edge.pathD"
            fill="none"
            :stroke="getEdgeColor(edge.targetSubject, edge.id)"
            stroke-width="6"
            stroke-opacity="0.24"
            filter="url(#constellation-glow)"
          />
          <!-- Main Edge Curve -->
          <path
            :d="edge.pathD"
            fill="none"
            :stroke="getEdgeColor(edge.targetSubject, edge.id)"
            :stroke-width="store.highlightedTrace.value.edgeIds.has(edge.id) ? 2.8 : 1.65"
            :stroke-opacity="
              store.highlightedTrace.value.edgeIds.has(edge.id)
                ? 0.98
                : store.highlightedTrace.value.nodeIds.size > 0
                  ? 0.11
                  : 0.36
            "
            :class="{
              'edge-animated': store.highlightedTrace.value.edgeIds.has(edge.id),
            }"
          />
        </g>
      </svg>

      <!-- Constellation Skill Nodes -->
      <div
        v-for="pNode in store.compiledGraph.value.nodes"
        :key="pNode.node.id"
        data-no-pan
        role="button"
        tabindex="0"
        class="group absolute flex cursor-pointer flex-col justify-between rounded-2xl border p-3 transition-all duration-150 hover:-translate-y-0.5"
        :class="{
          'beacon-ring': store.session.goalBeaconNodeId === pNode.node.id,
          'opacity-25 saturate-50': isNodeDimmed(pNode.node.id),
        }"
        :style="{
          left: `${pNode.x}px`,
          top: `${pNode.y}px`,
          width: `${NODE_WIDTH}px`,
          height: `${NODE_HEIGHT}px`,
          backgroundColor:
            store.session.selectedNodeId === pNode.node.id
              ? 'var(--node-bg-hover)'
              : 'var(--node-bg)',
          borderColor:
            store.session.goalBeaconNodeId === pNode.node.id ||
            (store.session.goalBeaconNodeId &&
              store.highlightedTrace.value.nodeIds.has(pNode.node.id))
              ? '#fbbf24'
              : store.session.selectedNodeId === pNode.node.id ||
                  store.highlightedTrace.value.nodeIds.has(pNode.node.id)
                ? subjectMetaMap.get(pNode.node.subject)?.colorVar
                : 'var(--border-subtle)',
          boxShadow:
            store.session.selectedNodeId === pNode.node.id
              ? 'var(--shadow-glow)'
              : 'none',
        }"
        @mouseenter="store.session.hoveredNodeId = pNode.node.id"
        @mouseleave="store.session.hoveredNodeId = null"
        @click="handleNodeClick(pNode)"
        @keydown.enter="handleNodeClick(pNode)"
      >
        <!-- Left Subject Accent Bar -->
        <span
          class="absolute left-0 top-3 bottom-3 w-1 rounded-r-full"
          :style="{
            backgroundColor: subjectMetaMap.get(pNode.node.subject)?.colorVar,
          }"
        />

        <!-- Top Metadata Row -->
        <div class="flex items-center justify-between gap-1.5 pl-1.5">
          <div class="flex min-w-0 items-center gap-1.5">
            <span
              class="shrink-0"
              :style="{ color: subjectMetaMap.get(pNode.node.subject)?.colorVar }"
            >
              <SubjectIcon :subject="pNode.node.subject" :size="14" />
            </span>

            <span
              v-if="pNode.node.code"
              class="truncate rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold"
            >
              {{ pNode.node.code }}
            </span>
            <span
              v-else
              class="truncate text-[10px] font-medium"
              :style="{ color: 'var(--text-muted)' }"
            >
              {{ store.t(pNode.node.gradeLabel) }}
            </span>

            <!-- Module or Vanier Profile Badge -->
            <span
              v-if="pNode.node.moduleId && moduleColorMap.get(pNode.node.moduleId)"
              class="shrink-0 rounded px-1.5 py-0.5 text-[9px] font-bold text-white"
              :style="{
                backgroundColor: moduleColorMap.get(pNode.node.moduleId)?.color,
              }"
            >
              {{ moduleColorMap.get(pNode.node.moduleId)?.short }}
            </span>
            <span
              v-else-if="
                pNode.node.pathways.length === 1 &&
                pNode.node.pathways[0] === 'vanier_pure_applied'
              "
              class="shrink-0 rounded bg-cyan-500/20 px-1.5 py-0.5 text-[9px] font-bold text-cyan-400"
            >
              {{ store.persisted.language === 'fr' ? 'Pures' : 'Pure' }}
            </span>
            <span
              v-else-if="
                pNode.node.pathways.length === 1 &&
                pNode.node.pathways[0] === 'vanier_health_life'
              "
              class="shrink-0 rounded bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-bold text-emerald-400"
            >
              {{ store.persisted.language === 'fr' ? 'Santé' : 'Health' }}
            </span>
          </div>

          <!-- Active Kid Status Button OR Multi-Kid Rings -->
          <button
            v-if="store.activeKid.value"
            type="button"
            class="flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full transition hover:scale-110"
            :title="
              store.persisted.language === 'fr'
                ? 'Cliquer pour changer le statut de maîtrise'
                : 'Click to cycle mastery status'
            "
            @click="cycleActiveKidMastery($event, pNode.node.id)"
          >
            <CheckCircle2
              v-if="
                store.getKidNodeStatus(store.activeKid.value.id, pNode.node.id) ===
                'mastered'
              "
              :size="16"
              :style="{ color: store.activeKid.value.color }"
            />
            <Sparkles
              v-else-if="
                store.getKidNodeStatus(store.activeKid.value.id, pNode.node.id) ===
                'exploring'
              "
              :size="15"
              class="text-amber-400"
            />
            <span
              v-else-if="store.isNodeReadyForKid(store.activeKid.value.id, pNode.node)"
              class="h-2.5 w-2.5 rounded-full border-2 border-amber-400/80"
            />
            <span
              v-else
              class="h-2.5 w-2.5 rounded-full border opacity-35"
              :style="{ borderColor: 'var(--text-muted)' }"
            />
          </button>

          <!-- Family Multi-Kid Overview Dots -->
          <div v-else class="flex items-center gap-1">
            <span
              v-for="kid in store.persisted.kids"
              :key="kid.id"
              class="h-2.5 w-2.5 rounded-full border transition"
              :style="{
                borderColor: kid.color,
                backgroundColor:
                  store.getKidNodeStatus(kid.id, pNode.node.id) === 'mastered'
                    ? kid.color
                    : store.getKidNodeStatus(kid.id, pNode.node.id) === 'exploring'
                      ? `${kid.color}55`
                      : 'transparent',
              }"
              :title="`${kid.name}: ${store.getKidNodeStatus(kid.id, pNode.node.id)}`"
            />
          </div>
        </div>

        <!-- Node Title -->
        <div class="pl-1.5">
          <h3 class="line-clamp-2 text-[12px] font-semibold leading-snug">
            {{ store.t(pNode.node.title) }}
          </h3>
        </div>

        <!-- Bottom Resource Count Micro-Row -->
        <div
          class="flex items-center justify-between pl-1.5 text-[10px]"
          :style="{ color: 'var(--text-muted)' }"
        >
          <span class="truncate">
            {{ pNode.node.enrichmentLinks[0]?.provider ?? pNode.node.ageRange + ' ans' }}
          </span>
          <span class="shrink-0 opacity-75">
            {{ pNode.node.officialLinks.length + pNode.node.enrichmentLinks.length }}
            {{ store.persisted.language === 'fr' ? 'liens' : 'links' }}
          </span>
        </div>
      </div>
    </div>

    <!-- Bottom-Left Quick Stage Jump Bar & Zoom Controls -->
    <div
      data-no-pan
      class="absolute bottom-4 left-4 z-20 flex max-w-[calc(100vw-240px)] flex-wrap items-center gap-1.5 rounded-2xl border p-1.5 shadow-lg backdrop-blur-md"
      :style="{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
      }"
    >
      <button
        v-for="band in store.compiledGraph.value.stageBands"
        :key="band.stage.id"
        type="button"
        class="cursor-pointer rounded-xl px-2.5 py-1 text-[11px] font-semibold transition hover:bg-amber-500/20 hover:text-amber-300"
        @click="jumpToStageBand(band.x, band.width)"
      >
        {{ store.t(band.stage.shortTitle) }}
      </button>

      <div class="mx-1 h-4 w-px bg-slate-500/30" />

      <button
        type="button"
        class="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg transition hover:bg-white/10"
        :title="store.persisted.language === 'fr' ? 'Zoom arrière' : 'Zoom out'"
        @click="zoomAtPoint(scale * 0.85, viewportWidth / 2, viewportHeight / 2)"
      >
        <ZoomOut :size="14" />
      </button>
      <span class="min-w-[40px] text-center font-mono text-[11px] font-semibold">
        {{ Math.round(scale * 100) }}%
      </span>
      <button
        type="button"
        class="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg transition hover:bg-white/10"
        :title="store.persisted.language === 'fr' ? 'Zoom avant' : 'Zoom in'"
        @click="zoomAtPoint(scale * 1.18, viewportWidth / 2, viewportHeight / 2)"
      >
        <ZoomIn :size="14" />
      </button>
      <button
        type="button"
        class="flex cursor-pointer items-center gap-1 rounded-xl bg-amber-500/15 px-2.5 py-1 text-[11px] font-semibold text-amber-400 transition hover:bg-amber-500/25"
        @click="fitAllGraph"
      >
        <Maximize2 :size="12" />
        <span>{{ ui('fitScreen', store.persisted.language) }}</span>
      </button>
    </div>

    <!-- Bottom-Right Constellation Minimap -->
    <div
      data-no-pan
      class="hidden md:block absolute bottom-4 right-4 z-20 h-28 w-52 cursor-crosshair overflow-hidden rounded-2xl border shadow-lg backdrop-blur-md"
      :style="{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
      }"
      @click="onMinimapClick"
    >
      <svg
        class="h-full w-full"
        :viewBox="`0 0 ${store.compiledGraph.value.totalWidth} ${store.compiledGraph.value.totalHeight}`"
        preserveAspectRatio="none"
      >
        <circle
          v-for="p in store.compiledGraph.value.nodes"
          :key="p.node.id"
          :cx="p.centerX"
          :cy="p.centerY"
          :r="store.highlightedTrace.value.nodeIds.has(p.node.id) ? 42 : 26"
          :fill="
            store.session.goalBeaconNodeId &&
            store.highlightedTrace.value.nodeIds.has(p.node.id)
              ? '#fbbf24'
              : subjectMetaMap.get(p.node.subject)?.hexDark ?? '#94a3b8'
          "
          :opacity="isNodeDimmed(p.node.id) ? 0.22 : 0.9"
        />
      </svg>
      <div
        class="pointer-events-none absolute rounded border border-amber-400 bg-amber-400/10"
        :style="minimapViewportBox"
      />
      <span
        class="pointer-events-none absolute right-2 top-1.5 flex items-center gap-1 text-[9px] font-semibold uppercase tracking-wider opacity-60"
      >
        <Compass :size="10" />
        Radar
      </span>
    </div>
  </div>
</template>
