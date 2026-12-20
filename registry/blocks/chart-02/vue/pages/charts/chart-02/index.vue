<script setup lang="ts">
import { TrendingUp } from "@lucide/vue";

import {
  Card,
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

const data = [
  { tick: "Mon", label: "Monday", current: 186, previous: 160 },
  { tick: "Tue", label: "Tuesday", current: 220, previous: 190 },
  { tick: "Wed", label: "Wednesday", current: 198, previous: 210 },
  { tick: "Thu", label: "Thursday", current: 250, previous: 205 },
  { tick: "Fri", label: "Friday", current: 278, previous: 230 },
  { tick: "Sat", label: "Saturday", current: 240, previous: 215 },
  { tick: "Sun", label: "Sunday", current: 210, previous: 185 },
];

const series = [
  { key: "previous" as const, label: "Last week", color: "var(--chart-2)", fillOpacity: 0.25 },
  { key: "current" as const, label: "This week", color: "var(--chart-1)", fillOpacity: 0.45 },
];

type SeriesKey = (typeof series)[number]["key"];

const max = 320;

// The area from point i to i + 1, with its neighbors for the smooth curve.
function segmentStyle(i: number, key: SeriesKey) {
  return {
    "--chart-prev": data[i - 1]?.[key],
    "--chart-from": data[i][key],
    "--chart-to": data[i + 1][key],
    "--chart-next": data[i + 2]?.[key],
  };
}
</script>

<template>
  <section class="px-7 py-11">
    <Row>
      <Col :span="12" :lg="10" style="margin-inline: auto">
        <Card>
          <CardHeader>
            <CardTitle>Weekly revenue</CardTitle>
            <CardDescription>This week against the same days last week</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer style="--sb-chart-aspect-ratio: auto; --sb-chart-min-height: 16rem">
              <div class="chart-plot" role="group" aria-label="Revenue this week versus last week">
                <div class="chart-area chart-smooth chart-gradient" :style="{ '--chart-max': max }">
                  <div class="chart-grid" />
                  <div
                    v-for="s in series"
                    :key="s.key"
                    class="chart-series"
                    :style="{ '--chart-color': s.color, '--sb-chart-fill-opacity': s.fillOpacity }"
                  >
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
                        v-for="s in series"
                        :key="s.key"
                        class="chart-dot"
                        :style="{ '--chart-value': point[s.key], '--chart-color': s.color }"
                      />
                      <span class="chart-tick" aria-hidden="true">
                        {{ point.tick }}
                      </span>
                      <ChartTooltip>
                        <ChartTooltipContent>
                          <div class="chart-tooltip-label">{{ point.label }}</div>
                          <div v-for="s in series" :key="s.key" class="chart-tooltip-item">
                            <span
                              class="chart-tooltip-indicator chart-tooltip-indicator-dot"
                              :style="{ '--chart-indicator': s.color }"
                            />
                            <span class="chart-tooltip-name">{{ s.label }}</span>
                            <span class="chart-tooltip-value">
                              ${{ point[s.key].toLocaleString("en-US") }}
                            </span>
                          </div>
                        </ChartTooltipContent>
                      </ChartTooltip>
                    </div>
                  </div>
                </div>
              </div>
              <ChartLegend>
                <ChartLegendContent>
                  <div v-for="s in series" :key="s.key" class="chart-legend-item">
                    <span class="chart-legend-swatch" :style="{ backgroundColor: s.color }" />
                    {{ s.label }}
                  </div>
                </ChartLegendContent>
              </ChartLegend>
            </ChartContainer>
          </CardContent>
          <CardFooter class="d-flex flex-column align-items-start gap-1 small">
            <div class="d-flex align-items-center gap-2 fw-medium">
              Up 12% week over week
              <TrendingUp :size="16" aria-hidden="true" />
            </div>
            <div class="fg-3">Friday remains the peak for both periods</div>
          </CardFooter>
        </Card>
      </Col>
    </Row>
  </section>
</template>
