<script setup lang="ts">
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const hours = Array.from({ length: 24 }, (_, i) => i);

// Deterministic fake intensity 0-4
function intensity(day: number, hour: number) {
  const work = day < 5;
  if (hour < 7 || hour > 21) return hour % 5 === 0 ? 1 : 0;
  if (work && hour >= 9 && hour <= 17) return 2 + ((day + hour) % 3);
  if (!work && hour >= 11 && hour <= 18) return 1 + ((day + hour) % 3);
  return (day + hour) % 3;
}

const colors = [
  "color-mix(in oklab, var(--chart-1) 12%, var(--muted))",
  "color-mix(in oklab, var(--chart-1) 35%, transparent)",
  "color-mix(in oklab, var(--chart-1) 55%, transparent)",
  "color-mix(in oklab, var(--chart-1) 75%, transparent)",
  "var(--chart-1)",
];
</script>

<template>
  <section class="px-7 py-11">
    <Row>
      <Col :span="12" style="margin-inline: auto">
        <Card>
          <CardHeader>
            <CardTitle>Active hours</CardTitle>
            <CardDescription>Sessions by weekday and hour of day</CardDescription>
          </CardHeader>
          <CardContent class="overflow-x-auto">
            <div :class="$style.grid" role="grid" aria-label="Activity heatmap by weekday and hour">
              <div v-for="(day, di) in days" :key="day" role="row" style="display: contents">
                <span :class="$style.day">{{ day }}</span>
                <button
                  v-for="hour in hours"
                  :key="`${day}-${hour}`"
                  type="button"
                  :class="$style.cell"
                  :style="{ background: colors[intensity(di, hour)] }"
                  :title="`${day} ${hour}:00 · level ${intensity(di, hour)}`"
                  :aria-label="`${day} at ${hour}:00, intensity ${intensity(di, hour)} of 4`"
                />
              </div>
            </div>
            <div :class="$style.hours" aria-hidden="true">
              <span />
              <span v-for="h in hours" :key="h">{{ h % 3 === 0 ? h : "" }}</span>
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
  .grid {
    display: grid;
    grid-template-columns: 2.5rem repeat(24, minmax(0, 1fr));
    gap: 0.2rem;
    align-items: center;
  }

  .day {
    font-size: 0.7rem;
    color: var(--bs-secondary-color, var(--muted-foreground));
  }

  .cell {
    aspect-ratio: 1;
    border-radius: 0.15rem;
    border: 0;
    padding: 0;
    min-width: 0;
  }

  .cell:focus-visible {
    outline: 2px solid var(--ring);
    outline-offset: 1px;
  }

  .hours {
    display: grid;
    grid-template-columns: 2.5rem repeat(24, minmax(0, 1fr));
    gap: 0.2rem;
    margin-block-start: 0.35rem;
    font-size: 0.65rem;
    color: var(--bs-secondary-color, var(--muted-foreground));
    text-align: center;
  }

  .legend {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    margin-block-start: 1rem;
    font-size: 0.75rem;
    color: var(--bs-secondary-color, var(--muted-foreground));
  }

  .swatch {
    width: 0.75rem;
    height: 0.75rem;
    border-radius: 0.15rem;
  }
}
</style>
