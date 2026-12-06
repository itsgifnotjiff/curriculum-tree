<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Compass,
  ExternalLink,
  FileText,
  Gamepad2,
  Lightbulb,
  Network,
  PlayCircle,
  Plus,
  Sparkles,
  Trash2,
  X,
} from 'lucide-vue-next';
import { SUBJECTS } from '../data/stages';
import { useCurriculumStore } from '../composables/useCurriculumStore';
import { ui } from '../i18n/uiStrings';
import type { ResourceCategory } from '../types/curriculum';
import SubjectIcon from './SubjectIcon.vue';

const store = useCurriculumStore();

const showAddLinkForm = ref(false);
const newLinkForm = reactive({
  title: '',
  url: '',
  provider: '',
  category: 'video' as ResourceCategory,
  languageBadge: 'FR/EN' as 'FR' | 'EN' | 'FR/EN',
});

const node = computed(() => store.selectedNode.value);

const subjectMeta = computed(() => {
  if (!node.value) return null;
  return SUBJECTS.find((s) => s.id === node.value!.subject) ?? null;
});

const prereqNodes = computed(() => {
  if (!node.value) return [];
  const byId = new Map(store.activeCurriculumNodes.value.map((n) => [n.id, n]));
  return node.value.prerequisites
    .map((id) => byId.get(id))
    .filter((n): n is NonNullable<typeof n> => Boolean(n));
});

const unlockedNextNodes = computed(() => {
  if (!node.value) return [];
  const currId = node.value.id;
  return store.activeCurriculumNodes.value.filter((n) =>
    n.prerequisites.includes(currId),
  );
});

const customEntry = computed(() => {
  if (!node.value) return { notes: '', customLinks: [] };
  return store.getCustomEntry(node.value.id);
});

function jumpToRelatedNode(targetId: string) {
  store.selectNode(targetId);
  if (store.persisted.viewMode === 'tree') {
    store.session.focusNodeRequest = { nodeId: targetId, timestamp: Date.now() };
  }
}

function submitCustomLink() {
  if (!node.value || !newLinkForm.title.trim() || !newLinkForm.url.trim()) return;
  let cleanUrl = newLinkForm.url.trim();
  if (!/^https?:\/\//i.test(cleanUrl)) {
    cleanUrl = `https://${cleanUrl}`;
  }
  store.addCustomResourceLink(node.value.id, {
    title: { fr: newLinkForm.title.trim(), en: newLinkForm.title.trim() },
    url: cleanUrl,
    provider: newLinkForm.provider.trim() || 'Lien familial',
    category: newLinkForm.category,
    languageBadge: newLinkForm.languageBadge,
  });
  newLinkForm.title = '';
  newLinkForm.url = '';
  newLinkForm.provider = '';
  showAddLinkForm.value = false;
}
</script>

