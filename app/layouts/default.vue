<script setup lang="ts">
const showMenu = ref(false);
const showContact = ref(false);

const openContact = () => {
  showContact.value = true;
  showMenu.value = false;
};

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};
</script>

<template>
  <div class="relative flex flex-col h-screen">
    <slot />

    <div class="fixed right-6 top-6 z-2">
      <button
        class="btn xl:hidden size-10"
        :class="showMenu ? 'shadow-none' : ''"
        @click="showMenu = !showMenu"
      >
        <span class="icon-[tabler--menu-2] text-lg"></span>
      </button>

      <div class="btn hidden xl:flex py-3 hover:bg-white active:scale-100">
        <NuxtLink to="/" v-slot="{ isExactActive }">
          <button
            class="btn shadow-none"
            :class="isExactActive ? 'text-rose-400 border-rose-300' : 'border-none'"
          >
            Home
          </button>
        </NuxtLink>
        <NuxtLink to="/projects" v-slot="{ isExactActive }">
          <button
            class="btn shadow-none"
            :class="isExactActive ? 'text-rose-400 border-rose-300' : 'border-none'"
          >
            Projects
          </button>
        </NuxtLink>
        <NuxtLink to="/braindump" v-slot="{ isExactActive }">
          <button
            class="btn shadow-none"
            :class="isExactActive ? 'text-rose-400 border-rose-300' : 'border-none'"
          >
            Brain Dump
          </button>
        </NuxtLink>
        <button class="btn border-none shadow-none" @click="openContact">Contact</button>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          class="btn lime shadow-none"
          @click="showMenu = false"
        >
          <span>My Resume</span>
        </a>
      </div>
    </div>

    <Transition name="menu-overlay">
      <div v-if="showMenu" class="fixed inset-0 z-1 xl:hidden bg-slate-950/15">
        <Transition name="menu-container" appear>
          <div class="fixed right-3 top-4 btn menu-origin">
            <div class="flex flex-col gap-1.5 w-52">
              <NuxtLink to="/" v-slot="{ isExactActive }">
                <button
                  class="btn shadow-none w-full"
                  :class="{ rose: isExactActive }"
                  @click="showMenu = false"
                >
                  Home
                </button>
              </NuxtLink>
              <NuxtLink to="/projects" v-slot="{ isExactActive }">
                <button
                  class="btn shadow-none w-full"
                  :class="{ rose: isExactActive }"
                  @click="showMenu = false"
                >
                  Projects
                </button>
              </NuxtLink>
              <NuxtLink to="/braindump" v-slot="{ isExactActive }">
                <button
                  class="btn shadow-none w-full"
                  :class="{ rose: isExactActive }"
                  @click="showMenu = false"
                >
                  Brain Dump
                </button>
              </NuxtLink>
              <button class="btn shadow-none" @click="openContact">Contact</button>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                class="btn lime shadow-none"
                @click="showMenu = false"
              >
                <span>My Resume</span>
              </a>
            </div>
            <div class="size-10"></div>
          </div>
        </Transition>
      </div>
    </Transition>

    <ContactDialog v-model="showContact" />

    <div
      class="fixed right-6 xl:right-[max(0px,calc((100vw-1200px)/2))] bottom-6 z-30 opacity-0 invisible tranzinc-y-4 transition-all duration-200"
      id="scroll-to-top"
    >
      <button class="btn size-10" @click="scrollToTop">
        <span class="icon-[tabler--arrow-up]" />
      </button>
    </div>
  </div>
</template>

<style scoped>
@container scroll-state(scrollable: top) {
  #scroll-to-top {
    opacity: 1;
    visibility: visible;
    translate: 0;
  }
}

.menu-origin {
  transform-origin: top right;
}

.menu-overlay-enter-active,
.menu-overlay-leave-active {
  transition: opacity 200ms ease;
}

.menu-overlay-enter-from,
.menu-overlay-leave-to {
  opacity: 0;
}

.menu-container-enter-active,
.menu-container-leave-active {
  transition:
    transform 250ms cubic-bezier(0.16, 1, 0.3, 1),
    opacity 200ms ease;
}

.menu-container-enter-from,
.menu-container-leave-to {
  transform: scale(0);
  opacity: 0;
}

.menu-container-enter-to,
.menu-container-leave-from {
  transform: scale(1);
  opacity: 1;
}
</style>
