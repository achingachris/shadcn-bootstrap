<script setup lang="ts">
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer } from "@/components/ui/chart";
import { Col, Row } from "@/components/ui/grid";

const value = 86;
const target = 90;
const max = 100;
const status = value >= target ? "On track" : value >= 70 ? "Watch" : "Behind";
const badgeVariant = status === "On track" ? "secondary" : status === "Watch" ? "outline" : "destructive";
</script>

<template>
  <section class="px-7 py-11">
    <Row>
      <Col :span="12" :md="8" :lg="5" style="margin-inline: auto">
        <Card>
          <CardHeader>
            <CardTitle class="d-flex align-items-center justify-content-between gap-3">
              <span>SLA attainment</span>
              <Badge :variant="badgeVariant">{{ status }}</Badge>
            </CardTitle>
            <CardDescription>Target {{ target }}% · warn below 70%</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer>
              <div class="chart-plot" role="group" :aria-label="`SLA gauge at ${value} percent, target ${target}`">
                <div class="chart-radial" :style="{ '--chart-max': max, '--chart-end-angle': 250 }">
                  <div class="chart-ring" style="--chart-inner: 0.64; --chart-outer: 0.72" />
                  <!-- threshold band hint via a faint sector to target -->
                  <div class="chart-points" role="list">
                    <div
                      class="chart-point"
                      role="listitem"
                      :style="{
                        '--chart-to': target,
                        '--chart-inner': 0.64,
                        '--chart-outer': 0.72,
                        '--chart-color': 'var(--chart-3)',
                        '--sb-chart-fill-opacity': 0.2,
                      }"
                    >
                      <span class="chart-track" />
                      <span class="chart-sector" aria-hidden="true" style="opacity: 0.25" />
                    </div>
                    <div
                      class="chart-point"
                      role="listitem"
                      :style="{
                        '--chart-to': value,
                        '--chart-inner': 0.64,
                        '--chart-outer': 0.72,
                        '--chart-corner': 0.08,
                        '--chart-color': value >= target ? 'var(--chart-1)' : 'var(--chart-4)',
                      }"
                    >
                      <span class="chart-track" />
                      <span class="chart-sector" tabindex="0" :aria-label="`Current ${value} percent`" />
                    </div>
                  </div>
                  <div class="chart-center">
                    <span class="chart-center-value" style="font-size: 2.25rem">{{ value }}%</span>
                    <span class="chart-center-label">of {{ target }}% target</span>
                  </div>
                </div>
              </div>
            </ChartContainer>
          </CardContent>
          <CardFooter class="small fg-3 d-flex justify-content-between w-100">
            <span>Thresholds: 70% warn · {{ target }}% target</span>
            <span>4 pts to go</span>
          </CardFooter>
        </Card>
      </Col>
    </Row>
  </section>
</template>
