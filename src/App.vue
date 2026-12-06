<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import HeaderBar from './components/HeaderBar.vue';
import PathwayFilterBar from './components/PathwayFilterBar.vue';
import SkillTreeCanvas from './components/SkillTreeCanvas.vue';
import TimelineView from './components/TimelineView.vue';
import NodeInspectorDrawer from './components/NodeInspectorDrawer.vue';
import FamilyProfileModal from './components/FamilyProfileModal.vue';
import { useCurriculumStore } from './composables/useCurriculumStore';

const store = useCurriculumStore();
const headerRef = ref<InstanceType<typeof HeaderBar> | null>(null);

function onGlobalKeyDown(e: KeyboardEvent) {
  const tag = (e.target as HTMLElement | null)?.tagName;
  const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

  if (e.key === 'Escape') {
    if (store.session.isFamilyModalOpen) {
      store.session.isFamilyModalOpen = false;
    } else if (store.session.selectedNodeId) {
      store.selectNode(null);
    } else if (store.session.goalBeaconNodeId) {
      store.session.goalBeaconNodeId = null;
    }
    return;
  }

  if (isTyping) return;

  if (e.key === '/') {
    e.preventDefault();
    headerRef.value?.focusSearch();
  } else if (e.key === 't' || e.key === 'T') {
    store.persisted.viewMode =
      store.persisted.viewMode === 'tree' ? 'timeline' : 'tree';
  } else if (e.key === 'l' || e.key === 'L') {
    store.toggleLanguage();
  }
}

onMounted(() => {
  window.addEventListener('keydown', onGlobalKeyDown);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onGlobalKeyDown);
});
</script>

<template>
  <div class="flex h-screen w-screen flex-col overflow-hidden">
    <HeaderBar ref="headerRef" />
    <PathwayFilterBar />

    <div class="relative flex-1 overflow-hidden">
      <SkillTreeCanvas v-if="store.persisted.viewMode === 'tree'" />
      <TimelineView v-else />
    </div>

    <NodeInspectorDrawer />
    <FamilyProfileModal />
  </div>
</template>