<template>
  <Transition
    enter-active-class="transition duration-200 ease-out"
    enter-from-class="translate-x-full opacity-0"
    enter-to-class="translate-x-0 opacity-100"
    leave-active-class="transition duration-150 ease-in"
    leave-from-class="translate-x-0 opacity-100"
    leave-to-class="translate-x-full opacity-0"
  >
    <aside
      v-if="node"
      class="fixed right-0 top-0 bottom-0 z-40 flex w-full max-w-lg flex-col border-l shadow-2xl backdrop-blur-xl"
      :style="{
        backgroundColor: 'var(--bg-surface-solid)',
        borderColor: 'var(--border-strong)',
      }"
    >
      <!-- Top Sticky Header -->
      <div
        class="flex items-start justify-between gap-3 border-b p-5"
        :style="{ borderColor: 'var(--border-subtle)' }"
      >
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <span
              v-if="subjectMeta"
              class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold"
              :style="{
                backgroundColor: `${subjectMeta.hexDark}22`,
                color: subjectMeta.colorVar,
              }"
            >
              <SubjectIcon :subject="subjectMeta.id" :size="13" />
              {{ store.t(subjectMeta.shortTitle) }}
            </span>

            <span
              class="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold"
            >
              {{ store.t(node.gradeLabel) }} ({{ node.ageRange }}
              {{ store.persisted.language === 'fr' ? 'ans' : 'yrs' }})
            </span>

            <span
              v-if="node.code"
              class="rounded bg-amber-500/20 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-400"
            >
              {{ node.code }}
            </span>
          </div>

          <h2 class="font-display mt-2 text-lg font-bold leading-snug">
            {{ store.t(node.title) }}
          </h2>
          <p
            v-if="node.subtitle"
            class="mt-0.5 text-xs"
            :style="{ color: 'var(--text-muted)' }"
          >
            {{ store.t(node.subtitle) }}
          </p>
        </div>

        <button
          type="button"
          class="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border opacity-75 transition hover:border-amber-400 hover:opacity-100"
          :style="{ borderColor: 'var(--border-subtle)' }"
          @click="store.selectNode(null)"
        >
          <X :size="16" />
        </button>
      </div>

      <!-- Scrollable Body -->
      <div class="flex-1 space-y-6 overflow-y-auto p-5">
        <!-- Action Row: Trace Path & Locate -->
        <div class="flex flex-wrap gap-2">
          <button
            type="button"
            class="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition"
            :class="
              store.session.goalBeaconNodeId === node.id
                ? 'border-amber-400 bg-amber-400 text-slate-950'
                : 'border-amber-400/50 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20'
            "
            @click="store.toggleGoalBeacon(node.id)"
          >
            <Compass :size="14" />
            <span>
              {{
                store.session.goalBeaconNodeId === node.id
                  ? ui('stopTraceBtn', store.persisted.language)
                  : ui('traceGoalBtn', store.persisted.language)
              }}
            </span>
          </button>

          <button
            v-if="store.persisted.viewMode === 'timeline'"
            type="button"
            class="flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition hover:border-amber-400"
            :style="{ borderColor: 'var(--border-subtle)' }"
            @click="store.locateNodeInTree(node.id)"
          >
            <Network :size="14" />
            <span>{{ ui('locateInTree', store.persisted.language) }}</span>
          </button>
        </div>

        <!-- Kid Mastery Controls -->
        <div
          class="rounded-2xl border p-3.5"
          :style="{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-canvas-elevated)',
          }"
        >
          <!-- Single Active Kid -->
          <div v-if="store.activeKid.value">
            <div class="mb-2 flex items-center gap-1.5 text-xs font-bold">
              <span
                class="inline-block h-2.5 w-2.5 rounded-full"
                :style="{ backgroundColor: store.activeKid.value.color }"
              />
              <span>{{ store.activeKid.value.name }}</span>
            </div>

            <div class="grid grid-cols-3 gap-1.5 text-xs">
              <button
                type="button"
                class="cursor-pointer rounded-xl border py-1.5 font-semibold transition"
                :style="{
                  borderColor:
                    store.getKidNodeStatus(store.activeKid.value.id, node.id) ===
                    'unstarted'
                      ? 'var(--border-strong)'
                      : 'var(--border-subtle)',
                  backgroundColor:
                    store.getKidNodeStatus(store.activeKid.value.id, node.id) ===
                    'unstarted'
                      ? 'var(--bg-surface-hover)'
                      : 'transparent',
                }"
                @click="
                  store.setKidNodeStatus(store.activeKid.value.id, node.id, 'unstarted')
                "
              >
                {{ ui('statusUnstarted', store.persisted.language) }}
              </button>

              <button
                type="button"
                class="flex cursor-pointer items-center justify-center gap-1 rounded-xl border py-1.5 font-semibold transition"
                :class="
                  store.getKidNodeStatus(store.activeKid.value.id, node.id) === 'exploring'
                    ? 'border-amber-400 bg-amber-500/20 text-amber-300'
                    : 'opacity-75 hover:opacity-100'
                "
                :style="{
                  borderColor:
                    store.getKidNodeStatus(store.activeKid.value.id, node.id) ===
                    'exploring'
                      ? '#fbbf24'
                      : 'var(--border-subtle)',
                }"
                @click="
                  store.setKidNodeStatus(store.activeKid.value.id, node.id, 'exploring')
                "
              >
                <Sparkles :size="13" />
                <span>{{ ui('statusExploring', store.persisted.language) }}</span>
              </button>

              <button
                type="button"
                class="flex cursor-pointer items-center justify-center gap-1 rounded-xl border py-1.5 font-semibold transition"
                :class="
                  store.getKidNodeStatus(store.activeKid.value.id, node.id) === 'mastered'
                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                    : 'opacity-75 hover:opacity-100'
                "
                :style="{
                  borderColor:
                    store.getKidNodeStatus(store.activeKid.value.id, node.id) ===
                    'mastered'
                      ? '#34d399'
                      : 'var(--border-subtle)',
                }"
                @click="
                  store.setKidNodeStatus(store.activeKid.value.id, node.id, 'mastered')
                "
              >
                <CheckCircle2 :size="13" />
                <span>{{ ui('statusMastered', store.persisted.language) }}</span>
              </button>
            </div>
          </div>

          <!-- Family Multi-Kid Mode -->
          <div v-else class="space-y-2">
            <div
              v-for="kid in store.persisted.kids"
              :key="kid.id"
              class="flex items-center justify-between gap-2 text-xs"
            >
              <div class="flex items-center gap-1.5 font-semibold">
                <span
                  class="inline-block h-2.5 w-2.5 rounded-full"
                  :style="{ backgroundColor: kid.color }"
                />
                <span>{{ kid.name }}</span>
              </div>
              <div class="flex gap-1">
                <button
                  v-for="st in (['unstarted', 'exploring', 'mastered'] as const)"
                  :key="st"
                  type="button"
                  class="cursor-pointer rounded-lg border px-2 py-0.5 text-[11px] font-medium"
                  :style="{
                    borderColor:
                      store.getKidNodeStatus(kid.id, node.id) === st
                        ? kid.color
                        : 'var(--border-subtle)',
                    backgroundColor:
                      store.getKidNodeStatus(kid.id, node.id) === st
                        ? `${kid.color}25`
                        : 'transparent',
                  }"
                  @click="store.setKidNodeStatus(kid.id, node.id, st)"
                >
                  {{
                    st === 'unstarted'
                      ? ui('statusUnstarted', store.persisted.language)
                      : st === 'exploring'
                        ? ui('statusExploring', store.persisted.language)
                        : ui('statusMastered', store.persisted.language)
                  }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Description -->
        <p class="text-sm leading-relaxed" :style="{ color: 'var(--text-secondary)' }">
          {{ store.t(node.description) }}
        </p>

        <!-- Curiosity Spark Callout -->
        <div
          class="rounded-2xl border border-amber-400/35 bg-gradient-to-br from-amber-500/15 via-amber-500/5 to-transparent p-4"
        >
          <div class="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-amber-400">
            <Lightbulb :size="15" />
            <span>{{ ui('kidSparkHeading', store.persisted.language) }}</span>
          </div>
          <p class="text-xs italic leading-relaxed">
            {{ store.t(node.kidSpark) }}
          </p>
        </div>

        <!-- Key Concepts -->
        <div>
          <h3 class="mb-2 text-xs font-bold uppercase tracking-wider opacity-75">
            {{ ui('keyConceptsHeading', store.persisted.language) }}
          </h3>
          <ul class="space-y-1.5">
            <li
              v-for="(concept, idx) in node.keyConcepts"
              :key="idx"
              class="flex items-start gap-2 text-xs"
              :style="{ color: 'var(--text-secondary)' }"
            >
              <span
                class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                :style="{ backgroundColor: subjectMeta?.colorVar ?? '#f59e0b' }"
              />
              <span>{{ store.t(concept) }}</span>
            </li>
          </ul>
        </div>

        <!-- Prerequisites & Next Unlocks Navigation -->
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div
            class="rounded-xl border p-3"
            :style="{ borderColor: 'var(--border-subtle)' }"
          >
            <h4 class="mb-2 text-[11px] font-bold uppercase tracking-wider opacity-70">
              {{ ui('prereqsHeading', store.persisted.language) }}
            </h4>
            <div v-if="prereqNodes.length > 0" class="flex flex-wrap gap-1.5">
              <button
                v-for="pre in prereqNodes"
                :key="pre.id"
                type="button"
                class="cursor-pointer rounded-lg border px-2 py-1 text-left text-[11px] font-medium transition hover:border-amber-400"
                :style="{ borderColor: 'var(--border-subtle)' }"
                @click="jumpToRelatedNode(pre.id)"
              >
                {{ pre.code ? `${pre.code}: ` : '' }}{{ store.t(pre.title) }}
              </button>
            </div>
            <p v-else class="text-[11px] italic opacity-65">
              {{ ui('noPrereqsRoot', store.persisted.language) }}
            </p>
          </div>

          <div
            class="rounded-xl border p-3"
            :style="{ borderColor: 'var(--border-subtle)' }"
          >
            <h4 class="mb-2 text-[11px] font-bold uppercase tracking-wider opacity-70">
              {{ ui('unlocksHeading', store.persisted.language) }}
            </h4>
            <div v-if="unlockedNextNodes.length > 0" class="flex flex-wrap gap-1.5">
              <button
                v-for="nxt in unlockedNextNodes"
                :key="nxt.id"
                type="button"
                class="inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2 py-1 text-left text-[11px] font-medium transition hover:border-amber-400"
                :style="{ borderColor: 'var(--border-subtle)' }"
                @click="jumpToRelatedNode(nxt.id)"
              >
                <span>{{ nxt.code ? `${nxt.code}: ` : '' }}{{ store.t(nxt.title) }}</span>
                <ArrowRight :size="11" class="shrink-0 opacity-65" />
              </button>
            </div>
            <p v-else class="text-[11px] italic text-amber-400">
              {{ ui('capstoneReached', store.persisted.language) }}
            </p>
          </div>
        </div>

        <!-- Official Curriculum Links -->
        <div>
          <h3 class="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider opacity-80">
            <BookMarked :size="14" class="text-amber-400" />
            <span>{{ ui('officialLinksHeading', store.persisted.language) }}</span>
          </h3>

          <div class="space-y-2">
            <div
              v-for="link in node.officialLinks"
              :key="link.id"
              class="flex items-center justify-between gap-2 rounded-xl border p-3 transition hover:border-amber-400/60"
              :style="{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-canvas-elevated)',
              }"
            >
              <a
                :href="store.resolveLinkUrl(link)"
                target="_blank"
                rel="noopener noreferrer"
                class="flex min-w-0 flex-1 items-start gap-2.5"
              >
                <FileText
                  v-if="link.category === 'official_pdf'"
                  :size="16"
                  class="mt-0.5 shrink-0 text-rose-400"
                />
                <ExternalLink v-else :size="16" class="mt-0.5 shrink-0 text-amber-400" />
                <div class="min-w-0">
                  <div class="text-xs font-semibold leading-snug hover:underline">
                    {{ store.t(link.title) }}
                  </div>
                  <div class="mt-0.5 text-[11px]" :style="{ color: 'var(--text-muted)' }">
                    {{ link.provider }}
                    <span v-if="link.category === 'official_pdf'" class="ml-1 font-bold text-rose-400">
                      • PDF
                    </span>
                  </div>
                </div>
              </a>

              <!-- Direct FR / EN shortcuts when both URLs exist -->
              <div v-if="link.urlFr && link.urlEn && link.urlFr !== link.urlEn" class="flex shrink-0 gap-1">
                <a
                  :href="link.urlFr"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="rounded border px-1.5 py-0.5 text-[10px] font-bold transition hover:border-amber-400"
                  :style="{ borderColor: 'var(--border-subtle)' }"
                >
                  FR
                </a>
                <a
                  :href="link.urlEn"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="rounded border px-1.5 py-0.5 text-[10px] font-bold transition hover:border-amber-400"
                  :style="{ borderColor: 'var(--border-subtle)' }"
                >
                  EN
                </a>
              </div>
              <span
                v-else
                class="shrink-0 rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-bold"
              >
                {{ link.languageBadge }}
              </span>
            </div>
          </div>
        </div>

        <!-- Enrichment Links (3Blue1Brown, Scale of the Universe 2, PhET, Alloprof, etc.) + Custom Family Links -->
        <div>
          <div class="mb-2.5 flex items-center justify-between gap-2">
            <h3 class="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider opacity-80">
              <Sparkles :size="14" class="text-cyan-400" />
              <span>{{ ui('enrichmentLinksHeading', store.persisted.language) }}</span>
            </h3>
            <button
              type="button"
              class="cursor-pointer text-[11px] font-semibold text-amber-400 hover:underline"
              @click="showAddLinkForm = !showAddLinkForm"
            >
              {{ ui('addCustomLinkBtn', store.persisted.language) }}
            </button>
          </div>

          <!-- Inline Add Custom Link Form -->
          <form
            v-if="showAddLinkForm"
            class="mb-3 space-y-2 rounded-xl border border-amber-400/40 p-3 text-xs"
            :style="{ backgroundColor: 'var(--bg-canvas-elevated)' }"
            @submit.prevent="submitCustomLink"
          >
            <input
              v-model="newLinkForm.title"
              type="text"
              required
              :placeholder="
                store.persisted.language === 'fr'
                  ? 'Titre de la vidéo, du jeu ou de l’article'
                  : 'Title of video, simulation, or article'
              "
              class="w-full rounded-lg border px-2.5 py-1.5 outline-none focus:border-amber-400"
              :style="{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-surface-solid)',
              }"
            />
            <input
              v-model="newLinkForm.url"
              type="text"
              required
              placeholder="https://..."
              class="w-full rounded-lg border px-2.5 py-1.5 outline-none focus:border-amber-400"
              :style="{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-surface-solid)',
              }"
            />
            <div class="flex flex-wrap gap-2">
              <input
                v-model="newLinkForm.provider"
                type="text"
                :placeholder="
                  store.persisted.language === 'fr'
                    ? 'Source (ex. YouTube, Musée…)'
                    : 'Source (e.g. YouTube, Blog…)'
                "
                class="flex-1 rounded-lg border px-2.5 py-1 outline-none focus:border-amber-400"
                :style="{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-surface-solid)',
                }"
              />
              <select
                v-model="newLinkForm.category"
                class="rounded-lg border px-2 py-1"
                :style="{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-surface-solid)',
                }"
              >
                <option value="video">Vidéo / Video</option>
                <option value="interactive">Simulation / Interactive</option>
                <option value="game">Jeu / Game</option>
                <option value="reference">Article / Réf.</option>
              </select>
              <button
                type="submit"
                class="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-amber-400 px-3 py-1 font-bold text-slate-950"
              >
                <Plus :size="13" />
                <span>{{ store.persisted.language === 'fr' ? 'Ajouter' : 'Add' }}</span>
              </button>
            </div>
          </form>

          <div class="space-y-2">
            <a
              v-for="link in node.enrichmentLinks"
              :key="link.id"
              :href="store.resolveLinkUrl(link)"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center justify-between gap-2 rounded-xl border p-3 transition hover:border-cyan-400/60"
              :style="{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-canvas-elevated)',
              }"
            >
              <div class="flex min-w-0 items-start gap-2.5">
                <PlayCircle
                  v-if="link.category === 'video'"
                  :size="17"
                  class="mt-0.5 shrink-0 text-fuchsia-400"
                />
                <Gamepad2
                  v-else-if="link.category === 'game'"
                  :size="17"
                  class="mt-0.5 shrink-0 text-emerald-400"
                />
                <Sparkles
                  v-else
                  :size="17"
                  class="mt-0.5 shrink-0 text-cyan-400"
                />
                <div class="min-w-0">
                  <div class="text-xs font-semibold leading-snug hover:underline">
                    {{ store.t(link.title) }}
                  </div>
                  <div class="mt-0.5 text-[11px]" :style="{ color: 'var(--text-muted)' }">
                    {{ link.provider }}
                  </div>
                </div>
              </div>
              <span
                class="shrink-0 rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-bold"
              >
                {{ link.languageBadge }}
              </span>
            </a>

            <!-- User-Added Custom Links -->
            <div
              v-for="cLink in customEntry.customLinks"
              :key="cLink.id"
              class="flex items-center justify-between gap-2 rounded-xl border border-amber-400/35 p-3"
              :style="{ backgroundColor: 'var(--bg-canvas-elevated)' }"
            >
              <a
                :href="cLink.url"
                target="_blank"
                rel="noopener noreferrer"
                class="min-w-0 flex-1"
              >
                <div class="text-xs font-semibold hover:underline">
                  {{ store.t(cLink.title) }}
                </div>
                <div class="text-[11px]" :style="{ color: 'var(--text-muted)' }">
                  {{ cLink.provider }} •
                  {{ store.persisted.language === 'fr' ? 'Ajout familial' : 'Family pick' }}
                </div>
              </a>
              <button
                type="button"
                class="cursor-pointer rounded p-1 text-rose-400 opacity-75 hover:opacity-100"
                @click="store.removeCustomResourceLink(node.id, cLink.id)"
              >
                <Trash2 :size="14" />
              </button>
            </div>
          </div>
        </div>

        <!-- Family Notes & Memories Journal -->
        <div>
          <h3 class="mb-2 text-xs font-bold uppercase tracking-wider opacity-80">
            {{ ui('familyNotesHeading', store.persisted.language) }}
          </h3>
          <textarea
            :value="customEntry.notes"
            rows="3"
            :placeholder="ui('familyNotesPlaceholder', store.persisted.language)"
            class="w-full rounded-xl border p-3 text-xs leading-relaxed outline-none transition focus:border-amber-400"
            :style="{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-canvas-elevated)',
              color: 'var(--text-primary)',
            }"
            @input="
              store.setNodeNotes(
                node.id,
                ($event.target as HTMLTextAreaElement).value,
              )
            "
          />
        </div>
      </div>
    </aside>
  </Transition>
</template>
