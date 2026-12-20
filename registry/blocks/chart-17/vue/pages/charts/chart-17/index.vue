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

const axes = [
  { tick: "Speed", you: 82, peer: 70 },
  { tick: "Reliability", you: 90, peer: 88 },
  { tick: "Support", you: 74, peer: 80 },
  { tick: "Price", you: 68, peer: 75 },
  { tick: "Features", you: 88, peer: 72 },
  { tick: "Ease", you: 79, peer: 84 },
];

const series = [
  { key: "you" as const, label: "Your plan", color: "var(--chart-1)" },
  { key: "peer" as const, label: "Peer avg", color: "var(--chart-2)" },
];

const max = 100;

const youVars = Object.fromEntries(axes.map((a, i) => [`--chart-v${i + 1}`, a.you]));
const peerVars = Object.fromEntries(axes.map((a, i) => [`--chart-v${i + 1}`, a.peer]));
</script>

<template>
  <section class="px-7 py-11">
    <Row>
      <Col :span="12" :lg="8" style="margin-inline: auto">
        <Card>
          <CardHeader class="text-center">
            <CardTitle>Plan comparison</CardTitle>
            <CardDescription>Your scores against the peer average</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer>
              <div class="chart-plot" role="group" aria-label="Radar comparing your plan to peer average">
                <div class="chart-radar" :style="{ '--chart-axes': 6, '--chart-max': max }">
                  <div class="chart-radar-grid">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                  <div class="chart-series" :style="{ '--chart-color': series[0].color, ...youVars }" />
                  <div
                    class="chart-series"
                    :style="{ '--chart-color': series[1].color, '--sb-chart-fill-opacity': 0.35, ...peerVars }"
                  />
                  <div class="chart-points" role="list">
                    <div v-for="axis in axes" :key="axis.tick" class="chart-point" role="listitem" tabindex="0">
                      <span class="chart-tick">{{ axis.tick }}</span>
                      <ChartTooltip>
                        <ChartTooltipContent>
                          <div class="chart-tooltip-label">{{ axis.tick }}</div>
                          <div v-for="s in series" :key="s.key" class="chart-tooltip-item">
                            <span
                              class="chart-tooltip-indicator chart-tooltip-indicator-line"
                              :style="{ '--chart-indicator': s.color }"
                            />
                            <span class="chart-tooltip-name">{{ s.label }}</span>
                            <span class="chart-tooltip-value">{{ axis[s.key] }}</span>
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
