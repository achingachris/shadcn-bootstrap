<script setup lang="ts">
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
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Col, Row } from "@/components/ui/grid";

const data = [
  { tick: "Mon", label: "Monday", value: 142 },
  { tick: "Tue", label: "Tuesday", value: 168 },
  { tick: "Wed", label: "Wednesday", value: 210 },
  { tick: "Thu", label: "Thursday", value: 156 },
  { tick: "Fri", label: "Friday", value: 188 },
  { tick: "Sat", label: "Saturday", value: 124 },
  { tick: "Sun", label: "Sunday", value: 98 },
];

const average = Math.round(data.reduce((sum, d) => sum + d.value, 0) / data.length);
const max = 240;
const highlight = "Wed";
</script>

<template>
  <section class="px-7 py-11">
    <Row>
      <Col :span="12" :lg="10" style="margin-inline: auto">
        <Card>
          <CardHeader>
            <CardTitle>Tickets closed</CardTitle>
            <CardDescription>Wednesday is highlighted against the weekly average</CardDescription>
          </CardHeader>
          <CardContent>
            <div :class="$style.wrap">
              <div :class="$style.avg" :style="{ bottom: `calc(${(average / max) * 100}% + 1.25rem)` }">
                <span :class="$style.avgLabel">Avg {{ average }}</span>
              </div>
              <ChartContainer style="--sb-chart-aspect-ratio: auto; --sb-chart-min-height: 16rem">
                <div class="chart-plot" role="group" aria-label="Tickets closed per weekday with average line">
                  <div class="chart-bars" :style="{ '--chart-max': max, '--sb-chart-bar-radius': '4px' }">
                    <div class="chart-grid" />
                    <div class="chart-points" role="list">
                      <div v-for="point in data" :key="point.tick" class="chart-point" role="listitem" tabindex="0">
                        <span
                          :class="['chart-bar', { [$style.muted]: point.tick !== highlight }]"
                          :style="{
                            '--chart-value': point.value,
                            '--chart-color': point.tick === highlight ? 'var(--chart-1)' : 'var(--chart-2)',
                          }"
                        />
                        <span class="chart-tick" aria-hidden="true">
                          {{ point.tick }}
                        </span>
                        <ChartTooltip>
                          <ChartTooltipContent>
                            <div class="chart-tooltip-label">{{ point.label }}</div>
                            <div class="chart-tooltip-item">
                              <span
                                class="chart-tooltip-indicator chart-tooltip-indicator-dot"
                                style="--chart-indicator: var(--chart-1)"
                              />
                              <span class="chart-tooltip-name">Closed</span>
                              <span class="chart-tooltip-value">{{ point.value }}</span>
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
          <CardFooter class="small fg-3">Peak day is 37% above the weekly average</CardFooter>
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

  .avg {
    position: absolute;
    inset-inline: 0;
    z-index: 2;
    height: 0;
    border-block-start: 1.5px dashed var(--chart-3);
    pointer-events: none;
  }

  .avgLabel {
    position: absolute;
    inset-inline-end: 0;
    translate: 0 -120%;
    font-size: 0.75rem;
    color: var(--chart-3);
  }

  .muted {
    opacity: 0.45;
  }
}
</style>
