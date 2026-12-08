<script setup lang="ts">
import { PROJECTS } from "~/constants/projects";
</script>

<template>
  <!-- HERO -->
  <div
    class="content-wrapper flex flex-col gap-24 px-4 md:px-8 lg:px-12 py-12 bg-rose-100 border-x-4 border-black"
  >
    <h6 class="flex flex-col uppercase font-medium text-5xl md:text-6xl xl:text-7xl">
      <span>What</span>
      <span>I've Worked</span>
    </h6>
  </div>

  <!-- LIST -->
  <div
    class="content-wrapper grid grid-cols-1 lg:grid-cols-3 gap-4.5 px-4 md:px-8 lg:px-12 py-12 text-zinc-50 bg-zinc-800 border-x-4 border-black"
  >
    <ProjectCard v-for="item in PROJECTS" :key="item.id" :data="item" />
  </div>
</template>
