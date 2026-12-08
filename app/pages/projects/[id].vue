<script setup lang="ts">
import { PROJECTS } from "~/constants/projects";

const route = useRoute();

const id = computed(() => String(route.params.id));
const projectData = computed(() => PROJECTS.find((item) => item.id === id.value));
</script>

<template>
  <!-- HERO -->
  <div
    class="content-wrapper flex flex-col gap-24 px-4 md:px-8 lg:px-12 py-12 bg-lime-100 border-x-4 border-black"
  >
    <h6 class="flex flex-col max-w-lg uppercase font-medium text-5xl md:text-6xl xl:text-7xl">
      <span>{{ projectData?.title ?? "Project Name" }}</span>
    </h6>
    <div v-if="projectData" class="self-end flex flex-wrap justify-end gap-3 max-w-64">
      <div
        v-for="(item, idx) in projectData.techStacks"
        :key="`${item}-${idx}`"
        class="badge"
        :class="item.severity"
      >
        {{ item.name }}
      </div>
    </div>
  </div>

  <!-- CONTENTS -->
  <div
    class="content-wrapper flex flex-col gap-24 px-4 md:px-8 lg:px-12 xl:px-24 py-12 bg-white border-x-4 border-t-4 border-black"
    style="border-top-style: dashed"
  >
    <component v-if="projectData?.component" :is="projectData.component" />
  </div>
</template>

<style>
.section-title {
  margin-top: 1.125rem;
  font-weight: var(--font-weight-bold);
  font-size: var(--text-3xl);
}

.section-list {
  max-width: 56rem;
}

.section-list li {
  margin-left: 1.5rem;
  padding-left: 0.75rem;
}

.code-wrap {
  padding-inline: 0.25rem;
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  color: var(--color-zinc-600);
  background-color: var(--color-zinc-200);
  border-radius: var(--radius-md);
}
</style>
