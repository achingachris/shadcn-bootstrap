<script setup lang="ts">
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
</script>

<template>
  <Card>
    <CardHeader class="text-center">
      <CardTitle>Radial Chart - Text</CardTitle>
      <CardDescription>January - June 2024</CardDescription>
    </CardHeader>
    <CardContent>
      <ChartContainer>
        <div class="chart-plot" role="group" aria-label="Safari visitors">
          <div class="chart-radial" style="--chart-max: 200; --chart-end-angle: 250">
            <div class="chart-ring" style="--chart-inner: 0.64; --chart-outer: 0.72"></div>
            <div class="chart-points" role="list">
              <div class="chart-point" role="listitem" style="--chart-to: 200; --chart-inner: 0.64; --chart-outer: 0.72; --chart-corner: 0.08; --chart-color: var(--chart-2)">
                <span class="chart-track"></span>
                <span class="chart-sector" tabindex="0" aria-label="Safari: 200"></span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-2)"></span>
                      <span class="chart-tooltip-name">Safari</span>
                      <span class="chart-tooltip-value">200</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
            </div>
            <div class="chart-center">
              <span class="chart-center-value" style="font-size: 2.25rem">200</span>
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
