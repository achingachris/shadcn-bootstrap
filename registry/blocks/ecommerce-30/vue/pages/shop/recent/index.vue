<script setup lang="ts">
import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";

const recent = [
  { id: "1", name: "Merino crew", price: "$86" },
  { id: "2", name: "Wide canvas pant", price: "$98" },
  { id: "3", name: "Boxy linen shirt", price: "$128" },
  { id: "4", name: "Wool scarf", price: "$64" },
  { id: "5", name: "Canvas tote", price: "$42" },
  { id: "6", name: "Cap toe oxford", price: "$210" },
];

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <section class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 72rem">
    <header class="d-flex flex-wrap align-items-end justify-content-between gap-2">
      <div>
        <p class="fg-3 small mb-1">Browsing</p>
        <h1 class="h4 mb-0" style="letter-spacing: -0.03em">Recently viewed</h1>
      </div>
      <Button as="a" href="#" variant="link" size="sm" class="px-0">Clear history</Button>
    </header>

    <div :class="$style.scroller" role="list">
      <article v-for="item in recent" :key="item.id" :class="$style.card" role="listitem">
        <a href="#" class="text-decoration-none d-flex flex-column gap-2" style="color: inherit">
          <div class="ratio-1x1 position-relative overflow-hidden d-block border">
            <Image src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
          </div>
          <div>
            <p class="mb-0 small fw-medium text-truncate">{{ item.name }}</p>
            <p class="mb-0 small" style="font-variant-numeric: tabular-nums">{{ item.price }}</p>
          </div>
        </a>
      </article>
    </div>
  </section>
</template>

<style module>
@layer custom {
  .scroller {
    display: flex;
    gap: 1rem;
    overflow-x: auto;
    padding-block-end: 0.5rem;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
  }

  .card {
    flex: 0 0 10.5rem;
    scroll-snap-align: start;
  }

  @media (prefers-reduced-motion: reduce) {
    .scroller {
      scroll-snap-type: none;
    }
  }
}
</style>
