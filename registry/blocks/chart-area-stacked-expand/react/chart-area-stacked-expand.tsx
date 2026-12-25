import * as React from "react";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

export function ChartAreaStackedExpand() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Area Chart - Stacked Expanded</CardTitle>
        <CardDescription>Showing total visitors for the last 6 months</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer>
          <div className="chart-plot" role="group" aria-label="Desktop, mobile and other visitors as shares of the total, January to June 2024">
            <div className="chart-area chart-smooth" style={{ "--chart-max": "100" } as React.CSSProperties}>
              <div className="chart-grid"></div>
              <div className="chart-series" style={{ "--chart-color": "var(--chart-3)" } as React.CSSProperties}>
                <span className="chart-segment" style={{ "--chart-from": "14.469", "--chart-to": "16.529", "--chart-next": "29.586" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "14.469", "--chart-from": "16.529", "--chart-to": "29.586", "--chart-next": "15.974" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "16.529", "--chart-from": "29.586", "--chart-to": "15.974", "--chart-next": "22.779" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "29.586", "--chart-from": "15.974", "--chart-to": "22.779", "--chart-next": "31.128" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "15.974", "--chart-from": "22.779", "--chart-to": "31.128" } as React.CSSProperties}></span>
              </div>
              <div className="chart-series" style={{ "--chart-color": "var(--chart-2)" } as React.CSSProperties}>
                <span className="chart-segment" style={{ "--chart-from": "40.193", "--chart-to": "49.587", "--chart-next": "53.254", "--chart-base-from": "14.469", "--chart-base-to": "16.529", "--chart-base-next": "29.586" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "40.193", "--chart-from": "49.587", "--chart-to": "53.254", "--chart-next": "76.677", "--chart-base-prev": "14.469", "--chart-base-from": "16.529", "--chart-base-to": "29.586", "--chart-base-next": "15.974" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "49.587", "--chart-from": "53.254", "--chart-to": "76.677", "--chart-next": "52.392", "--chart-base-prev": "16.529", "--chart-base-from": "29.586", "--chart-base-to": "15.974", "--chart-base-next": "22.779" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "53.254", "--chart-from": "76.677", "--chart-to": "52.392", "--chart-next": "58.366", "--chart-base-prev": "29.586", "--chart-base-from": "15.974", "--chart-base-to": "22.779", "--chart-base-next": "31.128" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "76.677", "--chart-from": "52.392", "--chart-to": "58.366", "--chart-base-prev": "15.974", "--chart-base-from": "22.779", "--chart-base-to": "31.128" } as React.CSSProperties}></span>
              </div>
              <div className="chart-series" style={{ "--chart-color": "var(--chart-1)" } as React.CSSProperties}>
                <span className="chart-segment" style={{ "--chart-from": "100", "--chart-to": "100", "--chart-next": "100", "--chart-base-from": "40.193", "--chart-base-to": "49.587", "--chart-base-next": "53.254" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "100", "--chart-from": "100", "--chart-to": "100", "--chart-next": "100", "--chart-base-prev": "40.193", "--chart-base-from": "49.587", "--chart-base-to": "53.254", "--chart-base-next": "76.677" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "100", "--chart-from": "100", "--chart-to": "100", "--chart-next": "100", "--chart-base-prev": "49.587", "--chart-base-from": "53.254", "--chart-base-to": "76.677", "--chart-base-next": "52.392" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "100", "--chart-from": "100", "--chart-to": "100", "--chart-next": "100", "--chart-base-prev": "53.254", "--chart-base-from": "76.677", "--chart-base-to": "52.392", "--chart-base-next": "58.366" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "100", "--chart-from": "100", "--chart-to": "100", "--chart-base-prev": "76.677", "--chart-base-from": "52.392", "--chart-base-to": "58.366" } as React.CSSProperties}></span>
              </div>
              <div className="chart-points" role="list">
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-dot" style={{ "--chart-value": "14.469", "--chart-color": "var(--chart-3)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "40.193", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "100", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Jan</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">January</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--chart-indicator": "var(--chart-3)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Other</span>
                        <span className="chart-tooltip-value">45</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">80</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">186</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-dot" style={{ "--chart-value": "16.529", "--chart-color": "var(--chart-3)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "49.587", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "100", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Feb</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">February</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--chart-indicator": "var(--chart-3)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Other</span>
                        <span className="chart-tooltip-value">100</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">305</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-dot" style={{ "--chart-value": "29.586", "--chart-color": "var(--chart-3)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "53.254", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "100", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Mar</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">March</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--chart-indicator": "var(--chart-3)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Other</span>
                        <span className="chart-tooltip-value">150</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">120</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">237</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-dot" style={{ "--chart-value": "15.974", "--chart-color": "var(--chart-3)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "76.677", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "100", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Apr</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">April</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--chart-indicator": "var(--chart-3)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Other</span>
                        <span className="chart-tooltip-value">50</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">73</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-dot" style={{ "--chart-value": "22.779", "--chart-color": "var(--chart-3)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "52.392", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "100", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">May</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--chart-indicator": "var(--chart-3)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Other</span>
                        <span className="chart-tooltip-value">100</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">130</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">209</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-dot" style={{ "--chart-value": "31.128", "--chart-color": "var(--chart-3)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "58.366", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "100", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Jun</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">June</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--chart-indicator": "var(--chart-3)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Other</span>
                        <span className="chart-tooltip-value">160</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">140</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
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
