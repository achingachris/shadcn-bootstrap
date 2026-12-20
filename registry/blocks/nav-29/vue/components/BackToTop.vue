<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { ArrowUp } from "@lucide/vue";

import { Button } from "@/components/ui/button";

const sections = ["Start", "Middle", "Further down", "The end"];

const visible = ref(false);

function onScroll() {
  visible.value = window.scrollY > 240;
}

onMounted(() => {
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
});
onBeforeUnmount(() => window.removeEventListener("scroll", onScroll));

function toTop() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}
</script>

<template>
  <div>
    <section v-for="title in sections" :key="title" class="d-flex flex-column gap-3 p-7" style="min-height: 70vh">
      <h1 class="h3 mb-0">{{ title }}</h1>
      <p class="fg-3 mb-0" style="max-width: 36rem">
        Scroll down. A button appears at the end of the screen and returns you to the top.
      </p>
      <div class="bg-1 rounded-7 flex-grow-1" />
    </section>
    <Button
      v-if="visible"
      type="button"
      size="icon-lg"
      class="position-fixed end-0 bottom-0 m-4 z-3 rounded-circle shadow-sm"
      aria-label="Back to top"
      @click="toTop"
    >
      <ArrowUp />
    </Button>
  </div>
</template>
