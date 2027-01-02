<script setup lang="ts">
withDefaults(
  defineProps<{
    class?: string;
  }>(),
  {
    class: "bg-mauve-100",
  },
);
</script>

<template>
  <div class="content-wrapper flex flex-col gap-24 px-4 md:px-8 lg:px-12 py-12" :class="class">
    <h6
      v-if="$slots.title"
      class="flex flex-col max-w-lg uppercase font-medium text-5xl md:text-6xl"
    >
      <slot name="title" />
    </h6>
    <div v-if="$slots.stacks" class="self-end flex flex-wrap justify-end gap-3 max-w-64">
      <slot name="stacks" />
    </div>
  </div>
</template>
