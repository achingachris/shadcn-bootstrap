<script setup lang="ts">
import { ArrowRight } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";

const stats = [
  { label: "Open", value: "12" },
  { label: "In review", value: "4" },
  { label: "Shipped", value: "28" },
];
</script>

<template>
  <section class="d-flex min-vh-100 flex-column align-items-center justify-content-center gap-5 px-7 py-11 text-center">
    <div class="d-flex flex-column align-items-center gap-4" style="max-width: 40rem">
      <Badge variant="outline">The product, first</Badge>
      <h1 class="mb-0" style="font-size: clamp(2.25rem, 5vw, 3.75rem); letter-spacing: -0.04em; line-height: 1.05; font-weight: 600">
        Show the app before you explain it
      </h1>
      <p class="fg-3 mb-0" style="font-size: 1.0625rem; line-height: 1.6">
        A framed screenshot under the claim. Replace the frame with a real capture when you have one.
      </p>
      <div class="d-flex flex-wrap justify-content-center gap-2">
        <Button size="lg" class="gap-2">
          Open the app
          <ArrowRight />
        </Button>
        <Button size="lg" variant="outline">Watch a tour</Button>
      </div>
    </div>
    <div :class="$style.window" style="width: min(100%, 44rem); text-align: start">
      <div :class="$style.chrome">
        <span :class="$style.dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span :class="$style.url">app.acme.com/overview</span>
      </div>
      <div class="d-flex flex-column gap-4 p-4">
        <div class="d-flex align-items-center justify-content-between gap-3">
          <div>
            <p class="fw-medium mb-0">Website redesign</p>
            <p class="fg-3 small mb-0">Updated this morning by Amina</p>
          </div>
          <Badge variant="secondary">On track</Badge>
        </div>
        <Row :gutter="3">
          <Col v-for="stat in stats" :key="stat.label" :span="4">
            <div class="rounded-6 border p-3">
              <p class="fg-3 small mb-1">{{ stat.label }}</p>
              <p class="h4 mb-0">{{ stat.value }}</p>
            </div>
          </Col>
        </Row>
        <div class="bg-1 rounded-6" style="height: 7rem" />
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
    box-shadow: 0 24px 48px oklch(0 0 0 / 8%);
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
    width: 0.55rem;
    height: 0.55rem;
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
