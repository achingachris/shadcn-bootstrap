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

const raw = [
  { key: "chrome", name: "Chrome", value: 275, color: "var(--chart-1)" },
  { key: "safari", name: "Safari", value: 200, color: "var(--chart-2)" },
  { key: "firefox", name: "Firefox", value: 187, color: "var(--chart-3)" },
  { key: "edge", name: "Edge", value: 173, color: "var(--chart-4)" },
  { key: "other", name: "Other", value: 90, color: "var(--chart-5)" },
];

const total = raw.reduce((sum, d) => sum + d.value, 0);
const slices = raw.reduce<
  { key: string; name: string; value: number; color: string; from: number; to: number }[]
>((acc, item) => {
  const from = acc.length ? acc[acc.length - 1].to : 0;
  acc.push({ ...item, from, to: from + item.value });
  return acc;
}, []);

const selected = ref(slices[0].key);
const active = computed(() => slices.find((s) => s.key === selected.value) ?? slices[0]);
</script>

<template>
  <section class="px-7 py-11">
    <Row>
      <Col :span="12" :lg="8" style="margin-inline: auto">
        <Card>
          <CardHeader>
            <CardTitle>Visitors by browser</CardTitle>
            <CardDescription>Select a segment to focus the center total</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer style="--sb-chart-polar-size: 16rem">
              <div class="chart-plot" role="group" aria-label="Donut chart of visitors by browser">
                <div
                  class="chart-pie"
                  :style="{ '--chart-max': total, '--sb-chart-sector-gap': '5px', '--sb-chart-active-offset': '0.04' }"
                >
                  <div class="chart-points" role="list">
                    <div
                      v-for="s in slices"
                      :key="s.key"
                      class="chart-point"
                      role="listitem"
                      :data-chart-active="selected === s.key ? '1' : undefined"
                      :style="{
                        '--chart-from': s.from || undefined,
                        '--chart-to': s.to,
                        '--chart-inner': 0.48,
                        '--chart-color': s.color,
                      }"
                    >
                      <span
                        :class="['chart-sector', selected === s.key && 'active']"
                        tabindex="0"
                        :aria-label="`${s.name}: ${s.value}`"
                        :aria-pressed="selected === s.key"
                        @click="selected = s.key"
                        @keydown.enter.prevent="selected = s.key"
                        @keydown.space.prevent="selected = s.key"
                      />
                      <ChartTooltip>
                        <ChartTooltipContent>
                          <div class="chart-tooltip-item">
                            <span
                              class="chart-tooltip-indicator chart-tooltip-indicator-dot"
                              :style="{ '--chart-indicator': s.color }"
                            />
                            <span class="chart-tooltip-name">{{ s.name }}</span>
                            <span class="chart-tooltip-value">{{ s.value.toLocaleString("en-US") }}</span>
                          </div>
                        </ChartTooltipContent>
                      </ChartTooltip>
                    </div>
                  </div>
                  <div class="chart-center">
                    <span class="chart-center-value">{{ active.value.toLocaleString("en-US") }}</span>
                    <span class="chart-center-label">{{ active.name }}</span>
                  </div>
                </div>
              </div>
              <ChartLegend>
                <ChartLegendContent>
                  <button
                    v-for="s in slices"
                    :key="s.key"
                    type="button"
                    class="chart-legend-item border-0 bg-transparent p-0"
                    :aria-pressed="selected === s.key"
                    :style="{ opacity: selected === s.key ? 1 : 0.55 }"
                    @click="selected = s.key"
                  >
                    <span class="chart-legend-swatch" :style="{ backgroundColor: s.color }" />
                    {{ s.name }}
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
