<script setup lang="ts">
const props = defineProps<{
  label?: string;
  color?: string;
}>();
</script>

<template>
  <button class="badge" :class="color">
    <span v-if="label">{{ label }}</span>
  </button>
</template>
