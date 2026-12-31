<script setup lang="ts">
import { PROJECTS } from "~/constants/projects";

const route = useRoute();

const id = computed(() => String(route.params.id));
const projectData = computed(() => PROJECTS.find((item) => item.id === id.value));
</script>

<template>
  <div
    class="content-wrapper flex flex-col gap-24 px-4 md:px-8 lg:px-12 py-12 bg-mauve-200 border-x-4 border-black"
  >
    <h6 class="flex flex-col max-w-lg uppercase font-medium text-5xl md:text-6xl">
      <span v-for="item in projectData?.blogTitle">{{ item }}</span>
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

  <div
    class="content-wrapper flex flex-col gap-24 px-4 md:px-8 lg:px-12 xl:px-24 py-12 bg-white border-x-4 border-t-4 border-black"
    style="border-top-style: dashed"
  >
    <component v-if="projectData?.component" :is="projectData.component" />
  </div>
</template>
