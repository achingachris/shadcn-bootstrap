<script setup lang="ts">
import { Badge } from "@/components/ui/badge";

const stats = [
  ["Open", "12"],
  ["In review", "4"],
  ["Shipped", "28"],
];
</script>

<template>
  <section class="d-flex flex-column gap-4 px-7 py-11">
    <div class="d-flex flex-wrap align-items-end justify-content-between gap-3">
      <h2 class="mb-0" style="letter-spacing: -0.03em">The project, before the explanation</h2>
      <p class="fg-3 mb-0" style="max-width: 18rem">
        Website redesign is on track. Twelve open, four in review, twenty-eight shipped.
      </p>
    </div>
    <div :class="$style.window">
      <div :class="$style.chrome">
        <span :class="$style.dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span :class="$style.url">app.acme.com/overview</span>
      </div>
      <div class="d-flex flex-column gap-4 p-4 lg:p-5">
        <div class="d-flex align-items-center justify-content-between gap-3">
          <p class="mb-0 h4">Website redesign</p>
          <Badge variant="secondary">On track</Badge>
        </div>
        <div class="d-grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div v-for="[label, value] in stats" :key="label">
            <p class="fg-3 small mb-1">{{ label }}</p>
            <p class="mb-0 fw-semibold" style="font-size: 2.5rem; letter-spacing: -0.04em; line-height: 1">
              {{ value }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style module>
@layer custom {
  .window {
    overflow: hidden;
    background: var(--background);
    border: 1px solid var(--border);
    border-radius: calc(var(--radius) + 6px);
  }

  .chrome {
    display: flex;
    gap: 0.5rem;
    align-items: center;
    height: 2.5rem;
    padding-inline: 0.875rem;
    background: var(--muted);
    border-bottom: 1px solid var(--border);
  }

  .dots {
    display: flex;
    gap: 0.35rem;
  }

  .dots i {
    width: 0.5rem;
    height: 0.5rem;
    background: var(--border);
    border-radius: 999px;
  }

  .url {
    flex: 1;
    padding: 0.15rem 0.6rem;
    font-size: 0.75rem;
    color: var(--muted-foreground);
    text-align: center;
    background: var(--background);
    border-radius: 999px;
  }
}
</style>
