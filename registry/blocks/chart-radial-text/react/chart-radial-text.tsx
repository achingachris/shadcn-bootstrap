import * as React from "react";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

export function ChartRadialText() {
  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle>Radial Chart - Text</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer>
          <div className="chart-plot" role="group" aria-label="Safari visitors">
            <div className="chart-radial" style={{ "--sb-chart-max": "200", "--sb-chart-end-angle": "250" } as React.CSSProperties}>
              <div className="chart-ring" style={{ "--sb-chart-inner": "0.64", "--sb-chart-outer": "0.72" } as React.CSSProperties}></div>
              <div className="chart-points" role="list">
                <div className="chart-point" role="listitem" style={{ "--sb-chart-to": "200", "--sb-chart-inner": "0.64", "--sb-chart-outer": "0.72", "--sb-chart-corner": "0.08", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}>
                  <span className="chart-track"></span>
                  <span className="chart-sector" tabIndex={0} role="img" aria-label="Safari: 200"></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Safari</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
              </div>
              <div className="chart-center">
                <span className="chart-center-value" style={{ fontSize: "2.25rem" }}>200</span>
                <span className="chart-center-label">Visitors</span>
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
