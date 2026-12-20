<script setup lang="ts">
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
</script>

<template>
  <Card>
    <CardHeader class="text-center">
      <CardTitle>Radar Chart - Lines Only</CardTitle>
      <CardDescription>Showing total visitors for the last 6 months</CardDescription>
    </CardHeader>
    <CardContent>
      <ChartContainer>
        <div class="chart-plot" role="group" aria-label="Desktop and mobile visitors, January to June 2024">
          <div class="chart-radar chart-radar-lines" style="--chart-axes: 6; --chart-max: 240">
            <div class="chart-radar-grid chart-radar-grid-no-spokes">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div class="chart-series" style="--chart-color: var(--chart-1); --chart-v1: 186; --chart-v2: 185; --chart-v3: 207; --chart-v4: 173; --chart-v5: 160; --chart-v6: 174"></div>
            <div class="chart-series" style="--chart-color: var(--chart-2); --chart-v1: 160; --chart-v2: 170; --chart-v3: 180; --chart-v4: 160; --chart-v5: 190; --chart-v6: 204"></div>
            <div class="chart-points" role="list">
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-tick">January</span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-label">January</div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Desktop</span>
                      <span class="chart-tooltip-value">186</span>
                    </div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-2)"></span>
                      <span class="chart-tooltip-name">Mobile</span>
                      <span class="chart-tooltip-value">160</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-tick">February</span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-label">February</div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Desktop</span>
                      <span class="chart-tooltip-value">185</span>
                    </div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-2)"></span>
                      <span class="chart-tooltip-name">Mobile</span>
                      <span class="chart-tooltip-value">170</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-tick">March</span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-label">March</div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Desktop</span>
                      <span class="chart-tooltip-value">207</span>
                    </div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-2)"></span>
                      <span class="chart-tooltip-name">Mobile</span>
                      <span class="chart-tooltip-value">180</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-tick">April</span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-label">April</div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Desktop</span>
                      <span class="chart-tooltip-value">173</span>
                    </div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-2)"></span>
                      <span class="chart-tooltip-name">Mobile</span>
                      <span class="chart-tooltip-value">160</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-tick">May</span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-label">May</div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Desktop</span>
                      <span class="chart-tooltip-value">160</span>
                    </div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-2)"></span>
                      <span class="chart-tooltip-name">Mobile</span>
                      <span class="chart-tooltip-value">190</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-tick">June</span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-label">June</div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Desktop</span>
                      <span class="chart-tooltip-value">174</span>
                    </div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-line" style="--chart-indicator: var(--chart-2)"></span>
                      <span class="chart-tooltip-name">Mobile</span>
                      <span class="chart-tooltip-value">204</span>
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
