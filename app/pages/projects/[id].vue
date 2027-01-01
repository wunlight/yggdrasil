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
  </div>
</template>
