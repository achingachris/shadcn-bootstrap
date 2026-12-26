import * as React from "react";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

export function ChartPieLabelList() {
  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle>Pie Chart - Label List</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer>
          <div className="chart-plot" role="group" aria-label="Visitors by browser">
            <div className="chart-pie" style={{ "--sb-chart-max": "925" } as React.CSSProperties}>
              <div className="chart-points" role="list">
                <div className="chart-point" role="listitem" style={{ "--sb-chart-to": "275", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}>
                  <span className="chart-sector" tabIndex={0} role="img" aria-label="Chrome: 275"></span>
                  <span className="chart-label chart-label-inside">Chrome</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Visitors</span>
                        <span className="chart-tooltip-value">275</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" style={{ "--sb-chart-from": "275", "--sb-chart-to": "475", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}>
                  <span className="chart-sector" tabIndex={0} role="img" aria-label="Safari: 200"></span>
                  <span className="chart-label chart-label-inside">Safari</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Visitors</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" style={{ "--sb-chart-from": "475", "--sb-chart-to": "662", "--sb-chart-series-color": "var(--chart-3)" } as React.CSSProperties}>
                  <span className="chart-sector" tabIndex={0} role="img" aria-label="Firefox: 187"></span>
                  <span className="chart-label chart-label-inside">Firefox</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-3)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Visitors</span>
                        <span className="chart-tooltip-value">187</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" style={{ "--sb-chart-from": "662", "--sb-chart-to": "835", "--sb-chart-series-color": "var(--chart-4)" } as React.CSSProperties}>
                  <span className="chart-sector" tabIndex={0} role="img" aria-label="Edge: 173"></span>
                  <span className="chart-label chart-label-inside">Edge</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-4)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Visitors</span>
                        <span className="chart-tooltip-value">173</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" style={{ "--sb-chart-from": "835", "--sb-chart-to": "925", "--sb-chart-series-color": "var(--chart-5)" } as React.CSSProperties}>
                  <span className="chart-sector" tabIndex={0} role="img" aria-label="Other: 90"></span>
                  <span className="chart-label chart-label-inside">Other</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-5)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Visitors</span>
                        <span className="chart-tooltip-value">90</span>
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
        <div className="d-flex flex-column align-items-center gap-2 small w-100">
          <div className="d-flex align-items-center gap-2 lh-1 fw-medium">
            Trending up by 5.2% this month
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
          </div>
          <div className="lh-1 fg-3">Showing total visitors for the last 6 months</div>
        </div>
      </CardFooter>
    </Card>
  );
}
