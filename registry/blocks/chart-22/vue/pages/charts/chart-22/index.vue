<script setup lang="ts">
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";

const weeks = 53;
const days = 7;
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const colors = [
  "color-mix(in oklab, var(--chart-1) 10%, var(--muted))",
  "color-mix(in oklab, var(--chart-1) 35%, transparent)",
  "color-mix(in oklab, var(--chart-1) 55%, transparent)",
  "color-mix(in oklab, var(--chart-1) 75%, transparent)",
  "var(--chart-1)",
];

function level(week: number, day: number) {
  const n = (week * 7 + day) * 17;
  if (n % 11 === 0) return 0;
  return n % 5;
}

const cells = Array.from({ length: weeks * days }, (_, i) => {
  const week = Math.floor(i / days);
  const day = i % days;
  return { week, day, level: level(week, day), key: `${week}-${day}` };
});
</script>

<template>
  <section class="px-7 py-11">
    <Row>
      <Col :span="12" style="margin-inline: auto">
        <Card>
          <CardHeader>
            <CardTitle>Contributions</CardTitle>
            <CardDescription>1,284 activities in the last year</CardDescription>
          </CardHeader>
          <CardContent>
            <div :class="$style.wrap">
              <div :class="$style.months" aria-hidden="true">
                <span v-for="m in months" :key="m" :class="$style.month">{{ m }}</span>
              </div>
              <div :class="$style.graph" role="img" aria-label="Contribution graph for the past year">
                <button
                  v-for="c in cells"
                  :key="c.key"
                  type="button"
                  :class="$style.cell"
                  :style="{ background: colors[c.level] }"
                  :title="`Week ${c.week + 1}, day ${c.day + 1}: level ${c.level}`"
                  :aria-label="`Week ${c.week + 1}, weekday ${c.day + 1}, intensity ${c.level} of 4`"
                />
              </div>
            </div>
            <div :class="$style.legend">
              Less
              <span v-for="(c, i) in colors" :key="i" :class="$style.swatch" :style="{ background: c }" />
              More
            </div>
          </CardContent>
        </Card>
      </Col>
    </Row>
  </section>
</template>

<style module>
@layer custom {
  .wrap {
    overflow-x: auto;
  }

  .graph {
    display: grid;
    grid-auto-flow: column;
    grid-template-rows: repeat(7, 0.7rem);
    grid-auto-columns: 0.7rem;
    gap: 0.2rem;
    width: max-content;
  }

  .cell {
    width: 0.7rem;
    height: 0.7rem;
    border-radius: 0.125rem;
    border: 0;
    padding: 0;
  }

  .cell:focus-visible {
    outline: 2px solid var(--ring);
    outline-offset: 1px;
  }

  .months {
    display: flex;
    gap: 0;
    margin-block-end: 0.35rem;
    font-size: 0.7rem;
    color: var(--bs-secondary-color, var(--muted-foreground));
    width: max-content;
  }

  .month {
    width: calc(4 * 0.9rem);
  }

  .legend {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    margin-block-start: 0.85rem;
    font-size: 0.75rem;
    color: var(--bs-secondary-color, var(--muted-foreground));
  }

  .swatch {
    width: 0.7rem;
    height: 0.7rem;
    border-radius: 0.125rem;
  }
}
</style>
