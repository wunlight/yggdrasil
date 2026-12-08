<script setup lang="ts">
import { PROJECTS } from "~/constants/projects";
import { SKILLS } from "~/constants/skills";
</script>

<template>
  <!-- HERO -->
  <div
    class="content-wrapper flex flex-col gap-24 px-4 md:px-8 lg:px-12 py-12 bg-amber-100 border-x-4 border-black"
  >
    <div class="flex flex-col">
      <h6 class="flex flex-col uppercase font-medium text-5xl md:text-6xl xl:text-7xl">
        <span>Hi,</span>
        <span>I'm Rafael</span>
      </h6>
      <div class="flex">
        <span class="icon-[tabler--arrow-loop-left] size-6 rotate-192"></span>
        <div class="badge primary md ml-1.5 mt-1.5">
          <span>Frontend Engineer</span>
        </div>
      </div>
    </div>
    <div class="relative self-end max-w-64 text-sm">
      <p>
        Focused on solving problems and turning ideas into functional, well-crafted web
        applications.
      </p>
      <div class="absolute right-0 -top-3 h-1 w-24 bg-black"></div>
      <div class="absolute left-1/4 -bottom-3 h-1 w-24 bg-black"></div>
    </div>
  </div>

  <!-- SERVICES -->
  <div
    class="content-wrapper grid grid-cols-1 md:grid-cols-2 md:grid-rows-6 bg-amber-50 border-x-4 border-t-4 border-black"
    style="border-top-style: dashed"
  >
    <div class="order-1 md:order-2 services-cell bg-amber-300 border-b-4">
      <h6 class="self-end uppercase font-medium text-lg md:text-xl xl:text-2xl">02 | Services</h6>
    </div>
    <div
      class="order-2 md:order-1 row-span-3 services-cell bg-emerald-300 border-b-4 md:border-r-4"
    >
      <h1 class="font-bold text-xl">Frontend Engineering & UI/UX Implementation</h1>
      <p class="text-zinc-700">
        Transform Figma designs or legacy interfaces into fast, responsive, component-driven web
        experiences. Focused on clean code, smooth interactivity, and maintainable frontend
        architecture.
      </p>
    </div>
    <div
      class="order-3 md:order-4 row-span-3 services-cell bg-zinc-50 border-b-4 md:border-r-4 md:border-b-0"
    >
      <h1 class="font-bold text-xl">Landing Page & Custom CMS Development</h1>
      <p class="text-zinc-700">
        Custom-built landing pages and company profiles powered by modern JavaScript. Lightweight,
        secure, and engineered for conversion, complete with tailored CMS integration built around
        your team's workflow.
      </p>
    </div>
    <div class="order-4 md:order-3 row-span-5 services-cell bg-purple-300">
      <h1 class="font-bold text-xl">Full-Stack Web Application Development</h1>
      <p class="text-zinc-700">
        End-to-end custom web applications built with modern JavaScript-from interactive dashboards
        and internal tools to scalable SaaS platforms. Engineered for clean architecture, high
        performance, and seamless API integration.
      </p>
      <ContactDialog>
        <template #trigger="{ open }">
          <button class="btn success self-start mt-3" @click="open">
            <span class="icon-[tabler--phone]"></span>
            <span>Let's Talk</span>
          </button>
        </template>
      </ContactDialog>
    </div>
  </div>

  <!-- FEATURED PROJECTS -->
  <div
    class="content-wrapper flex flex-col gap-12 px-4 md:px-8 lg:px-12 py-12 text-zinc-50 bg-zinc-800 border-x-4 border-black"
  >
    <h6 class="uppercase font-medium text-center text-lg md:text-xl xl:text-2xl">
      03 | Featured Projects
    </h6>
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4.5">
      <ProjectCard v-for="item in PROJECTS.filter((i) => i.featured)" :key="item.id" :data="item" />
    </div>
    <button class="btn secondary self-center" @click="navigateTo('/projects')">
      <span>View Projects</span>
      <span class="icon-[tabler--arrow-up-right]"></span>
    </button>
  </div>

  <!-- SKILLS -->
  <div
    class="content-wrapper grid grid-cols-1 xl:grid-cols-5 gap-12 px-4 md:px-8 lg:px-12 py-12 bg-rose-50 border-x-4 border-black"
  >
    <div class="xl:col-span-2 flex flex-col gap-3">
      <h6 class="uppercase font-medium text-lg md:text-xl xl:text-2xl">04 | Skills</h6>
    </div>
    <div class="xl:col-span-3 flex flex-wrap justify-center gap-4.5">
      <SkillsCard
        v-for="(item, idx) in SKILLS"
        :key="`${item.name}-${idx}`"
        :name="item.name"
        :imgSrc="item.src"
        class="size-30"
      />
    </div>
  </div>
</template>

<style scoped>
.services-cell {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.75rem;
  padding: 1.5rem 1rem;
  border-color: var(--color-black);
}

@media (min-width: 48rem) {
  .services-cell {
    padding-inline: 1.5rem;
  }
}

@media (min-width: 64rem) {
  .services-cell {
    padding-inline: 2rem;
  }
}

@media (min-width: 80rem) {
  .services-cell {
    padding-inline: 3rem;
  }
}
</style>
