<script setup lang="ts">
import { ArrowLeft, ArrowRight } from "@lucide/vue";

import { Button } from "@/components/ui/button";

const links = [
  ["Projects", "Return to your active briefs and reviews."],
  ["Documentation", "Read guides for tokens, layouts, and APIs."],
  ["Service status", "Check real-time availability across regions."],
];

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <main class="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
    <section class="w-100 d-flex flex-column gap-5" style="max-width: 46rem">
      <p
        class="mb-0 fw-semibold"
        style="font-size: clamp(4.5rem, 14vw, 8.5rem); letter-spacing: -0.06em; line-height: 0.88; font-variant-numeric: tabular-nums"
      >
        404
      </p>

      <div style="max-width: 32rem">
        <h1 class="h2 mb-2" style="letter-spacing: -0.04em">This page does not exist.</h1>
        <p class="fg-3 mb-0">
          The link may have moved, expired, or never existed. Pick a destination below or return to the workspace.
        </p>
      </div>

      <div class="d-flex flex-wrap gap-2">
        <Button as="a" href="#">
          <ArrowLeft :size="15" aria-hidden="true" />
          Back to workspace
        </Button>
        <Button variant="outline" as="a" href="#">Contact support</Button>
      </div>

      <ul class="list-unstyled mb-0">
        <li v-for="[title, note] in links" :key="title" class="border-top">
          <a href="#" class="py-3 d-flex align-items-center justify-content-between gap-3 text-decoration-none fg-body">
            <div>
              <span class="fw-medium d-block">{{ title }}</span>
              <span class="fg-3 small">{{ note }}</span>
            </div>
            <ArrowRight :size="15" class="fg-3 flex-shrink-0" aria-hidden="true" />
          </a>
        </li>
      </ul>
    </section>
  </main>
</template>
