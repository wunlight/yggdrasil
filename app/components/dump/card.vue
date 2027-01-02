<script setup lang="ts">
const props = defineProps<{
  data: BrainDump;
}>();

const SHADOW_COLORS = [
  "var(--color-rose-400)",
  "var(--color-amber-400)",
  "var(--color-cyan-400)",
  "var(--color-purple-400)",
  "var(--color-lime-400)",
  "var(--color-emerald-400)",
] as const;

function hashToIndex(value: string | number, modulo: number): number {
  const str = String(value);
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return hash % modulo;
}

const shadowColor = computed(() => {
  const idx = hashToIndex(props.data.id, SHADOW_COLORS.length);
  return SHADOW_COLORS[idx];
});
</script>

<template>
  <div class="flex flex-col">
    <div class="thumbnail" :style="{ '--highlight-shadow-color': shadowColor }">
      <!-- <img
        v-if="data.thumbnail"
        :src="data.thumbnail"
        :alt="data.title"
        class="aspect-video object-cover"
      /> -->
      <span class="icon-[tabler--photo-off] size-10"></span>
    </div>
    <div class="flex flex-col gap-1.5 p-3">
      <h2 class="line-clamp-2 font-medium text-base md:text-lg xl:text-xl">{{ data.title }}</h2>
      <button class="btn lime self-start" @click="navigateTo(`/dumps/${data.id}`)">
        <span>Read This</span>
        <span class="icon-[tabler--arrow-up-right]"></span>
      </button>
    </div>
  </div>
</template>
