<script setup lang="ts">
const showDialog = defineModel<boolean>({ default: false });

const close = () => (showDialog.value = false);
</script>

<template>
  <UiDialog v-model="showDialog">
    <div
      class="flex flex-col gap-3 self-center my-auto p-3 bg-white border-2 border-black rounded-lg shadow-[4px_4px_0_0_var(--color-black)]"
    >
      <div class="flex items-center justify-between gap-3">
        <p class="font-medium text-lg">My Contacts</p>
        <button class="btn p-0 size-9 border-0 hover:border-2 shadow-none" @click="close">
          <span class="icon-[tabler--x]"></span>
        </button>
      </div>
      <hr />
      <div class="flex flex-col gap-1.5">
        <a
          href="mailto:rafael14wun@gmail.com"
          target="_blank"
          class="flex items-center gap-2 p-1.5 hover:text-white hover:bg-purple-500 hover:outline-2 outline-black rounded"
        >
          <span class="icon-[tabler--mail] text-2xl" />
          <span>rafael14wun@gmail.com</span>
        </a>
        <a
          href="https://github.com/wunlight"
          target="_blank"
          class="flex items-center gap-2 p-1.5 hover:text-white hover:bg-purple-500 hover:outline-2 outline-black rounded"
        >
          <span class="icon-[tabler--brand-github] text-2xl" />
          <span>wunlight</span>
        </a>
        <a
          href="https://www.linkedin.com/in/rafael-wun-4411243a3"
          target="_blank"
          class="flex items-center gap-2 p-1.5 hover:text-white hover:bg-purple-500 hover:outline-2 outline-black rounded"
        >
          <span class="icon-[tabler--brand-linkedin] text-2xl" />
          <span>Rafael Wun</span>
        </a>
      </div>
    </div>
  </UiDialog>
</template>
