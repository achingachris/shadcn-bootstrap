<script setup lang="ts">
import { ArrowRight } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";
</script>

<template>
  <section :class="$style.hero">
    <Image fluid src="/placeholder.svg" alt="" />
    <div class="d-flex flex-column align-items-start gap-4 p-7" style="max-width: 40rem">
      <p class="mb-0 small" style="color: rgb(255 255 255 / 75%)">Field notes, issue 12</p>
      <h1
        class="mb-0"
        style="color: white; font-size: clamp(2.5rem, 6vw, 4.25rem); letter-spacing: -0.04em; line-height: 1.02; font-weight: 600"
      >
        A photograph, and the words on top of it
      </h1>
      <p class="mb-0" style="color: rgb(255 255 255 / 82%); max-width: 32rem; font-size: 1.0625rem; line-height: 1.6">
        Swap the image for your own. The type stays at the bottom, over a gradient, so it reads on a light or a dark picture.
      </p>
      <Button size="lg" class="gap-2">
        Read the story
        <ArrowRight />
      </Button>
    </div>
  </section>
</template>

<style module>
@layer custom {
  .hero {
    position: relative;
    display: flex;
    align-items: flex-end;
    min-height: 100vh;
    overflow: hidden;
    isolation: isolate;
  }

  .hero img {
    position: absolute;
    inset: 0;
    z-index: -2;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .hero::after {
    position: absolute;
    inset: 0;
    z-index: -1;
    content: "";
    background: linear-gradient(to top, oklch(0.15 0.02 270 / 94%) 0%, oklch(0.15 0.02 270 / 78%) 42%, oklch(0.15 0.02 270 / 18%) 100%);
  }
}
</style>
