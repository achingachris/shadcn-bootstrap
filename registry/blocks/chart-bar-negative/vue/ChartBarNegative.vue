<script setup lang="ts">
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle>Bar Chart - Negative</CardTitle>
      <CardDescription>January - June 2024</CardDescription>
    </CardHeader>
    <CardContent>
      <ChartContainer>
        <div class="chart-plot" role="group" aria-label="Change in visitors per month, January to June 2024">
          <div class="chart-bars" style="--chart-min: -240; --chart-max: 240; --sb-chart-bar-radius: 0; margin-block: 1.25rem">
            <div class="chart-grid"></div>
            <div class="chart-points" role="list">
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-bar" style="--chart-value: 186">
                  <span class="chart-label">January</span>
                </span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-name">Visitors</span>
                      <span class="chart-tooltip-value">186</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-bar" style="--chart-value: 205">
                  <span class="chart-label">February</span>
                </span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-name">Visitors</span>
                      <span class="chart-tooltip-value">205</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-bar" style="--chart-value: -207; --chart-color: var(--chart-2)">
                  <span class="chart-label">March</span>
                </span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-name">Visitors</span>
                      <span class="chart-tooltip-value">-207</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-bar" style="--chart-value: 173">
                  <span class="chart-label">April</span>
                </span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-name">Visitors</span>
                      <span class="chart-tooltip-value">173</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-bar" style="--chart-value: -209; --chart-color: var(--chart-2)">
                  <span class="chart-label">May</span>
                </span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-name">Visitors</span>
                      <span class="chart-tooltip-value">-209</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-bar" style="--chart-value: 214">
                  <span class="chart-label">June</span>
                </span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-name">Visitors</span>
                      <span class="chart-tooltip-value">214</span>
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
