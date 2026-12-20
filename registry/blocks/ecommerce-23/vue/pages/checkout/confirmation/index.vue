<script setup lang="ts">
import { Check } from "@lucide/vue";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const nextSteps = [
  "Watch for a confirmation email at amina@example.com",
  "We pack the order within one business day",
  "Tracking appears here once the carrier scans the parcel",
];

// Links are plain <a> so the block runs anywhere Vue does; with vue-router, swap them for RouterLink (NuxtLink in Nuxt).
</script>

<template>
  <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 36rem">
    <div class="d-flex align-items-center gap-3">
      <span
        class="d-inline-flex align-items-center justify-content-center border rounded-circle"
        style="inline-size: 2.5rem; block-size: 2.5rem"
        aria-hidden="true"
      >
        <Check :size="18" />
      </span>
      <div>
        <p class="fg-3 small mb-0">Order #ACM-48291</p>
        <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Thank you, Amina</h1>
      </div>
    </div>

    <p class="mb-0">Your payment went through. We are preparing the shipment to Nairobi.</p>

    <div class="border p-4 d-flex flex-column gap-3">
      <h2 class="h6 mb-0">What happens next</h2>
      <ol class="mb-0 ps-3 d-flex flex-column gap-2">
        <li v-for="step in nextSteps" :key="step">{{ step }}</li>
      </ol>
    </div>

    <Separator />

    <div class="d-flex flex-wrap gap-2">
      <Button as="a" href="#">View order</Button>
      <Button as="a" href="#" variant="outline">Continue shopping</Button>
    </div>
  </main>
</template>
