<script lang="ts">
// Module scope, as in the React page: the offer ends at the same time however often the page mounts.
const CODE = "SPRING20";
const END_AT = Date.now() + 1000 * 60 * 60 * 18 + 1000 * 60 * 42;

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function remaining(endAt: number) {
  const ms = Math.max(0, endAt - Date.now());
  const total = Math.floor(ms / 1000);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return { hours, minutes, seconds, done: ms === 0 };
}
</script>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { Check, Copy } from "@lucide/vue";

import { Button } from "@/components/ui/button";

const time = ref(remaining(END_AT));
const copied = ref(false);

const parts = computed(() => [
  { label: "hrs", value: time.value.hours },
  { label: "min", value: time.value.minutes },
  { label: "sec", value: time.value.seconds },
]);

let interval: number | undefined;

onMounted(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;
  interval = window.setInterval(() => (time.value = remaining(END_AT)), 1000);
});

onBeforeUnmount(() => window.clearInterval(interval));

async function copyCode() {
  try {
    await navigator.clipboard.writeText(CODE);
    copied.value = true;
    window.setTimeout(() => (copied.value = false), 1500);
  } catch {
    copied.value = false;
  }
}
</script>

<template>
  <section
    class="px-4 py-5 md:px-7 d-flex flex-wrap align-items-center justify-content-between gap-4 border-bottom"
    style="background: var(--foreground); color: var(--background)"
    aria-live="polite"
  >
    <div class="d-flex flex-column gap-1">
      <p class="small mb-0 text-uppercase" style="letter-spacing: 0.08em; color: inherit; opacity: 0.7">Limited offer</p>
      <h1 class="h4 mb-0" style="letter-spacing: -0.03em; color: inherit">20% off with code {{ CODE }}</h1>
      <p class="mb-0 small" style="color: inherit; opacity: 0.8">
        {{ time.done ? "This offer has ended." : "Applies to full-price styles until the timer ends." }}
      </p>
    </div>

    <div class="d-flex flex-wrap align-items-center gap-3">
      <div
        class="d-flex gap-2"
        style="font-variant-numeric: tabular-nums; letter-spacing: -0.02em"
        :aria-label="`${time.hours} hours, ${time.minutes} minutes, ${time.seconds} seconds remaining`"
      >
        <div v-for="part in parts" :key="part.label" class="text-center" style="min-width: 3rem">
          <div class="fs-xl fw-semibold" style="color: inherit">{{ pad(part.value) }}</div>
          <div class="small text-uppercase" style="color: inherit; opacity: 0.65">{{ part.label }}</div>
        </div>
      </div>
      <Button
        type="button"
        size="sm"
        :disabled="time.done"
        :style="{
          '--bs-btn-color': 'var(--foreground)',
          '--bs-btn-bg': 'var(--background)',
          '--bs-btn-border-color': 'var(--background)',
          '--bs-btn-hover-color': 'var(--background)',
          '--bs-btn-hover-bg': 'transparent',
          '--bs-btn-hover-border-color': 'var(--background)',
          '--bs-btn-disabled-color': 'var(--foreground)',
          '--bs-btn-disabled-bg': 'var(--background)',
          '--bs-btn-disabled-border-color': 'var(--background)',
          opacity: time.done ? 0.5 : 1,
        }"
        @click="copyCode"
      >
        <Check v-if="copied" :size="14" aria-hidden="true" />
        <Copy v-else :size="14" aria-hidden="true" />
        {{ copied ? "Copied" : "Copy code" }}
      </Button>
    </div>
  </section>
</template>
