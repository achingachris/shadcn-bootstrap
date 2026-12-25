<script setup lang="ts">
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle>Bar Chart - Stacked + Legend</CardTitle>
      <CardDescription>January - June 2024</CardDescription>
    </CardHeader>
    <CardContent>
      <ChartContainer>
        <div class="chart-plot" role="group" aria-label="Desktop and mobile visitors, January to June 2024">
          <div class="chart-bars chart-bars-stacked chart-cursor" style="--chart-max: 600; --sb-chart-bar-radius: 4px">
            <div class="chart-grid"></div>
            <div class="chart-points" role="list">
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-bar" style="--chart-value: 186"></span>
                <span class="chart-bar" style="--chart-value: 80; --chart-color: var(--chart-2)"></span>
                <span class="chart-tick">Jan</span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Desktop</span>
                      <span class="chart-tooltip-value">186</span>
                    </div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-2)"></span>
                      <span class="chart-tooltip-name">Mobile</span>
                      <span class="chart-tooltip-value">80</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-bar" style="--chart-value: 305"></span>
                <span class="chart-bar" style="--chart-value: 200; --chart-color: var(--chart-2)"></span>
                <span class="chart-tick">Feb</span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Desktop</span>
                      <span class="chart-tooltip-value">305</span>
                    </div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-2)"></span>
                      <span class="chart-tooltip-name">Mobile</span>
                      <span class="chart-tooltip-value">200</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-bar" style="--chart-value: 237"></span>
                <span class="chart-bar" style="--chart-value: 120; --chart-color: var(--chart-2)"></span>
                <span class="chart-tick">Mar</span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Desktop</span>
                      <span class="chart-tooltip-value">237</span>
                    </div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-2)"></span>
                      <span class="chart-tooltip-name">Mobile</span>
                      <span class="chart-tooltip-value">120</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-bar" style="--chart-value: 73"></span>
                <span class="chart-bar" style="--chart-value: 190; --chart-color: var(--chart-2)"></span>
                <span class="chart-tick">Apr</span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Desktop</span>
                      <span class="chart-tooltip-value">73</span>
                    </div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-2)"></span>
                      <span class="chart-tooltip-name">Mobile</span>
                      <span class="chart-tooltip-value">190</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-bar" style="--chart-value: 209"></span>
                <span class="chart-bar" style="--chart-value: 130; --chart-color: var(--chart-2)"></span>
                <span class="chart-tick">May</span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Desktop</span>
                      <span class="chart-tooltip-value">209</span>
                    </div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-2)"></span>
                      <span class="chart-tooltip-name">Mobile</span>
                      <span class="chart-tooltip-value">130</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-bar" style="--chart-value: 214"></span>
                <span class="chart-bar" style="--chart-value: 140; --chart-color: var(--chart-2)"></span>
                <span class="chart-tick">Jun</span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Desktop</span>
                      <span class="chart-tooltip-value">214</span>
                    </div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dot" style="--chart-indicator: var(--chart-2)"></span>
                      <span class="chart-tooltip-name">Mobile</span>
                      <span class="chart-tooltip-value">140</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
            </div>
          </div>
        </div>
        <ChartLegend>
          <ChartLegendContent>
            <div class="chart-legend-item">
              <span class="chart-legend-swatch" style="background-color: var(--chart-1)"></span>
              Desktop
            </div>
            <div class="chart-legend-item">
              <span class="chart-legend-swatch" style="background-color: var(--chart-2)"></span>
              Mobile
            </div>
          </ChartLegendContent>
        </ChartLegend>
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
