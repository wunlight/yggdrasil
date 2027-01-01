<script setup lang="ts">
defineProps<{
  src: string;
  caption: string;
}>();
</script>

<template>
  <figure class="flex flex-col items-center gap-1.5">
    <img :src :alt="caption" class="w-full max-w-2xl border-4 border-black rounded-lg" />
    <figcaption class="text-sm">
      {{ caption }}
    </figcaption>
  </figure>
</template>
