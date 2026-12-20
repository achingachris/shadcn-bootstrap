<script setup lang="ts">
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Col, Row } from "@/components/ui/grid";

const data = [
  { name: "Chrome", value: 275 },
  { name: "Safari", value: 200 },
  { name: "Firefox", value: 187 },
  { name: "Edge", value: 173 },
  { name: "Other", value: 90 },
].sort((a, b) => b.value - a.value);

const max = 300;
const colors = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"];
</script>

<template>
  <section class="px-7 py-11">
    <Row>
      <Col :span="12" :lg="8" style="margin-inline: auto">
        <Card>
          <CardHeader>
            <CardTitle>Browser share</CardTitle>
            <CardDescription>Ranked by sessions this quarter</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer :style="{ '--sb-chart-aspect-ratio': 'auto', '--sb-chart-min-height': '18rem' }">
              <div class="chart-plot" role="group" aria-label="Browser sessions ranked horizontally">
                <div
                  class="chart-bars chart-bars-horizontal"
                  :style="{
                    '--chart-max': max,
                    '--sb-chart-bar-radius': '4px',
                    '--sb-chart-axis-width': '4.5rem',
                    '--sb-chart-label-offset': '0.5rem',
                    marginInlineEnd: '2.5rem',
                  }"
                >
                  <div class="chart-grid" />
                  <div class="chart-points" role="list">
                    <div v-for="(point, i) in data" :key="point.name" class="chart-point" role="listitem" tabindex="0">
                      <span class="chart-bar" :style="{ '--chart-value': point.value, '--chart-color': colors[i] }">
                        <span class="chart-label">{{ point.value.toLocaleString("en-US") }}</span>
                      </span>
                      <span class="chart-tick">{{ point.name }}</span>
                      <ChartTooltip>
                        <ChartTooltipContent>
                          <div class="chart-tooltip-label">{{ point.name }}</div>
                          <div class="chart-tooltip-item">
                            <span
                              class="chart-tooltip-indicator chart-tooltip-indicator-dot"
                              :style="{ '--chart-indicator': colors[i] }"
                            />
                            <span class="chart-tooltip-name">Sessions</span>
                            <span class="chart-tooltip-value">{{ point.value.toLocaleString("en-US") }}</span>
                          </div>
                        </ChartTooltipContent>
                      </ChartTooltip>
                    </div>
                  </div>
                </div>
              </div>
            </ChartContainer>
          </CardContent>
        </Card>
      </Col>
    </Row>
  </section>
</template>
