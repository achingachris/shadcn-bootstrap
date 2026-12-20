<script setup lang="ts">
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
</script>

<template>
  <Card>
    <CardHeader>
      <CardTitle>Tooltip - Dashed Indicator</CardTitle>
      <CardDescription>Tooltip with dashed indicator.</CardDescription>
    </CardHeader>
    <CardContent>
      <ChartContainer>
        <div class="chart-plot" role="group" aria-label="Running and swimming calories, July 15 to 20, 2024">
          <div class="chart-bars chart-bars-stacked" style="--chart-max: 1000; --sb-chart-bar-radius: 4px">
            <div class="chart-points" role="list">
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-bar" style="--chart-value: 450"></span>
                <span class="chart-bar" style="--chart-value: 300; --chart-color: var(--chart-2)"></span>
                <span class="chart-tick" aria-hidden="true">Mon</span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-label">2024-07-15</div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dashed" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Running</span>
                      <span class="chart-tooltip-value">450</span>
                    </div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dashed" style="--chart-indicator: var(--chart-2)"></span>
                      <span class="chart-tooltip-name">Swimming</span>
                      <span class="chart-tooltip-value">300</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point active" role="listitem" tabindex="0">
                <span class="chart-bar" style="--chart-value: 380"></span>
                <span class="chart-bar" style="--chart-value: 420; --chart-color: var(--chart-2)"></span>
                <span class="chart-tick" aria-hidden="true">Tue</span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-label">2024-07-16</div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dashed" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Running</span>
                      <span class="chart-tooltip-value">380</span>
                    </div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dashed" style="--chart-indicator: var(--chart-2)"></span>
                      <span class="chart-tooltip-name">Swimming</span>
                      <span class="chart-tooltip-value">420</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-bar" style="--chart-value: 520"></span>
                <span class="chart-bar" style="--chart-value: 120; --chart-color: var(--chart-2)"></span>
                <span class="chart-tick" aria-hidden="true">Wed</span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-label">2024-07-17</div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dashed" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Running</span>
                      <span class="chart-tooltip-value">520</span>
                    </div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dashed" style="--chart-indicator: var(--chart-2)"></span>
                      <span class="chart-tooltip-name">Swimming</span>
                      <span class="chart-tooltip-value">120</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-bar" style="--chart-value: 140"></span>
                <span class="chart-bar" style="--chart-value: 550; --chart-color: var(--chart-2)"></span>
                <span class="chart-tick" aria-hidden="true">Thu</span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-label">2024-07-18</div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dashed" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Running</span>
                      <span class="chart-tooltip-value">140</span>
                    </div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dashed" style="--chart-indicator: var(--chart-2)"></span>
                      <span class="chart-tooltip-name">Swimming</span>
                      <span class="chart-tooltip-value">550</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-bar" style="--chart-value: 600"></span>
                <span class="chart-bar" style="--chart-value: 350; --chart-color: var(--chart-2)"></span>
                <span class="chart-tick" aria-hidden="true">Fri</span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-label">2024-07-19</div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dashed" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Running</span>
                      <span class="chart-tooltip-value">600</span>
                    </div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dashed" style="--chart-indicator: var(--chart-2)"></span>
                      <span class="chart-tooltip-name">Swimming</span>
                      <span class="chart-tooltip-value">350</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
              <div class="chart-point" role="listitem" tabindex="0">
                <span class="chart-bar" style="--chart-value: 480"></span>
                <span class="chart-bar" style="--chart-value: 400; --chart-color: var(--chart-2)"></span>
                <span class="chart-tick" aria-hidden="true">Sat</span>
                <ChartTooltip>
                  <ChartTooltipContent>
                    <div class="chart-tooltip-label">2024-07-20</div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dashed" style="--chart-indicator: var(--chart-1)"></span>
                      <span class="chart-tooltip-name">Running</span>
                      <span class="chart-tooltip-value">480</span>
                    </div>
                    <div class="chart-tooltip-item">
                      <span class="chart-tooltip-indicator chart-tooltip-indicator-dashed" style="--chart-indicator: var(--chart-2)"></span>
                      <span class="chart-tooltip-name">Swimming</span>
                      <span class="chart-tooltip-value">400</span>
                    </div>
                  </ChartTooltipContent>
                </ChartTooltip>
              </div>
            </div>
          </div>
        </div>
      </ChartContainer>
    </CardContent>
  </Card>
</template>
