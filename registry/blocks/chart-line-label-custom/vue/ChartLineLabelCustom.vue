<script setup lang="ts">
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle>Line Chart - Custom Label</CardTitle>
      <CardDescription>January - June 2024</CardDescription>
    </CardHeader>
    <CardContent>
      <ChartContainer>
        <div class="chart-plot" role="group" aria-label="Visitors by browser, January to June 2024">
          <div class="chart-line chart-smooth chart-dots" style="--chart-max: 300; --sb-chart-padding-x: 1.5rem; --sb-chart-active-dot-size: 12px; margin-block-start: 1.5rem">
            <div class="chart-grid"></div>
            <div class="chart-series" style="--chart-color: var(--chart-2)">
              <span class="chart-segment" style="--chart-from: 275; --chart-to: 200; --chart-next: 187"></span>
              <span class="chart-segment" style="--chart-prev: 275; --chart-from: 200; --chart-to: 187; --chart-next: 173"></span>
              <span class="chart-segment" style="--chart-prev: 200; --chart-from: 187; --chart-to: 173; --chart-next: 90"></span>
              <span class="chart-segment" style="--chart-prev: 187; --chart-from: 173; --chart-to: 90"></span>
            </div>
            <div class="chart-points" role="list">
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-dot" style="--chart-value: 275; --chart-color: var(--chart-2)"><span class="chart-label">Chrome</span></span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Visitors</span>
                      <span class="chart-tooltip-value">275</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-dot" style="--chart-value: 200; --chart-color: var(--chart-2)"><span class="chart-label">Safari</span></span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-2)"></span>
                      <span class="chart-tooltip-name">Visitors</span>
                      <span class="chart-tooltip-value">200</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-dot" style="--chart-value: 187; --chart-color: var(--chart-2)"><span class="chart-label">Firefox</span></span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-3)"></span>
                      <span class="chart-tooltip-name">Visitors</span>
                      <span class="chart-tooltip-value">187</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-dot" style="--chart-value: 173; --chart-color: var(--chart-2)"><span class="chart-label">Edge</span></span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-4)"></span>
                      <span class="chart-tooltip-name">Visitors</span>
                      <span class="chart-tooltip-value">173</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-dot" style="--chart-value: 90; --chart-color: var(--chart-2)"><span class="chart-label">Other</span></span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-5)"></span>
                      <span class="chart-tooltip-name">Visitors</span>
                      <span class="chart-tooltip-value">90</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
            </div>
          </div>
        </div>
      </ChartContainer>
    </CardContent>
    <CardFooter>
      <div class="d-flex flex-column align-items-start gap-2 small w-100">
        <div class="d-flex align-items-center gap-2 lh-1 fw-medium">
          Trending up by 5.2% this month
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
        </div>
        <div class="lh-1 fg-3">Showing total visitors for the last 6 months</div>
      </div>
    </CardFooter>
  </Card>
</template>
