import * as React from "react";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

export function ChartLineLabelCustom() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Line Chart - Custom Label</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer>
          <div className="chart-plot" role="group" aria-label="Visitors by browser, January to June 2024">
            <div className="chart-line chart-smooth chart-dots" style={{ "--sb-chart-max": "300", "--sb-chart-padding-x": "1.5rem", "--sb-chart-active-dot-size": "12px", marginBlockStart: "1.5rem" } as React.CSSProperties}>
              <div className="chart-grid"></div>
              <div className="chart-series" style={{ "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}>
                <span className="chart-segment" style={{ "--sb-chart-from": "275", "--sb-chart-to": "200", "--sb-chart-next": "187" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "275", "--sb-chart-from": "200", "--sb-chart-to": "187", "--sb-chart-next": "173" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "200", "--sb-chart-from": "187", "--sb-chart-to": "173", "--sb-chart-next": "90" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "187", "--sb-chart-from": "173", "--sb-chart-to": "90" } as React.CSSProperties}></span>
              </div>
              <div className="chart-points" role="list">
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-dot" style={{ "--sb-chart-value": "275", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}><span className="chart-label">Chrome</span></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Visitors</span>
                        <span className="chart-tooltip-value">275</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-dot" style={{ "--sb-chart-value": "200", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}><span className="chart-label">Safari</span></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Visitors</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-dot" style={{ "--sb-chart-value": "187", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}><span className="chart-label">Firefox</span></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-3)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Visitors</span>
                        <span className="chart-tooltip-value">187</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-dot" style={{ "--sb-chart-value": "173", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}><span className="chart-label">Edge</span></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-4)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Visitors</span>
                        <span className="chart-tooltip-value">173</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-dot" style={{ "--sb-chart-value": "90", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}><span className="chart-label">Other</span></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-5)" } as React.CSSProperties}></span>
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
