<script setup lang="ts">
defineProps<{
  name: string;
  imgSrc: string;
}>();
</script>

<template>
  <div :title="name" class="card pointer-fine:px-3">
    <img :src="imgSrc" :alt="name" class="size-14" />
    <p class="line-clamp-1 text-sm text-zinc-500">{{ name }}</p>
  </div>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  padding: 0.75rem;
  aspect-ratio: 1/1;
  background-color: var(--color-zinc-50);
  border: 4px solid var(--color-black);
  border-radius: var(--radius-lg);
  box-shadow: 4px 4px 0 0 var(--color-black);
  transition: all 200ms ease;
}

.card:hover {
  box-shadow: none;
  transform: scale(110%);
}

@media (pointer: fine) {
  .card {
    background-color: transparent;
    filter: grayscale(100%);
  }

  .card:hover {
    background-color: var(--color-zinc-50);
    filter: grayscale(0%);
  }
}
</style>
