<script setup lang="ts">
const route = useRoute();

const id = computed(() => String(route.params.id));

const { data: article } = await useAsyncData(
  () => `project-article-${id.value}`,
  () => queryCollection("projects").where("projectId", "=", id.value).first(),
);
</script>

<template>
  <div class="content-wrapper flex flex-col bg-white border-x-4 border-black">
    <ContentRenderer v-if="article" :value="article" />

    <div v-else class="min-h-svh flex flex-col items-center justify-center gap-3 px-6 text-center">
      <h1 class="text-2xl font-bold">Coming Soon</h1>
      <p class="max-w-md text-gray-500">
        This project is still a work in progress. The article and its technical details will be
        available soon.
      </p>
      <NuxtLink to="/projects" class="underline underline-offset-4"> Back to Projects </NuxtLink>
    </div>
  </div>
</template>
