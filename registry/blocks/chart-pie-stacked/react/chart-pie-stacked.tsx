import * as React from "react";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

export function ChartPieStacked() {
  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle>Pie Chart - Stacked</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer>
          <div className="chart-plot" role="group" aria-label="Desktop and mobile visitors by month">
            <div className="chart-pie" style={{ "--sb-chart-max": "100" } as React.CSSProperties}>
              <div className="chart-points" role="list">
                <div className="chart-point" role="listitem" style={{ "--sb-chart-to": "16.757", "--sb-chart-outer": "0.48", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}>
                  <span className="chart-sector" tabIndex={0} role="img" aria-label="Desktop, January: 186"></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name"><span className="chart-tooltip-label">Desktop</span><span>January</span></span>
                        <span className="chart-tooltip-value">186</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" style={{ "--sb-chart-from": "16.757", "--sb-chart-to": "44.234", "--sb-chart-outer": "0.48", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}>
                  <span className="chart-sector" tabIndex={0} role="img" aria-label="Desktop, February: 305"></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name"><span className="chart-tooltip-label">Desktop</span><span>February</span></span>
                        <span className="chart-tooltip-value">305</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" style={{ "--sb-chart-from": "44.234", "--sb-chart-to": "65.586", "--sb-chart-outer": "0.48", "--sb-chart-series-color": "var(--chart-3)" } as React.CSSProperties}>
                  <span className="chart-sector" tabIndex={0} role="img" aria-label="Desktop, March: 237"></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-3)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name"><span className="chart-tooltip-label">Desktop</span><span>March</span></span>
                        <span className="chart-tooltip-value">237</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" style={{ "--sb-chart-from": "65.586", "--sb-chart-to": "81.171", "--sb-chart-outer": "0.48", "--sb-chart-series-color": "var(--chart-4)" } as React.CSSProperties}>
                  <span className="chart-sector" tabIndex={0} role="img" aria-label="Desktop, April: 173"></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-4)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name"><span className="chart-tooltip-label">Desktop</span><span>April</span></span>
                        <span className="chart-tooltip-value">173</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" style={{ "--sb-chart-from": "81.171", "--sb-chart-to": "100", "--sb-chart-outer": "0.48", "--sb-chart-series-color": "var(--chart-5)" } as React.CSSProperties}>
                  <span className="chart-sector" tabIndex={0} role="img" aria-label="Desktop, May: 209"></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-5)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name"><span className="chart-tooltip-label">Desktop</span><span>May</span></span>
                        <span className="chart-tooltip-value">209</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" style={{ "--sb-chart-to": "11.111", "--sb-chart-inner": "0.56", "--sb-chart-outer": "0.72", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}>
                  <span className="chart-sector" tabIndex={0} role="img" aria-label="Mobile, January: 80"></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name"><span className="chart-tooltip-label">Mobile</span><span>January</span></span>
                        <span className="chart-tooltip-value">80</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" style={{ "--sb-chart-from": "11.111", "--sb-chart-to": "38.889", "--sb-chart-inner": "0.56", "--sb-chart-outer": "0.72", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}>
                  <span className="chart-sector" tabIndex={0} role="img" aria-label="Mobile, February: 200"></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name"><span className="chart-tooltip-label">Mobile</span><span>February</span></span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" style={{ "--sb-chart-from": "38.889", "--sb-chart-to": "55.556", "--sb-chart-inner": "0.56", "--sb-chart-outer": "0.72", "--sb-chart-series-color": "var(--chart-3)" } as React.CSSProperties}>
                  <span className="chart-sector" tabIndex={0} role="img" aria-label="Mobile, March: 120"></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-3)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name"><span className="chart-tooltip-label">Mobile</span><span>March</span></span>
                        <span className="chart-tooltip-value">120</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" style={{ "--sb-chart-from": "55.556", "--sb-chart-to": "81.944", "--sb-chart-inner": "0.56", "--sb-chart-outer": "0.72", "--sb-chart-series-color": "var(--chart-4)" } as React.CSSProperties}>
                  <span className="chart-sector" tabIndex={0} role="img" aria-label="Mobile, April: 190"></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-4)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name"><span className="chart-tooltip-label">Mobile</span><span>April</span></span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" style={{ "--sb-chart-from": "81.944", "--sb-chart-to": "100", "--sb-chart-inner": "0.56", "--sb-chart-outer": "0.72", "--sb-chart-series-color": "var(--chart-5)" } as React.CSSProperties}>
                  <span className="chart-sector" tabIndex={0} role="img" aria-label="Mobile, May: 130"></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-line" style={{ "--sb-chart-indicator": "var(--chart-5)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name"><span className="chart-tooltip-label">Mobile</span><span>May</span></span>
                        <span className="chart-tooltip-value">130</span>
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
