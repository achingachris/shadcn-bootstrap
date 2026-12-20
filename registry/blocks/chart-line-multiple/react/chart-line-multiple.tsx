import * as React from "react";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

export function ChartLineMultiple() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Line Chart - Multiple</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer>
          <div className="chart-plot" role="group" aria-label="Desktop and mobile visitors, January to June 2024">
            <div className="chart-line chart-smooth" style={{ "--chart-max": "320" } as React.CSSProperties}>
              <div className="chart-grid"></div>
              <div className="chart-series" style={{ "--chart-color": "var(--chart-1)" } as React.CSSProperties}>
                <span className="chart-segment" style={{ "--chart-from": "186", "--chart-to": "305", "--chart-next": "237" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "186", "--chart-from": "305", "--chart-to": "237", "--chart-next": "73" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "305", "--chart-from": "237", "--chart-to": "73", "--chart-next": "209" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "237", "--chart-from": "73", "--chart-to": "209", "--chart-next": "214" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "73", "--chart-from": "209", "--chart-to": "214" } as React.CSSProperties}></span>
              </div>
              <div className="chart-series" style={{ "--chart-color": "var(--chart-2)" } as React.CSSProperties}>
                <span className="chart-segment" style={{ "--chart-from": "80", "--chart-to": "200", "--chart-next": "120" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "80", "--chart-from": "200", "--chart-to": "120", "--chart-next": "190" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "200", "--chart-from": "120", "--chart-to": "190", "--chart-next": "130" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "120", "--chart-from": "190", "--chart-to": "130", "--chart-next": "140" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "190", "--chart-from": "130", "--chart-to": "140" } as React.CSSProperties}></span>
              </div>
              <div className="chart-points" role="list">
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-dot" style={{ "--chart-value": "186", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "80", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Jan</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">January</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">186</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">80</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-dot" style={{ "--chart-value": "305", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "200", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Feb</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">February</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">305</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-dot" style={{ "--chart-value": "237", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "120", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Mar</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">March</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">237</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">120</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-dot" style={{ "--chart-value": "73", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "190", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Apr</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">April</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">73</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-dot" style={{ "--chart-value": "209", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "130", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">May</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">209</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">130</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-dot" style={{ "--chart-value": "214", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "140", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Jun</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">June</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">214</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">140</span>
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
