<script setup lang="ts">
import { Check, Compass, GraduationCap, X } from 'lucide-vue-next';
import { SUBJECTS } from '../data/stages';
import { useCurriculumStore } from '../composables/useCurriculumStore';
import { ui } from '../i18n/uiStrings';
import SubjectIcon from './SubjectIcon.vue';

const store = useCurriculumStore();
</script>

<template>
  <div
    class="z-20 border-b px-4 py-2 backdrop-blur-md transition-colors"
    :style="{
      backgroundColor: 'var(--bg-surface)',
      borderColor: 'var(--border-subtle)',
    }"
  >
    <div class="mx-auto flex max-w-[1920px] flex-wrap items-center justify-between gap-2.5">
      <!-- Subject Constellations Filter -->
      <div class="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          class="cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-semibold transition"
          :style="{
            borderColor:
              store.session.activeSubjectFilter === 'all'
                ? 'var(--border-strong)'
                : 'var(--border-subtle)',
            backgroundColor:
              store.session.activeSubjectFilter === 'all'
                ? 'var(--bg-surface-hover)'
                : 'transparent',
          }"
          @click="store.session.activeSubjectFilter = 'all'"
        >
          {{ ui('allSubjects', store.persisted.language) }}
        </button>

        <button
          v-for="subj in SUBJECTS"
          :key="subj.id"
          type="button"
          class="flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition"
          :style="{
            borderColor:
              store.session.activeSubjectFilter === subj.id
                ? subj.colorVar
                : 'var(--border-subtle)',
            backgroundColor:
              store.session.activeSubjectFilter === subj.id
                ? 'var(--bg-surface-hover)'
                : 'transparent',
          }"
          @click="
            store.session.activeSubjectFilter =
              store.session.activeSubjectFilter === subj.id ? 'all' : subj.id
          "
        >
          <span
            class="inline-flex h-4 w-4 items-center justify-center rounded-full"
            :style="{ color: subj.colorVar }"
          >
            <SubjectIcon :subject="subj.id" :size="13" />
          </span>
          <span>{{ store.t(subj.shortTitle) }}</span>
        </button>
      </div>

      <!-- Right Controls: Vanier 200.B1 Profile + Modular University Switches -->
      <div class="flex flex-wrap items-center gap-3 text-[11px]">
        <!-- Vanier Profile Switcher -->
        <div class="flex items-center gap-1.5">
          <span class="font-semibold opacity-75">{{
            ui('vanierLabel', store.persisted.language)
          }}</span>
          <div
            class="flex items-center rounded-lg border p-0.5"
            :style="{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-canvas-elevated)',
            }"
          >
            <button
              type="button"
              class="cursor-pointer rounded-md px-2 py-0.5 font-medium transition"
              :class="
                store.persisted.vanierProfile === 'both'
                  ? 'bg-emerald-500/20 text-emerald-400 font-semibold'
                  : 'opacity-70 hover:opacity-100'
              "
              @click="store.persisted.vanierProfile = 'both'"
            >
              {{ ui('vanierBoth', store.persisted.language) }}
            </button>
            <button
              type="button"
              class="cursor-pointer rounded-md px-2 py-0.5 font-medium transition"
              :class="
                store.persisted.vanierProfile === 'pure_applied'
                  ? 'bg-cyan-500/20 text-cyan-400 font-semibold'
                  : 'opacity-70 hover:opacity-100'
              "
              @click="store.persisted.vanierProfile = 'pure_applied'"
            >
              {{ ui('vanierPure', store.persisted.language) }}
            </button>
            <button
              type="button"
              class="cursor-pointer rounded-md px-2 py-0.5 font-medium transition"
              :class="
                store.persisted.vanierProfile === 'health_life'
                  ? 'bg-emerald-500/20 text-emerald-400 font-semibold'
                  : 'opacity-70 hover:opacity-100'
              "
              @click="store.persisted.vanierProfile = 'health_life'"
            >
              {{ ui('vanierHealth', store.persisted.language) }}
            </button>
          </div>
        </div>

        <!-- Modular University Toggles -->
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="hidden items-center gap-1 font-semibold opacity-75 lg:inline-flex">
            <GraduationCap :size="13" />
            {{ ui('uniModulesLabel', store.persisted.language) }}
          </span>

          <button
            v-for="mod in store.allModules.value"
            :key="mod.id"
            type="button"
            class="flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 font-semibold transition"
            :style="{
              borderColor: store.persisted.enabledModules.includes(mod.id)
                ? mod.accentColor
                : 'var(--border-subtle)',
              backgroundColor: store.persisted.enabledModules.includes(mod.id)
                ? `${mod.accentColor}1f`
                : 'transparent',
            }"
            :title="store.t(mod.programTitle)"
            @click="store.toggleModule(mod.id)"
          >
            <span
              class="flex h-3.5 w-3.5 items-center justify-center rounded-sm border"
              :style="{
                borderColor: mod.accentColor,
                backgroundColor: store.persisted.enabledModules.includes(mod.id)
                  ? mod.accentColor
                  : 'transparent',
                color: '#ffffff',
              }"
            >
              <Check v-if="store.persisted.enabledModules.includes(mod.id)" :size="10" />
            </span>
            <span>{{ store.t(mod.shortLabel) }}</span>
            <span
              v-if="mod.familyOwnerBadge"
              class="hidden rounded bg-white/10 px-1.5 py-0.2 text-[10px] opacity-85 sm:inline"
            >
              {{ store.t(mod.familyOwnerBadge) }}
            </span>
          </button>
        </div>
      </div>
    </div>

    <!-- Active Goal Beacon Banner -->
    <div
      v-if="store.goalBeaconNode.value"
      class="mx-auto mt-2 flex max-w-[1920px] items-center justify-between gap-3 rounded-xl border border-amber-400/50 bg-amber-500/15 px-3.5 py-1.5 text-xs"
    >
      <div class="flex items-center gap-2">
        <Compass :size="15" class="shrink-0 text-amber-400" />
        <span>
          <strong class="font-semibold text-amber-300">{{
            ui('beaconActivePrefix', store.persisted.language)
          }}</strong>
          <span class="ml-1.5 font-bold">
            {{ store.goalBeaconNode.value.code ? `${store.goalBeaconNode.value.code} — ` : ''
            }}{{ store.t(store.goalBeaconNode.value.title) }}
          </span>
          <span class="ml-2 opacity-75">
            ({{ store.highlightedTrace.value.nodeIds.size }}
            {{ store.persisted.language === 'fr' ? 'étapes reliées' : 'connected steps' }})
          </span>
        </span>
      </div>
      <button
        type="button"
        class="flex cursor-pointer items-center gap-1 rounded-lg bg-amber-400 px-2.5 py-1 text-[11px] font-bold text-slate-950 transition hover:bg-amber-300"
        @click="store.session.goalBeaconNodeId = null"
      >
        <X :size="13" />
        <span>{{ ui('clearBeacon', store.persisted.language) }}</span>
      </button>
    </div>
  </div>
</template>
