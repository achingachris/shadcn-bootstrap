<script setup lang="ts">
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
</script>

<template>
  <Card>
    <CardHeader class="text-center">
      <CardTitle>Radar Chart - Dots</CardTitle>
      <CardDescription>Showing total visitors for the last 6 months</CardDescription>
    </CardHeader>
    <CardContent>
      <ChartContainer>
        <div class="chart-plot" role="group" aria-label="Desktop visitors, January to June 2024">
          <div class="chart-radar chart-dots" style="--chart-axes: 6; --chart-max: 320">
            <div class="chart-radar-grid">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div class="chart-series" style="--chart-color: var(--chart-1); --chart-v1: 186; --chart-v2: 305; --chart-v3: 237; --chart-v4: 273; --chart-v5: 209; --chart-v6: 214"></div>
            <div class="chart-points" role="list">
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-dot" style="--chart-value: 186; --chart-color: var(--chart-1)"></span>
                <span class="chart-tick">January</span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-label">January</div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Desktop</span>
                      <span class="chart-tooltip-value">186</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-dot" style="--chart-value: 305; --chart-color: var(--chart-1)"></span>
                <span class="chart-tick">February</span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-label">February</div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Desktop</span>
                      <span class="chart-tooltip-value">305</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-dot" style="--chart-value: 237; --chart-color: var(--chart-1)"></span>
                <span class="chart-tick">March</span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-label">March</div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Desktop</span>
                      <span class="chart-tooltip-value">237</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-dot" style="--chart-value: 273; --chart-color: var(--chart-1)"></span>
                <span class="chart-tick">April</span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-label">April</div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Desktop</span>
                      <span class="chart-tooltip-value">273</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-dot" style="--chart-value: 209; --chart-color: var(--chart-1)"></span>
                <span class="chart-tick">May</span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-label">May</div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Desktop</span>
                      <span class="chart-tooltip-value">209</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-dot" style="--chart-value: 214; --chart-color: var(--chart-1)"></span>
                <span class="chart-tick">June</span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-label">June</div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Desktop</span>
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
      <div class="d-flex flex-column align-items-center gap-2 small w-100">
        <div class="d-flex align-items-center gap-2 lh-1 fw-medium">
          Trending up by 5.2% this month
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
        </div>
        <div class="lh-1 fg-3">January - June 2024</div>
      </div>
    </CardFooter>
  </Card>
</template>
