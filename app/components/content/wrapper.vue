<template>
  <div class="flex flex-col gap-3 px-4 md:px-8 lg:px-12 py-12">
    <slot />
  </div>
</template>

<style scoped>
h2 {
  margin-top: 1.5rem;
  margin-bottom: -1rem;
  text-transform: uppercase;
  font-weight: 500;
  color: var(--color-slate-500);
}

h3 {
  margin-top: 0.25rem;
  font-weight: 600;
  font-size: 1.375rem;
}

ul {
  list-style: disc;
}

li {
  margin-left: 1.5rem;
}
</style>
