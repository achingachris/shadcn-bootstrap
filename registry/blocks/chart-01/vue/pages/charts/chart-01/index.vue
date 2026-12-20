<script setup lang="ts">
import { computed, ref } from "vue";
import { TrendingUp } from "@lucide/vue";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Col, Row } from "@/components/ui/grid";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const ranges = {
  "7d": { label: "7 days", points: [
    { tick: "Mon", desktop: 142, mobile: 98, label: "Monday" },
    { tick: "Tue", desktop: 168, mobile: 120, label: "Tuesday" },
    { tick: "Wed", desktop: 155, mobile: 110, label: "Wednesday" },
    { tick: "Thu", desktop: 190, mobile: 145, label: "Thursday" },
    { tick: "Fri", desktop: 210, mobile: 160, label: "Friday" },
    { tick: "Sat", desktop: 130, mobile: 180, label: "Saturday" },
    { tick: "Sun", desktop: 118, mobile: 170, label: "Sunday" },
  ]},
  "30d": { label: "30 days", points: [
    { tick: "W1", desktop: 820, mobile: 640, label: "Week 1" },
    { tick: "W2", desktop: 910, mobile: 700, label: "Week 2" },
    { tick: "W3", desktop: 860, mobile: 680, label: "Week 3" },
    { tick: "W4", desktop: 980, mobile: 760, label: "Week 4" },
  ]},
  "90d": { label: "90 days", points: [
    { tick: "Jan", desktop: 186, mobile: 80, label: "January" },
    { tick: "Feb", desktop: 305, mobile: 200, label: "February" },
    { tick: "Mar", desktop: 237, mobile: 120, label: "March" },
    { tick: "Apr", desktop: 273, mobile: 190, label: "April" },
    { tick: "May", desktop: 209, mobile: 130, label: "May" },
    { tick: "Jun", desktop: 214, mobile: 140, label: "June" },
  ]},
} as const;

type Range = keyof typeof ranges;
type SeriesKey = "desktop" | "mobile";

const seriesMeta: { key: SeriesKey; label: string; color: string }[] = [
  { key: "desktop", label: "Desktop", color: "var(--chart-1)" },
  { key: "mobile", label: "Mobile", color: "var(--chart-2)" },
];

const range = ref<Range>("90d");
const active = ref<SeriesKey[]>(["desktop", "mobile"]);
const data = computed(() => ranges[range.value].points);
const visible = computed(() => seriesMeta.filter((s) => active.value.includes(s.key)));
const max = computed(
  () => Math.ceil(Math.max(...data.value.flatMap((p) => visible.value.map((s) => p[s.key]))) * 1.1 / 50) * 50 || 100,
);

function setRange(value: unknown) {
  if (typeof value === "string" && value in ranges) range.value = value as Range;
}

function toggleSeries(key: SeriesKey) {
  const prev = active.value;
  if (prev.includes(key)) {
    if (prev.length === 1) return;
    active.value = prev.filter((k) => k !== key);
  } else {
    active.value = [...prev, key];
  }
}

// The line from point i to i + 1, with its neighbors for the smooth curve.
function segmentStyle(i: number, key: SeriesKey) {
  const points = data.value;
  return {
    "--chart-prev": points[i - 1]?.[key],
    "--chart-from": points[i][key],
    "--chart-to": points[i + 1][key],
    "--chart-next": points[i + 2]?.[key],
  };
}
</script>

<template>
  <section class="px-7 py-11">
    <Row>
      <Col :span="12" :lg="10" style="margin-inline: auto">
        <Card>
          <CardHeader>
            <CardTitle>Traffic by channel</CardTitle>
            <CardDescription>Sessions for the selected range</CardDescription>
            <CardAction>
              <ToggleGroup type="single" :model-value="range" variant="outline" :spacing="0" @update:model-value="setRange">
                <ToggleGroupItem value="7d">7d</ToggleGroupItem>
                <ToggleGroupItem value="30d">30d</ToggleGroupItem>
                <ToggleGroupItem value="90d">90d</ToggleGroupItem>
              </ToggleGroup>
            </CardAction>
          </CardHeader>
          <CardContent>
            <ChartContainer style="--sb-chart-aspect-ratio: auto; --sb-chart-min-height: 16rem">
              <div class="chart-plot" role="group" :aria-label="`Desktop and mobile sessions, ${ranges[range].label}`">
                <div class="chart-line chart-smooth" :style="{ '--chart-max': max }">
                  <div class="chart-grid" />
                  <div v-for="s in visible" :key="s.key" class="chart-series" :style="{ '--chart-color': s.color }">
                    <span
                      v-for="(_, i) in data.slice(1)"
                      :key="i"
                      class="chart-segment"
                      :style="segmentStyle(i, s.key)"
                    />
                  </div>
                  <div class="chart-points" role="list">
                    <div v-for="point in data" :key="point.label" class="chart-point" role="listitem" tabindex="0">
                      <span
                        v-for="s in visible"
                        :key="s.key"
                        class="chart-dot"
                        :style="{ '--chart-value': point[s.key], '--chart-color': s.color }"
                      />
                      <span class="chart-tick" aria-hidden="true">{{ point.tick }}</span>
                      <ChartTooltip>
                        <ChartTooltipContent>
                          <div class="chart-tooltip-label">{{ point.label }}</div>
                          <div v-for="s in visible" :key="s.key" class="chart-tooltip-item">
                            <span
                              class="chart-tooltip-indicator chart-tooltip-indicator-dot"
                              :style="{ '--chart-indicator': s.color }"
                            />
                            <span class="chart-tooltip-name">{{ s.label }}</span>
                            <span class="chart-tooltip-value">{{ point[s.key].toLocaleString("en-US") }}</span>
                          </div>
                        </ChartTooltipContent>
                      </ChartTooltip>
                    </div>
                  </div>
                </div>
              </div>
              <ChartLegend>
                <ChartLegendContent>
                  <button
                    v-for="s in seriesMeta"
                    :key="s.key"
                    type="button"
                    class="chart-legend-item border-0 bg-transparent p-0"
                    :aria-pressed="active.includes(s.key)"
                    :style="{ opacity: active.includes(s.key) ? 1 : 0.4 }"
                    @click="toggleSeries(s.key)"
                  >
                    <span class="chart-legend-swatch" :style="{ backgroundColor: s.color }" />
                    {{ s.label }}
                  </button>
                </ChartLegendContent>
              </ChartLegend>
            </ChartContainer>
          </CardContent>
          <CardFooter class="d-flex flex-column align-items-start gap-1 small">
            <div class="d-flex align-items-center gap-2 fw-medium">
              Up 5.2% vs prior range
              <TrendingUp :size="16" aria-hidden="true" />
            </div>
            <div class="fg-3">Toggle a series in the legend to hide it</div>
          </CardFooter>
        </Card>
      </Col>
    </Row>
  </section>
</template>
