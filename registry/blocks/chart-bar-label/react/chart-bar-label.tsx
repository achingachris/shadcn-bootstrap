import * as React from "react";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

export function ChartBarLabel() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Bar Chart - Label</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer>
          <div className="chart-plot" role="group" aria-label="Desktop visitors, January to June 2024">
            <div className="chart-bars" style={{ "--sb-chart-max": "320", marginBlockStart: "1.25rem" } as React.CSSProperties}>
              <div className="chart-grid"></div>
              <div className="chart-points" role="list">
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-bar" style={{ "--sb-chart-value": "186" } as React.CSSProperties}>
                    <span className="chart-label">186</span>
                  </span>
                  <span className="chart-tick">Jan</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">186</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-bar" style={{ "--sb-chart-value": "305" } as React.CSSProperties}>
                    <span className="chart-label">305</span>
                  </span>
                  <span className="chart-tick">Feb</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">305</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-bar" style={{ "--sb-chart-value": "237" } as React.CSSProperties}>
                    <span className="chart-label">237</span>
                  </span>
                  <span className="chart-tick">Mar</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">237</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-bar" style={{ "--sb-chart-value": "73" } as React.CSSProperties}>
                    <span className="chart-label">73</span>
                  </span>
                  <span className="chart-tick">Apr</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">73</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-bar" style={{ "--sb-chart-value": "209" } as React.CSSProperties}>
                    <span className="chart-label">209</span>
                  </span>
                  <span className="chart-tick">May</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">209</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-bar" style={{ "--sb-chart-value": "214" } as React.CSSProperties}>
                    <span className="chart-label">214</span>
                  </span>
                  <span className="chart-tick">Jun</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">214</span>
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
        <div className="d-flex flex-column align-items-start gap-2 small w-100">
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
