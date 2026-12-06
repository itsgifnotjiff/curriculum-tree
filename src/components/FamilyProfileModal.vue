<script setup lang="ts">
import { reactive, ref } from 'vue';
import {
  Download,
  ExternalLink,
  GraduationCap,
  Plus,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-vue-next';
import { STAGES } from '../data/stages';
import { useCurriculumStore } from '../composables/useCurriculumStore';
import type { KidAvatarId, StageId, UniversityModule } from '../types/curriculum';
import SubjectIcon from './SubjectIcon.vue';

const store = useCurriculumStore();
const activeTab = ref<'kids' | 'modules' | 'backup'>('kids');

const AVATARS: KidAvatarId[] = [
  'rocket',
  'telescope',
  'atom',
  'owl',
  'compass',
  'sparkles',
];

const KID_COLORS = [
  '#f59e0b',
  '#38bdf8',
  '#34d399',
  '#f472b6',
  '#a78bfa',
  '#fb7185',
];

const newKidForm = reactive({
  name: '',
  avatar: 'rocket' as KidAvatarId,
  color: '#34d399',
  currentStage: 'preschool' as StageId,
});

const statusMessage = ref('');
const customModuleJson = ref('');

function handleAddKid() {
  if (!newKidForm.name.trim()) return;
  store.addKidProfile(
    newKidForm.name,
    newKidForm.avatar,
    newKidForm.color,
    newKidForm.currentStage,
  );
  newKidForm.name = '';
}

function downloadBackup() {
  const json = store.exportBackupJson();
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `constellation-scolaire-famille-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  statusMessage.value =
    store.persisted.language === 'fr'
      ? 'Sauvegarde JSON téléchargée avec succès !'
      : 'Family JSON backup downloaded!';
}

function handleFileUpload(e: Event) {
  const input = e.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const res = store.importBackupJson(String(reader.result ?? ''));
    statusMessage.value = res.ok
      ? store.persisted.language === 'fr'
        ? 'Sauvegarde familiale restaurée avec succès !'
        : 'Family backup restored successfully!'
      : res.error ?? 'Error';
  };
  reader.readAsText(file);
  input.value = '';
}

function handleImportCustomModule() {
  try {
    const parsed = JSON.parse(customModuleJson.value) as UniversityModule;
    if (!parsed.id || !parsed.programTitle || !Array.isArray(parsed.nodes)) {
      statusMessage.value =
        store.persisted.language === 'fr'
          ? 'Format de module invalide (champs id, programTitle, nodes requis).'
          : 'Invalid module JSON (requires id, programTitle, nodes).';
      return;
    }
    store.importCustomUniversityModule(parsed);
    customModuleJson.value = '';
    statusMessage.value =
      store.persisted.language === 'fr'
        ? 'Nouveau module universitaire ajouté à l’arbre !'
        : 'Custom university module added to the tree!';
  } catch (err) {
    statusMessage.value = err instanceof Error ? err.message : 'Invalid JSON';
  }
}

function loadSampleHealthModuleTemplate() {
  const sample: UniversityModule = {
    id: 'udem_med_pre',
    institution: { fr: 'Université de Montréal / McGill', en: 'UdeM / McGill' },
    programTitle: {
      fr: 'Exemple : Sciences biomédicales / Pré-médecine',
      en: 'Sample: Biomedical & Health Sciences',
    },
    shortLabel: { fr: 'Biomédical / Santé', en: 'Biomedical / Health' },
    credits: 90,
    accentColor: '#10b981',
    officialProgramUrl: 'https://admission.umontreal.ca/programmes/baccalaureat-en-sciences-biomedicales/',
    summary: {
      fr: 'Module d’exemple reliant les options Chimie organique et Anatomie de Vanier vers les sciences biomédicales.',
      en: 'Sample module connecting Vanier Organic Chemistry & Human Anatomy into university biomedical sciences.',
    },
    nodes: [
      {
        id: 'biomed-biochem-200',
        code: 'BCM 2001 / BIOC 212',
        title: {
          fr: 'Biochimie structurale et métabolique',
          en: 'Structural & Metabolic Biochemistry',
        },
        stage: 'uni_core',
        gradeLabel: { fr: 'Université — U1', en: 'University — U1' },
        ageRange: '19–20',
        subject: 'chem_bio',
        pathways: ['uni_custom'],
        moduleId: 'udem_med_pre',
        description: {
          fr: 'Repliement des protéines, cinétique enzymatique et voies métaboliques humaines.',
          en: 'Protein folding, enzyme kinetics, and human metabolic pathways.',
        },
        kidSpark: {
          fr: '« AlphaFold et la biochimie révèlent en 3D chaque machine moléculaire du corps humain ! »',
          en: '“AlphaFold and biochemistry reveal the 3D shape of every molecular machine in our cells!”',
        },
        keyConcepts: [
          { fr: 'Structure 3D des protéines et enzymologie', en: '3D protein structure & enzymology' },
        ],
        prerequisites: ['van-opt-org-chem', 'van-opt-anatomy-biotech'],
        layout: { columnOrder: 0 },
        officialLinks: [
          {
            id: 'biomed-link-1',
            title: { fr: 'Portail Sciences biomédicales', en: 'Biomedical Sciences Portal' },
            url: 'https://admission.umontreal.ca/programmes/baccalaureat-en-sciences-biomedicales/',
            provider: 'Université de Montréal',
            category: 'official_portal',
            languageBadge: 'FR',
          },
        ],
        enrichmentLinks: [
          {
            id: 'biomed-pdb',
            title: { fr: 'PDB-101 Molecule of the Month — Explorer les protéines en 3D', en: 'PDB-101 Molecule of the Month' },
            url: 'https://pdb101.rcsb.org/',
            provider: 'RCSB Protein Data Bank',
            category: 'interactive',
            languageBadge: 'EN',
          },
        ],
      },
    ],
  };
  customModuleJson.value = JSON.stringify(sample, null, 2);
}
</script>

<template>
  <div
    v-if="store.session.isFamilyModalOpen"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
    @click.self="store.session.isFamilyModalOpen = false"
  >
    <div
      class="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border shadow-2xl"
      :style="{
        backgroundColor: 'var(--bg-surface-solid)',
        borderColor: 'var(--border-strong)',
      }"
    >
      <!-- Modal Header -->
      <div
        class="flex items-center justify-between border-b px-6 py-4"
        :style="{ borderColor: 'var(--border-subtle)' }"
      >
        <h2 class="font-display text-lg font-bold">
          {{
            store.persisted.language === 'fr'
              ? 'Gestion de la famille, modules universitaires & sauvegarde'
              : 'Family Profiles, University Modules & JSON Backup'
          }}
        </h2>
        <button
          type="button"
          class="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border opacity-75 hover:opacity-100"
          :style="{ borderColor: 'var(--border-subtle)' }"
          @click="store.session.isFamilyModalOpen = false"
        >
          <X :size="16" />
        </button>
      </div>

      <!-- Tabs -->
      <div
        class="flex gap-2 border-b px-6 py-2.5 text-xs font-bold"
        :style="{ borderColor: 'var(--border-subtle)' }"
      >
        <button
          type="button"
          class="flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 transition"
          :class="
            activeTab === 'kids'
              ? 'bg-amber-400 text-slate-950'
              : 'opacity-70 hover:opacity-100'
          "
          @click="activeTab = 'kids'"
        >
          <Users :size="14" />
          <span>{{
            store.persisted.language === 'fr' ? 'Profils enfants' : 'Kids’ Profiles'
          }}</span>
        </button>

        <button
          type="button"
          class="flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 transition"
          :class="
            activeTab === 'modules'
              ? 'bg-amber-400 text-slate-950'
              : 'opacity-70 hover:opacity-100'
          "
          @click="activeTab = 'modules'"
        >
          <GraduationCap :size="14" />
          <span>{{
            store.persisted.language === 'fr'
              ? 'Modules universitaires'
              : 'University Modules'
          }}</span>
        </button>

        <button
          type="button"
          class="flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 transition"
          :class="
            activeTab === 'backup'
              ? 'bg-amber-400 text-slate-950'
              : 'opacity-70 hover:opacity-100'
          "
          @click="activeTab = 'backup'"
        >
          <Download :size="14" />
          <span>{{
            store.persisted.language === 'fr' ? 'Sauvegarde JSON' : 'JSON Backup'
          }}</span>
        </button>
      </div>

      <!-- Modal Content -->
      <div class="flex-1 space-y-5 overflow-y-auto p-6 text-xs">
        <p
          v-if="statusMessage"
          class="rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-2 font-semibold text-emerald-300"
        >
          {{ statusMessage }}
        </p>

        <!-- TAB 1: KIDS -->
        <div v-if="activeTab === 'kids'" class="space-y-4">
          <div
            v-for="kid in store.persisted.kids"
            :key="kid.id"
            class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-3.5"
            :style="{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-canvas-elevated)',
            }"
          >
            <div class="flex flex-1 items-center gap-3">
              <div
                class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-950"
                :style="{ backgroundColor: kid.color }"
              >
                <SubjectIcon :avatar="kid.avatar" :size="18" />
              </div>

              <input
                :value="kid.name"
                type="text"
                class="min-w-[130px] flex-1 rounded-lg border px-2.5 py-1.5 text-xs font-bold outline-none focus:border-amber-400"
                :style="{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-surface-solid)',
                }"
                @input="
                  store.updateKidProfile(kid.id, {
                    name: ($event.target as HTMLInputElement).value,
                  })
                "
              />

              <select
                :value="kid.currentStage"
                class="rounded-lg border px-2 py-1.5 text-xs"
                :style="{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-surface-solid)',
                }"
                @change="
                  store.updateKidProfile(kid.id, {
                    currentStage: ($event.target as HTMLSelectElement)
                      .value as StageId,
                  })
                "
              >
                <option v-for="st in STAGES" :key="st.id" :value="st.id">
                  {{ store.t(st.shortTitle) }} ({{ st.ageRange }})
                </option>
              </select>
            </div>

            <!-- Color & Delete -->
            <div class="flex items-center gap-1.5">
              <button
                v-for="c in KID_COLORS"
                :key="c"
                type="button"
                class="h-5 w-5 cursor-pointer rounded-full border-2 transition"
                :style="{
                  backgroundColor: c,
                  borderColor: kid.color === c ? '#ffffff' : 'transparent',
                }"
                @click="store.updateKidProfile(kid.id, { color: c })"
              />
              <button
                v-if="store.persisted.kids.length > 1"
                type="button"
                class="ml-2 cursor-pointer rounded-lg p-1.5 text-rose-400 opacity-75 hover:bg-rose-500/15 hover:opacity-100"
                @click="store.removeKidProfile(kid.id)"
              >
                <Trash2 :size="15" />
              </button>
            </div>
          </div>

          <!-- Add New Kid -->
          <form
            class="space-y-3 rounded-2xl border border-dashed p-4"
            :style="{ borderColor: 'var(--border-strong)' }"
            @submit.prevent="handleAddKid"
          >
            <div class="font-bold">
              {{
                store.persisted.language === 'fr'
                  ? '+ Ajouter un profil enfant'
                  : '+ Add a Child Profile'
              }}
            </div>
            <div class="flex flex-wrap items-center gap-2.5">
              <input
                v-model="newKidForm.name"
                type="text"
                required
                :placeholder="
                  store.persisted.language === 'fr' ? 'Prénom de l’enfant' : 'Child’s name'
                "
                class="min-w-[160px] flex-1 rounded-xl border px-3 py-1.5 outline-none focus:border-amber-400"
                :style="{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-canvas-elevated)',
                }"
              />

              <div class="flex items-center gap-1">
                <button
                  v-for="av in AVATARS"
                  :key="av"
                  type="button"
                  class="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border"
                  :style="{
                    borderColor:
                      newKidForm.avatar === av ? '#fbbf24' : 'var(--border-subtle)',
                  }"
                  @click="newKidForm.avatar = av"
                >
                  <SubjectIcon :avatar="av" :size="14" />
                </button>
              </div>

              <button
                type="submit"
                class="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-amber-400 px-3.5 py-1.5 font-bold text-slate-950"
              >
                <Plus :size="14" />
                <span>{{ store.persisted.language === 'fr' ? 'Créer' : 'Add' }}</span>
              </button>
            </div>
          </form>
        </div>

        <!-- TAB 2: UNIVERSITY MODULES -->
        <div v-else-if="activeTab === 'modules'" class="space-y-4">
          <div
            v-for="mod in store.allModules.value"
            :key="mod.id"
            class="rounded-2xl border p-4"
            :style="{
              borderColor: store.persisted.enabledModules.includes(mod.id)
                ? mod.accentColor
                : 'var(--border-subtle)',
              backgroundColor: 'var(--bg-canvas-elevated)',
            }"
          >
            <div class="flex items-start justify-between gap-3">
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <span
                    class="rounded px-2 py-0.5 text-[10px] font-bold text-white"
                    :style="{ backgroundColor: mod.accentColor }"
                  >
                    {{ store.t(mod.institution) }} • {{ mod.credits }} cr.
                  </span>
                  <span
                    v-if="mod.familyOwnerBadge"
                    class="rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-300"
                  >
                    {{ store.t(mod.familyOwnerBadge) }}
                  </span>
                </div>
                <h3 class="mt-1.5 text-sm font-bold">
                  {{ store.t(mod.programTitle) }}
                </h3>
                <p class="mt-1 leading-relaxed" :style="{ color: 'var(--text-secondary)' }">
                  {{ store.t(mod.summary) }}
                </p>
                <a
                  :href="mod.officialProgramUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-amber-400 hover:underline"
                >
                  <span>{{
                    store.persisted.language === 'fr'
                      ? 'Voir l’annuaire officiel de l’université'
                      : 'View official university program page'
                  }}</span>
                  <ExternalLink :size="12" />
                </a>
              </div>

              <div class="flex items-center gap-2">
                <button
                  type="button"
                  class="cursor-pointer rounded-xl px-3 py-1.5 font-bold transition"
                  :class="
                    store.persisted.enabledModules.includes(mod.id)
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/50'
                      : 'border opacity-70'
                  "
                  @click="store.toggleModule(mod.id)"
                >
                  {{
                    store.persisted.enabledModules.includes(mod.id)
                      ? store.persisted.language === 'fr'
                        ? 'Activé'
                        : 'Enabled'
                      : store.persisted.language === 'fr'
                        ? 'Désactivé'
                        : 'Disabled'
                  }}
                </button>
                <button
                  v-if="mod.isCustom"
                  type="button"
                  class="cursor-pointer rounded-lg p-1.5 text-rose-400 hover:bg-rose-500/15"
                  @click="store.removeCustomUniversityModule(mod.id)"
                >
                  <Trash2 :size="14" />
                </button>
              </div>
            </div>
          </div>

          <!-- Add Custom University Module -->
          <div
            class="space-y-2.5 rounded-2xl border border-dashed p-4"
            :style="{ borderColor: 'var(--border-strong)' }"
          >
            <div class="flex items-center justify-between">
              <span class="font-bold">
                {{
                  store.persisted.language === 'fr'
                    ? '+ Brancher un nouveau module universitaire (JSON)'
                    : '+ Plug in a Custom University Module (JSON)'
                }}
              </span>
              <button
                type="button"
                class="cursor-pointer text-[11px] font-semibold text-amber-400 hover:underline"
                @click="loadSampleHealthModuleTemplate"
              >
                {{
                  store.persisted.language === 'fr'
                    ? 'Charger un exemple Sciences biomédicales / Santé'
                    : 'Load sample Biomedical / Health module'
                }}
              </button>
            </div>
            <textarea
              v-model="customModuleJson"
              rows="4"
              placeholder='{ "id": "custom_uni", "institution": { "fr": "...", "en": "..." }, ... }'
              class="w-full rounded-xl border p-2.5 font-mono text-[11px] outline-none focus:border-amber-400"
              :style="{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-canvas-elevated)',
              }"
            />
            <button
              v-if="customModuleJson.trim()"
              type="button"
              class="cursor-pointer rounded-xl bg-amber-400 px-3.5 py-1.5 font-bold text-slate-950"
              @click="handleImportCustomModule"
            >
              {{
                store.persisted.language === 'fr'
                  ? 'Ajouter ce module à la constellation'
                  : 'Add Module to Constellation'
              }}
            </button>
          </div>
        </div>

        <!-- TAB 3: BACKUP -->
        <div v-else class="space-y-4">
          <p class="leading-relaxed" :style="{ color: 'var(--text-secondary)' }">
            {{
              store.persisted.language === 'fr'
                ? 'Vos profils enfants, étoiles maîtrisées, notes de souvenirs et liens coups de cœur sont enregistrés automatiquement dans ce navigateur. Exportez régulièrement un fichier JSON dans votre dossier OneDrive pour les conserver précieusement pendant 15+ ans !'
                : 'Your kid profiles, mastered stars, family notes, and custom links auto-save locally in your browser. Export a JSON snapshot anytime into your OneDrive folder to preserve your family’s journey across computers and years!'
            }}
          </p>

          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              class="flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-amber-400 px-4 py-3 font-bold text-slate-950 transition hover:bg-amber-300"
              @click="downloadBackup"
            >
              <Download :size="16" />
              <span>{{
                store.persisted.language === 'fr'
                  ? 'Exporter la sauvegarde (.json)'
                  : 'Export Family Backup (.json)'
              }}</span>
            </button>

            <label
              class="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border px-4 py-3 font-bold transition hover:border-amber-400"
              :style="{ borderColor: 'var(--border-strong)' }"
            >
              <Upload :size="16" />
              <span>{{
                store.persisted.language === 'fr'
                  ? 'Importer une sauvegarde (.json)'
                  : 'Import Family Backup (.json)'
              }}</span>
              <input
                type="file"
                accept="application/json,.json"
                class="hidden"
                @change="handleFileUpload"
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
