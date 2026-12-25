<script setup lang="ts">
import { computed, ref } from "vue";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Col, Row } from "@/components/ui/grid";

type SeriesKey = "direct" | "organic" | "referral";

const seriesMeta: { key: SeriesKey; label: string; color: string }[] = [
  { key: "direct", label: "Direct", color: "var(--chart-1)" },
  { key: "organic", label: "Organic", color: "var(--chart-2)" },
  { key: "referral", label: "Referral", color: "var(--chart-3)" },
];

const data = [
  { tick: "Jan", label: "January", direct: 120, organic: 90, referral: 40 },
  { tick: "Feb", label: "February", direct: 140, organic: 110, referral: 55 },
  { tick: "Mar", label: "March", direct: 130, organic: 100, referral: 48 },
  { tick: "Apr", label: "April", direct: 160, organic: 125, referral: 62 },
  { tick: "May", label: "May", direct: 150, organic: 118, referral: 58 },
  { tick: "Jun", label: "June", direct: 170, organic: 135, referral: 70 },
];

const active = ref<SeriesKey[]>(["direct", "organic", "referral"]);
const visible = computed(() => seriesMeta.filter((s) => active.value.includes(s.key)));
const max = computed(
  () =>
    Math.ceil(Math.max(...data.map((d) => visible.value.reduce((sum, s) => sum + d[s.key], 0))) / 50) * 50 || 100,
);

function toggle(key: SeriesKey) {
  const prev = active.value;
  if (prev.includes(key)) {
    // Keep at least one series in the stack.
    if (prev.length === 1) return;
    active.value = prev.filter((k) => k !== key);
  } else {
    active.value = [...prev, key];
  }
}
</script>

<template>
  <section class="px-7 py-11">
    <Row>
      <Col :span="12" :lg="10" style="margin-inline: auto">
        <Card>
          <CardHeader>
            <CardTitle>Acquisition mix</CardTitle>
            <CardDescription>Click a legend item to filter the stack</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer :style="{ '--sb-chart-aspect-ratio': 'auto', '--sb-chart-min-height': '16rem' }">
              <div class="chart-plot" role="group" aria-label="Stacked acquisition by month">
                <div class="chart-bars chart-bars-stacked" :style="{ '--chart-max': max, '--sb-chart-bar-radius': '4px' }">
                  <div class="chart-grid" />
                  <div class="chart-points" role="list">
                    <div v-for="point in data" :key="point.tick" class="chart-point" role="listitem" tabindex="0">
                      <span
                        v-for="s in visible"
                        :key="s.key"
                        class="chart-bar"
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
                            <span class="chart-tooltip-value">{{ point[s.key] }}</span>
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
                    @click="toggle(s.key)"
                  >
                    <span class="chart-legend-swatch" :style="{ backgroundColor: s.color }" />
                    {{ s.label }}
                  </button>
                </ChartLegendContent>
              </ChartLegend>
            </ChartContainer>
          </CardContent>
        </Card>
      </Col>
    </Row>
  </section>
</template>
