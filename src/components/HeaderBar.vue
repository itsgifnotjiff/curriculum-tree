<script setup lang="ts">
import { computed, ref } from 'vue';
import {
  CalendarRange,
  MoonStar,
  Network,
  Search,
  Settings2,
  Sparkles,
  Sun,
  Users,
  X,
} from 'lucide-vue-next';
import { useCurriculumStore } from '../composables/useCurriculumStore';
import { ui } from '../i18n/uiStrings';
import SubjectIcon from './SubjectIcon.vue';

const store = useCurriculumStore();
const searchInputRef = ref<HTMLInputElement | null>(null);

const masteredCountForActiveKid = computed(() => {
  if (!store.activeKid.value) return 0;
  const validIds = new Set(store.activeCurriculumNodes.value.map((n) => n.id));
  let count = 0;
  for (const [id, st] of Object.entries(store.activeKid.value.nodeStatus)) {
    if (st === 'mastered' && validIds.has(id)) count++;
  }
  return count;
});

defineExpose({
  focusSearch: () => searchInputRef.value?.focus(),
});
</script>

<template>
  <header
    class="z-30 border-b px-4 py-2.5 backdrop-blur-md transition-colors"
    :style="{
      backgroundColor: 'var(--bg-surface)',
      borderColor: 'var(--border-subtle)',
    }"
  >
    <div class="mx-auto flex max-w-[1920px] flex-wrap items-center justify-between gap-3">
      <!-- Brand + View Switcher -->
      <div class="flex flex-wrap items-center gap-3">
        <div class="flex items-center gap-2.5">
          <div
            class="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 via-fuchsia-500 to-cyan-400 text-slate-950 shadow-md"
          >
            <Sparkles :size="19" />
          </div>
          <div>
            <h1 class="font-display text-base font-bold leading-tight tracking-tight">
              {{ ui('appTitle', store.persisted.language) }}
            </h1>
            <p class="text-[11px] leading-tight" :style="{ color: 'var(--text-muted)' }">
              {{ ui('appSubtitle', store.persisted.language) }}
            </p>
          </div>
        </div>

        <!-- View Mode Segmented Control -->
        <div
          class="flex items-center rounded-xl border p-0.5"
          :style="{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-canvas-elevated)',
          }"
        >
          <button
            type="button"
            class="flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
            :class="
              store.persisted.viewMode === 'tree'
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'opacity-75 hover:opacity-100'
            "
            @click="store.persisted.viewMode = 'tree'"
          >
            <Network :size="14" />
            <span>{{ ui('viewTree', store.persisted.language) }}</span>
          </button>
          <button
            type="button"
            class="flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all"
            :class="
              store.persisted.viewMode === 'timeline'
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'opacity-75 hover:opacity-100'
            "
            @click="store.persisted.viewMode = 'timeline'"
          >
            <CalendarRange :size="14" />
            <span>{{ ui('viewTimeline', store.persisted.language) }}</span>
          </button>
        </div>
      </div>

      <!-- Search Input -->
      <div class="relative min-w-[230px] flex-1 max-w-md">
        <Search
          :size="15"
          class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 opacity-50"
        />
        <input
          ref="searchInputRef"
          v-model="store.session.searchQuery"
          type="text"
          :placeholder="ui('searchPlaceholder', store.persisted.language)"
          class="w-full rounded-xl border py-1.5 pl-9 pr-8 text-xs outline-none transition focus:border-amber-400"
          :style="{
            backgroundColor: 'var(--bg-canvas-elevated)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-primary)',
          }"
        />
        <button
          v-if="store.session.searchQuery"
          type="button"
          class="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer opacity-60 hover:opacity-100"
          @click="store.session.searchQuery = ''"
        >
          <X :size="14" />
        </button>
      </div>

      <!-- Kid Switcher + Family Modal + Language FR/EN + Theme -->
      <div class="flex flex-wrap items-center gap-2">
        <!-- Kid selector pills -->
        <div
          class="flex items-center gap-1 rounded-xl border p-0.5"
          :style="{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-canvas-elevated)',
          }"
        >
          <button
            v-for="kid in store.persisted.kids"
            :key="kid.id"
            type="button"
            class="flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-all"
            :style="
              store.persisted.activeKidId === kid.id
                ? {
                    backgroundColor: kid.color,
                    color: '#090d16',
                    fontWeight: 700,
                  }
                : {}
            "
            :class="
              store.persisted.activeKidId === kid.id
                ? 'shadow-sm'
                : 'opacity-75 hover:opacity-100'
            "
            @click="store.persisted.activeKidId = kid.id"
          >
            <SubjectIcon :avatar="kid.avatar" :size="13" />
            <span class="max-w-[96px] truncate">{{ kid.name }}</span>
          </button>

          <button
            type="button"
            class="flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-all"
            :class="
              store.persisted.activeKidId === 'family'
                ? 'bg-indigo-500 font-semibold text-white shadow-sm'
                : 'opacity-75 hover:opacity-100'
            "
            :title="ui('allKidsOverview', store.persisted.language)"
            @click="store.persisted.activeKidId = 'family'"
          >
            <Users :size="13" />
            <span class="hidden xl:inline">{{
              store.persisted.language === 'fr' ? 'Tous' : 'All'
            }}</span>
          </button>
        </div>

        <!-- Active Kid Progress Pill -->
        <div
          v-if="store.activeKid.value"
          class="hidden items-center gap-1.5 rounded-xl border px-2.5 py-1 text-[11px] font-medium 2xl:flex"
          :style="{
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-secondary)',
          }"
        >
          <span
            class="inline-block h-2 w-2 rounded-full"
            :style="{ backgroundColor: store.activeKid.value.color }"
          />
          <span>
            {{ masteredCountForActiveKid }} / {{ store.activeCurriculumNodes.value.length }}
            {{ store.persisted.language === 'fr' ? 'maîtrisés' : 'mastered' }}
          </span>
        </div>

        <!-- Manage Family & JSON Backup -->
        <button
          type="button"
          class="flex cursor-pointer items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-medium transition hover:border-amber-400/60"
          :style="{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-canvas-elevated)',
          }"
          @click="store.session.isFamilyModalOpen = true"
        >
          <Settings2 :size="14" />
          <span class="hidden sm:inline">{{
            ui('manageFamilyBtn', store.persisted.language)
          }}</span>
        </button>

        <!-- Bilingual Toggle (FR default | EN) -->
        <div
          class="flex items-center rounded-xl border p-0.5 text-xs font-bold"
          :style="{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-canvas-elevated)',
          }"
        >
          <button
            type="button"
            class="cursor-pointer rounded-lg px-2.5 py-1 transition"
            :class="
              store.persisted.language === 'fr'
                ? 'bg-amber-400 text-slate-950 shadow-sm'
                : 'opacity-65 hover:opacity-100'
            "
            @click="store.setLanguage('fr')"
          >
            FR
          </button>
          <button
            type="button"
            class="cursor-pointer rounded-lg px-2.5 py-1 transition"
            :class="
              store.persisted.language === 'en'
                ? 'bg-amber-400 text-slate-950 shadow-sm'
                : 'opacity-65 hover:opacity-100'
            "
            @click="store.setLanguage('en')"
          >
            EN
          </button>
        </div>

        <!-- Cosmic Dark / Daylight Atlas Theme Toggle -->
        <button
          type="button"
          class="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border transition hover:border-amber-400/60"
          :style="{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-canvas-elevated)',
          }"
          :title="
            store.persisted.theme === 'cosmic'
              ? ui('themeAtlas', store.persisted.language)
              : ui('themeCosmic', store.persisted.language)
          "
          @click="store.toggleTheme()"
        >
          <Sun v-if="store.persisted.theme === 'cosmic'" :size="15" class="text-amber-300" />
          <MoonStar v-else :size="15" class="text-indigo-600" />
        </button>
      </div>
    </div>
  </header>
</template>
