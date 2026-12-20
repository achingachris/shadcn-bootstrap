<script setup lang="ts">
import { computed, ref } from "vue";
import { ChevronLeft, ChevronRight } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";

const slides = [
  { id: "1", caption: "Entrance hall after the remodel" },
  { id: "2", caption: "Reading nook under the stair" },
  { id: "3", caption: "Kitchen island from the garden door" },
  { id: "4", caption: "Studio loft with north light" },
  { id: "5", caption: "Courtyard at blue hour" },
];

const index = ref(0);
const current = computed(() => slides[index.value]!);
const total = slides.length;

function go(next: number) {
  index.value = (next + total) % total;
}
</script>

<template>
  <section class="px-7 py-11">
    <div class="mx-auto d-flex flex-column gap-4" style="max-width: 48rem">
      <header class="d-flex align-items-end justify-content-between gap-3">
        <div>
          <h1 class="h2 mb-1" style="letter-spacing: -0.03em">Project stills</h1>
          <p class="fg-3 mb-0">{{ current.caption }}</p>
        </div>
        <p class="fg-3 small mb-0 font-tabular-nums" aria-live="polite">{{ index + 1 }} / {{ total }}</p>
      </header>

      <div :class="$style.stage">
        <Image fluid src="/placeholder.svg" :alt="current.caption" />
      </div>

      <div class="d-flex align-items-center justify-content-between gap-3">
        <Button type="button" variant="outline" size="icon" aria-label="Previous slide" @click="go(index - 1)">
          <ChevronLeft aria-hidden="true" />
        </Button>
        <div :class="$style.thumbs" role="tablist" aria-label="Slide thumbnails">
          <button
            v-for="(slide, slideIndex) in slides"
            :key="slide.id"
            type="button"
            :class="$style.thumb"
            role="tab"
            :aria-current="slideIndex === index ? 'true' : undefined"
            :aria-label="`Show slide ${slideIndex + 1}: ${slide.caption}`"
            @click="index = slideIndex"
          >
            <Image fluid src="/placeholder.svg" alt="" />
          </button>
        </div>
        <Button type="button" variant="outline" size="icon" aria-label="Next slide" @click="go(index + 1)">
          <ChevronRight aria-hidden="true" />
        </Button>
      </div>
    </div>
  </section>
</template>

<style module>
@layer custom {
  .stage {
    position: relative;
    overflow: hidden;
    border: 1px solid var(--border);
    background: var(--background);
  }

  .stage img {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
  }

  .thumbs {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 0.5rem;
  }

  .thumb {
    padding: 0;
    border: 1px solid var(--border);
    background: transparent;
    cursor: pointer;
  }

  .thumb img {
    display: block;
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
    opacity: 0.7;
  }

  .thumb[aria-current="true"] {
    outline: 2px solid var(--foreground);
    outline-offset: 2px;
  }

  .thumb[aria-current="true"] img,
  .thumb:hover img,
  .thumb:focus-visible img {
    opacity: 1;
  }

  @media (prefers-reduced-motion: no-preference) {
    .thumb img {
      transition: opacity 150ms ease;
    }
  }
}
</style>
