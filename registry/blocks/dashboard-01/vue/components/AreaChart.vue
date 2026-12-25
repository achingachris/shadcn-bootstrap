<script lang="ts">
export type AreaChartSeries = {
  key: string;
  label: string;
  color: string;
  /** Opacity of the area under the line (the chart's default is 0.4). */
  fillOpacity?: number;
};

export type AreaChartPoint = {
  /** The tooltip's heading. */
  label: string;
  /** The x-axis label under this point, if it gets one. */
  tick?: string;
  values: Record<string, number>;
};
</script>

<script setup lang="ts">
import { computed } from "vue";

import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { cn } from "@/lib/utils";

// shadcn draws the dashboard's charts with Recharts' <AreaChart>. Here the chart CSS draws a
// stacked, smooth area chart from custom properties: each series is a row of .chart-segment
// elements (one between each pair of neighboring points), and each point is a .chart-point that
// holds its dots, x-axis tick and tooltip. No chart library and no JavaScript for the drawing.
// class and style fall through to the chart's root, as React's className and style do.

const props = withDefaults(
  defineProps<{
    data: AreaChartPoint[];
    /** From the bottom of the stack up. */
    series: AreaChartSeries[];
    /** The value at the top of the chart. */
    max: number;
    /** Fade each area toward the bottom (Recharts' linearGradient fill). */
    gradient?: boolean;
    /** Describes the chart for assistive tech. */
    label: string;
  }>(),
  { gradient: false },
);

// Where each series' line sits at each point: its value plus those of the series below it.
const tops = computed(() =>
  props.data.map((point) => {
    let total = 0;
    return props.series.map((s) => (total += point.values[s.key] ?? 0));
  }),
);
const at = (i: number, s: number) => (s < 0 ? undefined : tops.value[i]?.[s]);

function segmentStyle(i: number, si: number) {
  return {
    "--chart-prev": at(i - 1, si),
    "--chart-from": at(i, si),
    "--chart-to": at(i + 1, si),
    "--chart-next": at(i + 2, si),
    // A series above the first starts where the one below it ends.
    "--chart-base-prev": si > 0 ? at(i - 1, si - 1) : undefined,
    "--chart-base-from": at(i, si - 1),
    "--chart-base-to": at(i + 1, si - 1),
    "--chart-base-next": si > 0 ? at(i + 2, si - 1) : undefined,
  };
}
</script>

<template>
  <ChartContainer>
    <div class="chart-plot" role="group" :aria-label="props.label">
      <div :class="cn('chart-area chart-smooth', props.gradient && 'chart-gradient')" :style="{ '--chart-max': props.max }">
        <div class="chart-grid" />
        <div
          v-for="(s, si) in props.series"
          :key="s.key"
          class="chart-series"
          :style="{ '--chart-color': s.color, '--sb-chart-fill-opacity': s.fillOpacity }"
        >
          <span v-for="(_, i) in props.data.slice(1)" :key="i" class="chart-segment" :style="segmentStyle(i, si)" />
        </div>
        <div class="chart-points" role="list">
          <div v-for="(point, i) in props.data" :key="point.label" class="chart-point" role="listitem">
            <span
              v-for="(s, si) in props.series"
              :key="s.key"
              class="chart-dot"
              :style="{ '--chart-value': tops[i]?.[si], '--chart-color': s.color }"
            />
            <span v-if="point.tick" class="chart-tick" aria-hidden="true">{{ point.tick }}</span>
            <ChartTooltip>
              <ChartTooltipContent>
                <div class="chart-tooltip-label">{{ point.label }}</div>
                <div v-for="s in props.series" :key="s.key" class="chart-tooltip-item">
                  <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" :style="{ '--chart-indicator': s.color }" />
                  <span class="chart-tooltip-name">{{ s.label }}</span>
                  <span class="chart-tooltip-value">{{ (point.values[s.key] ?? 0).toLocaleString("en-US") }}</span>
                </div>
              </ChartTooltipContent>
            </ChartTooltip>
          </div>
        </div>
      </div>
    </div>
  </ChartContainer>
</template>
