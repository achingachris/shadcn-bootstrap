<script setup lang="ts">
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Col, Row } from "@/components/ui/grid";

const data = [
  { tick: "Q1", label: "Quarter 1", y2024: 420, y2025: 480 },
  { tick: "Q2", label: "Quarter 2", y2024: 460, y2025: 510 },
  { tick: "Q3", label: "Quarter 3", y2024: 390, y2025: 455 },
  { tick: "Q4", label: "Quarter 4", y2024: 520, y2025: 560 },
];

const series = [
  { key: "y2024" as const, label: "2024", color: "var(--chart-2)" },
  { key: "y2025" as const, label: "2025", color: "var(--chart-1)" },
];

const max = 600;
</script>

<template>
  <section class="px-7 py-11">
    <Row>
      <Col :span="12" :lg="10" style="margin-inline: auto">
        <Card>
          <CardHeader>
            <CardTitle>Quarterly bookings</CardTitle>
            <CardDescription>2025 versus 2024 by quarter</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer :style="{ '--sb-chart-aspect-ratio': 'auto', '--sb-chart-min-height': '16rem' }">
              <div class="chart-plot" role="group" aria-label="Bookings by quarter for 2024 and 2025">
                <div class="chart-bars" :style="{ '--chart-max': max, '--sb-chart-bar-radius': '4px' }">
                  <div class="chart-grid" />
                  <div class="chart-points" role="list">
                    <div v-for="point in data" :key="point.tick" class="chart-point" role="listitem" tabindex="0">
                      <span
                        v-for="s in series"
                        :key="s.key"
                        class="chart-bar"
                        :style="{ '--chart-value': point[s.key], '--chart-color': s.color }"
                      />
                      <span class="chart-tick" aria-hidden="true">{{ point.tick }}</span>
                      <ChartTooltip>
                        <ChartTooltipContent>
                          <div class="chart-tooltip-label">{{ point.label }}</div>
                          <div v-for="s in series" :key="s.key" class="chart-tooltip-item">
                            <span
                              class="chart-tooltip-indicator chart-tooltip-indicator-dot"
                              :style="{ '--chart-indicator': s.color }"
                            />
                            <span class="chart-tooltip-name">{{ s.label }}</span>
                            <span class="chart-tooltip-value">${{ point[s.key].toLocaleString("en-US") }}k</span>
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
        </Card>
      </Col>
    </Row>
  </section>
</template>
