<script setup lang="ts">
import { ArrowRight } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";

const snippet = `import { Button } from "@/components/ui/button"

export function Start() {
  return (
    <Button size="lg">
      Get started
    </Button>
  )
}`;
</script>

<template>
  <section class="d-flex min-vh-100 align-items-center px-7 py-11">
    <Row :gutter="7" class="align-items-center w-100">
      <Col :span="12" :lg="6">
        <div class="d-flex flex-column align-items-start gap-4">
          <h1 class="mb-0" style="font-size: clamp(2.25rem, 4vw, 3.5rem); letter-spacing: -0.035em; line-height: 1.08; font-weight: 600">
            The promise, then the code
          </h1>
          <p class="fg-3 mb-0" style="max-width: 32rem; font-size: 1.0625rem; line-height: 1.6">
            A short sample beside the headline. Useful when the reader came to see how little they have to write.
          </p>
          <Button size="lg" class="gap-2">
            Copy the starter
            <ArrowRight />
          </Button>
        </div>
      </Col>
      <Col :span="12" :lg="6">
        <div :class="$style.window">
          <div :class="$style.bar">
            <span :class="$style.dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            hero.tsx
          </div>
          <pre :class="$style.code"><code>{{ snippet }}</code></pre>
        </div>
      </Col>
    </Row>
  </section>
</template>

<style module>
@layer custom {
  .window {
    overflow: hidden;
    color: oklch(92% 0 0deg);
    background: oklch(0.18 0.01 270);
    border: 1px solid oklch(1 0 0 / 10%);
    border-radius: calc(var(--radius) + 6px);
    box-shadow: 0 24px 48px oklch(0 0 0 / 16%);
  }

  .bar {
    display: flex;
    gap: 0.75rem;
    align-items: center;
    height: 2.25rem;
    padding-inline: 0.875rem;
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: oklch(75% 0 0deg);
    border-bottom: 1px solid oklch(1 0 0 / 8%);
  }

  .dots {
    display: flex;
    gap: 0.35rem;
  }

  .dots i {
    width: 0.5rem;
    height: 0.5rem;
    background: oklch(1 0 0 / 22%);
    border-radius: 999px;
  }

  .code {
    padding: 1.25rem 1.5rem;
    margin: 0;
    overflow: auto;
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    line-height: 1.7;
    color: oklch(92% 0 0deg);
  }
}
</style>
