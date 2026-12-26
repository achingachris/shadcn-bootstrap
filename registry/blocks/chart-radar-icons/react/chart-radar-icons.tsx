import * as React from "react";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

export function ChartRadarIcons() {
  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle>Radar Chart - Icons</CardTitle>
        <CardDescription>Showing total visitors for the last 6 months</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer>
          <div className="chart-plot" role="group" aria-label="Desktop and mobile visitors, January to June 2024">
            <div className="chart-radar" style={{ "--sb-chart-axes": "6", "--sb-chart-max": "320" } as React.CSSProperties}>
              <div className="chart-radar-grid">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>
              <div className="chart-series" style={{ "--sb-chart-series-color": "var(--chart-1)", "--sb-chart-v1": "186", "--sb-chart-v2": "305", "--sb-chart-v3": "237", "--sb-chart-v4": "73", "--sb-chart-v5": "209", "--sb-chart-v6": "214" } as React.CSSProperties}></div>
              <div className="chart-series" style={{ "--sb-chart-series-color": "var(--chart-2)", "--sb-chart-fill-opacity": "1", "--sb-chart-v1": "80", "--sb-chart-v2": "200", "--sb-chart-v3": "120", "--sb-chart-v4": "190", "--sb-chart-v5": "130", "--sb-chart-v6": "140" } as React.CSSProperties}></div>
              <div className="chart-points" role="list">
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-tick">January</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">January</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">186</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">80</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-tick">February</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">February</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">305</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-tick">March</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">March</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">237</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">120</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-tick">April</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">April</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">73</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-tick">May</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">209</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">130</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" tabIndex={0}>
                  <span className="chart-tick">June</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">June</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">214</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">140</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
              </div>
            </div>
          </div>
          <ChartLegend>
            <ChartLegendContent>
              <div className="chart-legend-item">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 3H5"></path><path d="M12 21V7"></path><path d="m6 15 6 6 6-6"></path></svg>
                Desktop
              </div>
              <div className="chart-legend-item">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m18 9-6-6-6 6"></path><path d="M12 3v14"></path><path d="M5 21h14"></path></svg>
                Mobile
              </div>
            </ChartLegendContent>
          </ChartLegend>
        </ChartContainer>
      </CardContent>
      <CardFooter>
        <div className="d-flex flex-column align-items-center gap-2 small w-100">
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
