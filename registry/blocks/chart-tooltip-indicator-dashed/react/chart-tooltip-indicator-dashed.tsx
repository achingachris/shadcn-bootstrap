import * as React from "react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

export function ChartTooltipIndicatorDashed() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Tooltip - Dashed Indicator</CardTitle>
        <CardDescription>Tooltip with dashed indicator.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer>
          <div className="chart-plot" role="group" aria-label="Running and swimming calories, July 15 to 20, 2024">
            <div className="chart-bars chart-bars-stacked" style={{ "--sb-chart-max": "1000", "--sb-chart-bar-radius": "4px" } as React.CSSProperties}>
              <div className="chart-points" role="list">
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-bar" style={{ "--sb-chart-value": "450" } as React.CSSProperties}></span>
                  <span className="chart-bar" style={{ "--sb-chart-value": "300", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Mon</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">2024-07-15</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dashed" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Running</span>
                        <span className="chart-tooltip-value">450</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dashed" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Swimming</span>
                        <span className="chart-tooltip-value">300</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point active" role="listitem" tabIndex={0}>
                  <span className="chart-bar" style={{ "--sb-chart-value": "380" } as React.CSSProperties}></span>
                  <span className="chart-bar" style={{ "--sb-chart-value": "420", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Tue</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">2024-07-16</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dashed" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Running</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dashed" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Swimming</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-bar" style={{ "--sb-chart-value": "520" } as React.CSSProperties}></span>
                  <span className="chart-bar" style={{ "--sb-chart-value": "120", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Wed</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">2024-07-17</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dashed" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Running</span>
                        <span className="chart-tooltip-value">520</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dashed" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Swimming</span>
                        <span className="chart-tooltip-value">120</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-bar" style={{ "--sb-chart-value": "140" } as React.CSSProperties}></span>
                  <span className="chart-bar" style={{ "--sb-chart-value": "550", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Thu</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">2024-07-18</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dashed" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Running</span>
                        <span className="chart-tooltip-value">140</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dashed" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Swimming</span>
                        <span className="chart-tooltip-value">550</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-bar" style={{ "--sb-chart-value": "600" } as React.CSSProperties}></span>
                  <span className="chart-bar" style={{ "--sb-chart-value": "350", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Fri</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">2024-07-19</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dashed" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Running</span>
                        <span className="chart-tooltip-value">600</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dashed" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Swimming</span>
                        <span className="chart-tooltip-value">350</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-bar" style={{ "--sb-chart-value": "480" } as React.CSSProperties}></span>
                  <span className="chart-bar" style={{ "--sb-chart-value": "400", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Sat</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">2024-07-20</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dashed" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Running</span>
                        <span className="chart-tooltip-value">480</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dashed" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Swimming</span>
                        <span className="chart-tooltip-value">400</span>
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
  );
}
