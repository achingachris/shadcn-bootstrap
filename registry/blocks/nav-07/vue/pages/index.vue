<script setup lang="ts">
import SiteHeader from "@/components/SiteHeader.vue";
</script>

<template>
  <div class="d-flex min-vh-100 flex-column">
    <SiteHeader />
    <section :class="$style.hero">
      <h1 class="h2 mb-2" style="color: white">Work that stays quiet</h1>
      <p class="mb-0" style="max-width: 28rem">
        The bar is clear over the hero. Scroll, and it picks up the page background.
      </p>
    </section>
    <main class="d-flex flex-column gap-3 p-7" style="min-height: 80vh">
      <h2 class="h4 mb-0">After the fold</h2>
      <p class="fg-3 mb-0" style="max-width: 36rem">
        Keep scrolling. The links stay readable once the hero has left the screen.
      </p>
      <div class="bg-1 rounded-7 flex-grow-1" />
    </main>
  </div>
</template>

<style module>
@layer custom {
  .hero {
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    min-height: 28rem;
    padding: 6rem 1.5rem 3rem;
    color: white;
    background:
      linear-gradient(180deg, rgb(0 0 0 / 15%), rgb(0 0 0 / 55%)),
      linear-gradient(145deg, oklch(0.42 0.11 255), oklch(0.25 0.06 280));
  }

  .hero :global(h1),
  .hero :global(p) {
    color: white;
  }
}
</style>
