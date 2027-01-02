<script setup lang="ts">
const props = defineProps<{
  data: Project;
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
  <div class="relative flex flex-col">
    <div class="thumbnail" :style="{ '--highlight-shadow-color': shadowColor }">
      <img
        v-if="data.thumbnail"
        :src="data.thumbnail"
        :alt="data.title"
        class="aspect-video object-cover"
      />
      <span v-else class="icon-[tabler--photo-off] size-10"></span>
    </div>
    <div class="absolute right-3 top-3 flex gap-3">
      <button
        v-if="data.links.blog"
        class="btn lime p-0 size-7.5"
        @click="navigateTo(`/projects/${data.id}`)"
      >
        <span class="icon-[tabler--book]"></span>
      </button>
      <a
        v-if="data.links.github"
        :href="data.links.github"
        target="_blank"
        class="btn p-0 size-7.5"
      >
        <span class="icon-[tabler--brand-github]"></span>
      </a>
      <a
        v-if="data.links.live"
        :href="data.links.live"
        target="_blank"
        class="btn amber p-0 size-7.5"
      >
        <span class="icon-[tabler--arrow-up-right]"></span>
      </a>
    </div>
    <div class="flex flex-col gap-3 p-3">
      <h2 class="line-clamp-2 font-medium text-base md:text-lg xl:text-xl">{{ data.title }}</h2>
      <div class="flex flex-wrap gap-3">
        <div
          v-for="(item, idx) in data.techStacks"
          :key="`${item.name}-${idx}`"
          class="badge"
          :class="item.severity"
        >
          <span>{{ item.name }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
