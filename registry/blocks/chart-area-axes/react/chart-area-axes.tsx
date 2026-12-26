import * as React from "react";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

export function ChartAreaAxes() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Area Chart - Axes</CardTitle>
        <CardDescription>Showing total visitors for the last 6 months</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer>
          <div className="chart-plot" role="group" aria-label="Desktop and mobile visitors, January to June 2024">
            <div className="chart-area chart-smooth" style={{ "--sb-chart-max": "600" } as React.CSSProperties}>
              <div className="chart-grid"></div>
              <div className="chart-axis-y" aria-hidden="true">
                <span>0</span>
                <span>150</span>
                <span>300</span>
                <span>450</span>
                <span>600</span>
              </div>
              <div className="chart-series" style={{ "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}>
                <span className="chart-segment" style={{ "--sb-chart-from": "80", "--sb-chart-to": "200", "--sb-chart-next": "120" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "80", "--sb-chart-from": "200", "--sb-chart-to": "120", "--sb-chart-next": "190" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "200", "--sb-chart-from": "120", "--sb-chart-to": "190", "--sb-chart-next": "130" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "120", "--sb-chart-from": "190", "--sb-chart-to": "130", "--sb-chart-next": "140" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "190", "--sb-chart-from": "130", "--sb-chart-to": "140" } as React.CSSProperties}></span>
              </div>
              <div className="chart-series" style={{ "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}>
                <span className="chart-segment" style={{ "--sb-chart-from": "266", "--sb-chart-to": "505", "--sb-chart-next": "357", "--sb-chart-base-from": "80", "--sb-chart-base-to": "200", "--sb-chart-base-next": "120" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "266", "--sb-chart-from": "505", "--sb-chart-to": "357", "--sb-chart-next": "263", "--sb-chart-base-prev": "80", "--sb-chart-base-from": "200", "--sb-chart-base-to": "120", "--sb-chart-base-next": "190" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "505", "--sb-chart-from": "357", "--sb-chart-to": "263", "--sb-chart-next": "339", "--sb-chart-base-prev": "200", "--sb-chart-base-from": "120", "--sb-chart-base-to": "190", "--sb-chart-base-next": "130" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "357", "--sb-chart-from": "263", "--sb-chart-to": "339", "--sb-chart-next": "354", "--sb-chart-base-prev": "120", "--sb-chart-base-from": "190", "--sb-chart-base-to": "130", "--sb-chart-base-next": "140" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "263", "--sb-chart-from": "339", "--sb-chart-to": "354", "--sb-chart-base-prev": "190", "--sb-chart-base-from": "130", "--sb-chart-base-to": "140" } as React.CSSProperties}></span>
              </div>
              <div className="chart-points" role="list">
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-dot" style={{ "--sb-chart-value": "80", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "266", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Jan</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">January</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">80</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">186</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-dot" style={{ "--sb-chart-value": "200", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "505", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Feb</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">February</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">305</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-dot" style={{ "--sb-chart-value": "120", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "357", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Mar</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">March</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">120</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">237</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-dot" style={{ "--sb-chart-value": "190", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "263", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Apr</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">April</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">73</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-dot" style={{ "--sb-chart-value": "130", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "339", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">May</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">130</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">209</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-dot" style={{ "--sb-chart-value": "140", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "354", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Jun</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">June</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">140</span>
                      </div>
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
          <div className="lh-1 fg-3">January - June 2024</div>
        </div>
      </CardFooter>
    </Card>
  );
}
