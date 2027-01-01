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
  <div
    class="content-wrapper flex flex-col gap-24 px-4 md:px-8 lg:px-12 py-12 border-b-4 border-black"
    :class="class"
    style="border-style: dashed"
  >
    <h6 class="flex flex-col max-w-lg uppercase font-medium text-5xl md:text-6xl">
      <slot name="title" />
    </h6>
    <div class="self-end flex flex-wrap justify-end gap-3 max-w-64">
      <slot name="stacks" />
    </div>
  </div>
</template>
