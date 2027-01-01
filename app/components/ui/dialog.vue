<script setup lang="ts">
const show = defineModel<boolean>({ default: false });
</script>

<template>
  <Teleport v-if="show" to="body">
    <div class="fixed inset-0 z-9997 flex flex-col bg-slate-950/15">
      <slot />
    </div>
  </Teleport>
</template>
