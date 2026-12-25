<script setup lang="ts">
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
</script>

<template>
  <Card>
    <CardHeader class="text-center">
      <CardTitle>Radial Chart - Stacked</CardTitle>
      <CardDescription>January - June 2024</CardDescription>
    </CardHeader>
    <CardContent>
      <ChartContainer>
        <div class="chart-plot" role="group" aria-label="Desktop and mobile visitors">
          <div class="chart-radial" style="--chart-max: 1830; --chart-end-angle: 180; --sb-chart-sector-gap: 2px">
            <div class="chart-points" role="list">
              <div class="chart-point" role="listitem" style="--chart-to: 570; --chart-inner: 0.64; --chart-outer: 0.88; --chart-corner: 0.04; --chart-color: var(--chart-2)">
                <span class="chart-sector" tabindex="0" aria-label="Mobile: 570"></span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-2)"></span>
                      <span class="chart-tooltip-name">Mobile</span>
                      <span class="chart-tooltip-value">570</span>
                    </div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Desktop</span>
                      <span class="chart-tooltip-value">1,260</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" style="--chart-from: 570; --chart-to: 1830; --chart-inner: 0.64; --chart-outer: 0.88; --chart-corner: 0.04; --chart-color: var(--chart-1)">
                <span class="chart-sector" tabindex="0" aria-label="Desktop: 1,260"></span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-2)"></span>
                      <span class="chart-tooltip-name">Mobile</span>
                      <span class="chart-tooltip-value">570</span>
                    </div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Desktop</span>
                      <span class="chart-tooltip-value">1,260</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
            </div>
            <div class="chart-center" style="--sb-chart-center-offset: -1.25rem">
              <span class="chart-center-value" style="font-size: 1.5rem">1,830</span>
              <span class="chart-center-label">Visitors</span>
            </div>
          </div>
        </div>
      </ChartContainer>
    </CardContent>
    <CardFooter>
      <div class="d-flex flex-column align-items-center gap-2 small w-100">
        <div class="d-flex align-items-center gap-2 lh-1 fw-medium">
          Trending up by 5.2% this month
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
        </div>
        <div class="lh-1 fg-3">Showing total visitors for the last 6 months</div>
      </div>
    </CardFooter>
  </Card>
</template>
