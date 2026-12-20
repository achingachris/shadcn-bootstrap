<script setup lang="ts">
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";

const points = [
  { name: "A", x: 22, y: 35 },
  { name: "B", x: 28, y: 48 },
  { name: "C", x: 35, y: 40 },
  { name: "D", x: 42, y: 62 },
  { name: "E", x: 48, y: 55 },
  { name: "F", x: 55, y: 70 },
  { name: "G", x: 62, y: 58 },
  { name: "H", x: 70, y: 78 },
  { name: "I", x: 78, y: 72 },
  { name: "J", x: 85, y: 88 },
  { name: "K", x: 30, y: 72 },
  { name: "L", x: 68, y: 32 },
];

const midX = 50;
const midY = 50;
// Simple trend: y ≈ 0.8x + 15
const trend = { x1: 10, y1: 23, x2: 90, y2: 87 };
</script>

<template>
  <section class="px-7 py-11">
    <Row>
      <Col :span="12" :lg="9" style="margin-inline: auto">
        <Card>
          <CardHeader>
            <CardTitle>Effort vs impact</CardTitle>
            <CardDescription>Initiatives plotted with a fitted trend</CardDescription>
          </CardHeader>
          <CardContent>
            <div :class="$style.plot" role="img" aria-label="Scatter plot of effort versus impact with trend line">
              <span :class="[$style.quad, $style.tl]">High impact · low effort</span>
              <span :class="[$style.quad, $style.tr]">High impact · high effort</span>
              <span :class="[$style.quad, $style.bl]">Low impact · low effort</span>
              <span :class="[$style.quad, $style.br]">Low impact · high effort</span>
              <svg :class="$style.trend" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <line :x1="trend.x1" :y1="100 - trend.y1" :x2="trend.x2" :y2="100 - trend.y2" />
              </svg>
              <button
                v-for="p in points"
                :key="p.name"
                type="button"
                :class="[$style.point, 'border-0 p-0']"
                :style="{ insetInlineStart: `${p.x}%`, insetBlockEnd: `${p.y}%` }"
                :title="`${p.name}: effort ${p.x}, impact ${p.y}`"
                :aria-label="`${p.name}, effort ${p.x}, impact ${p.y}`"
              />
            </div>
            <div :class="$style.axis">
              <span>Effort →</span>
              <span>Mid {{ midX }}/{{ midY }}</span>
              <span>Impact ↑</span>
            </div>
          </CardContent>
        </Card>
      </Col>
    </Row>
  </section>
</template>

<style module>
@layer custom {
  .plot {
    position: relative;
    height: 18rem;
    border: 1px solid var(--border);
    border-radius: var(--bs-border-radius, 0.5rem);
    background:
      linear-gradient(to right, transparent calc(50% - 0.5px), color-mix(in oklab, var(--border) 80%, transparent) 50%, transparent calc(50% + 0.5px)),
      linear-gradient(to top, transparent calc(50% - 0.5px), color-mix(in oklab, var(--border) 80%, transparent) 50%, transparent calc(50% + 0.5px));
  }

  .quad {
    position: absolute;
    font-size: 0.75rem;
    color: var(--bs-secondary-color, var(--muted-foreground));
    pointer-events: none;
  }

  .tl {
    inset-block-start: 0.75rem;
    inset-inline-start: 0.75rem;
  }

  .tr {
    inset-block-start: 0.75rem;
    inset-inline-end: 0.75rem;
  }

  .bl {
    inset-block-end: 0.75rem;
    inset-inline-start: 0.75rem;
  }

  .br {
    inset-block-end: 0.75rem;
    inset-inline-end: 0.75rem;
  }

  .point {
    position: absolute;
    width: 0.65rem;
    height: 0.65rem;
    border-radius: 999px;
    background: var(--chart-1);
    translate: -50% 50%;
  }

  .point:focus-visible {
    outline: 2px solid var(--ring);
    outline-offset: 2px;
  }

  .trend {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }

  .trend line {
    stroke: var(--chart-3);
    stroke-width: 1.5;
    stroke-dasharray: 4 4;
  }

  .axis {
    display: flex;
    justify-content: space-between;
    margin-block-start: 0.5rem;
    font-size: 0.75rem;
    color: var(--bs-secondary-color, var(--muted-foreground));
  }
}
</style>
