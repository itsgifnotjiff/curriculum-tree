<script setup lang="ts">
import {
  Atom,
  Bird,
  BookOpen,
  Compass,
  Cpu,
  FlaskConical,
  Globe,
  Orbit,
  Rocket,
  Sigma,
  Sparkles,
  Telescope,
} from 'lucide-vue-next';
import type { KidAvatarId, SubjectId } from '../types/curriculum';

defineProps<{
  subject?: SubjectId;
  avatar?: KidAvatarId;
  size?: number;
}>();
</script>

<template>
  <template v-if="subject">
    <Sigma v-if="subject === 'math'" :size="size ?? 16" />
    <Orbit v-else-if="subject === 'physics'" :size="size ?? 16" />
    <FlaskConical v-else-if="subject === 'chem_bio'" :size="size ?? 16" />
    <Cpu v-else-if="subject === 'cs'" :size="size ?? 16" />
    <BookOpen v-else-if="subject === 'languages'" :size="size ?? 16" />
    <Globe v-else :size="size ?? 16" />
  </template>
  <template v-else-if="avatar">
    <Rocket v-if="avatar === 'rocket'" :size="size ?? 15" />
    <Telescope v-else-if="avatar === 'telescope'" :size="size ?? 15" />
    <Atom v-else-if="avatar === 'atom'" :size="size ?? 15" />
    <Bird v-else-if="avatar === 'owl'" :size="size ?? 15" />
    <Compass v-else-if="avatar === 'compass'" :size="size ?? 15" />
    <Sparkles v-else :size="size ?? 15" />
  </template>
</template>
