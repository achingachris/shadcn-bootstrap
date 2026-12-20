<script setup lang="ts">
import { computed, ref } from "vue";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Col, Row } from "@/components/ui/grid";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const samples = [
  12, 14, 15, 16, 18, 19, 20, 21, 22, 22, 23, 24, 25, 25, 26, 27, 28, 28, 29, 30, 31, 32, 33, 34, 35, 36, 38, 40, 42, 45, 48,
  52, 55, 58, 62,
];

function binsFor(size: number) {
  const min = Math.min(...samples);
  const max = Math.max(...samples);
  const edges: number[] = [];
  for (let start = Math.floor(min / size) * size; start <= max; start += size) {
    edges.push(start);
  }
  return edges.map((start) => {
    const end = start + size;
    const count = samples.filter((v) => v >= start && v < end).length;
    return { tick: `${start}`, label: `${start}-${end - 1}`, value: count, start, end };
  });
}

const median = [...samples].sort((a, b) => a - b)[Math.floor(samples.length / 2)];

const binSize = ref("5");
const bins = computed(() => binsFor(Number(binSize.value)));
const maxCount = computed(() => Math.max(...bins.value.map((b) => b.value), 1));
const medianPct = computed(() => {
  const medianIndex = bins.value.findIndex((b) => median >= b.start && median < b.end);
  return ((medianIndex + 0.5) / bins.value.length) * 100;
});
</script>

<template>
  <section class="px-7 py-11">
    <Row>
      <Col :span="12" :lg="10" style="margin-inline: auto">
        <Card>
          <CardHeader>
            <CardTitle>Response time</CardTitle>
            <CardDescription>Distribution of first-reply minutes</CardDescription>
            <CardAction>
              <ToggleGroup v-model="binSize" type="single" variant="outline" :spacing="0" aria-label="Bin size">
                <ToggleGroupItem value="5">5m</ToggleGroupItem>
                <ToggleGroupItem value="10">10m</ToggleGroupItem>
                <ToggleGroupItem value="15">15m</ToggleGroupItem>
              </ToggleGroup>
            </CardAction>
          </CardHeader>
          <CardContent>
            <div :class="$style.wrap">
              <div :class="$style.median" :style="{ insetInlineStart: `${medianPct}%` }">
                <span :class="$style.medianLabel">Median {{ median }}m</span>
              </div>
              <ChartContainer :style="{ '--sb-chart-aspect-ratio': 'auto', '--sb-chart-min-height': '16rem' }">
                <div class="chart-plot" role="group" aria-label="Histogram of response times">
                  <div
                    class="chart-bars"
                    :style="{ '--chart-max': maxCount, '--sb-chart-bar-radius': '2px', '--sb-chart-bar-category-gap': '0.05' }"
                  >
                    <div class="chart-grid" />
                    <div class="chart-points" role="list">
                      <div v-for="bin in bins" :key="bin.tick" class="chart-point" role="listitem" tabindex="0">
                        <span class="chart-bar" :style="{ '--chart-value': bin.value, '--chart-color': 'var(--chart-1)' }" />
                        <span class="chart-tick" aria-hidden="true">{{ bin.tick }}</span>
                        <ChartTooltip>
                          <ChartTooltipContent>
                            <div class="chart-tooltip-label">{{ bin.label }} min</div>
                            <div class="chart-tooltip-item">
                              <span
                                class="chart-tooltip-indicator chart-tooltip-indicator-dot"
                                :style="{ '--chart-indicator': 'var(--chart-1)' }"
                              />
                              <span class="chart-tooltip-name">Count</span>
                              <span class="chart-tooltip-value">{{ bin.value }}</span>
                            </div>
                          </ChartTooltipContent>
                        </ChartTooltip>
                      </div>
                    </div>
                  </div>
                </div>
              </ChartContainer>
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
    position: relative;
  }

  .median {
    position: absolute;
    inset-block: 0 1.75rem;
    z-index: 2;
    width: 0;
    border-inline-start: 1.5px solid var(--chart-3);
    pointer-events: none;
  }

  .medianLabel {
    position: absolute;
    inset-block-start: 0;
    translate: -50% -100%;
    font-size: 0.75rem;
    white-space: nowrap;
    color: var(--chart-3);
  }
}
</style>
