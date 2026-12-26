import * as React from "react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

export function ChartBarInteractive() {
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Bar Chart - Interactive</CardTitle>
          <CardDescription>Showing total visitors for the last 3 months</CardDescription>
        </div>
        <div className="chart-tabs" role="radiogroup" aria-label="Series">
          <label className="chart-tab">
            <input type="radio" name="bar-interactive-series" value="desktop" defaultChecked />
            <span className="chart-tab-label">Desktop</span>
            <span className="chart-tab-value">24,828</span>
          </label>
          <label className="chart-tab">
            <input type="radio" name="bar-interactive-series" value="mobile" />
            <span className="chart-tab-label">Mobile</span>
            <span className="chart-tab-value">25,010</span>
          </label>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer style={{ "--sb-chart-aspect-ratio": "auto", "--sb-chart-min-height": "15.625rem" } as React.CSSProperties}>
          <div className="chart-plot" role="group" aria-label="Page views per day, April to June 2024">
            <div className="chart-bars chart-cursor" style={{ "--sb-chart-max": "600", "--sb-chart-padding-x": "0.75rem", "--sb-chart-bar-radius": "0" } as React.CSSProperties}>
              <div className="chart-grid"></div>
              <div className="chart-points" role="list">
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "222", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "150" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Apr 1</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 1, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">222</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">150</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "97", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "180" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 2, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">97</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "167", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "120" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 3, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">167</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">120</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "242", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "260" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 4, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">242</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">260</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "373", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "290" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 5, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">373</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">290</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "301", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "340" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 6, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">301</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">340</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "245", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "180" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 7, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">245</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "409", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "320" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 8, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">409</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">320</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "59", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "110" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Apr 9</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 9, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">59</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">110</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "261", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "190" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 10, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">261</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "327", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "350" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 11, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">327</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">350</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "292", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "210" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 12, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">292</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">210</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "342", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "380" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 13, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">342</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "137", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "220" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 14, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">137</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">220</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "120", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "170" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 15, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">120</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">170</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "138", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "190" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 16, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">138</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "446", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "360" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Apr 17</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 17, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">446</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">360</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "364", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "410" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 18, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">364</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">410</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "243", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "180" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 19, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">243</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "89", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "150" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 20, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">89</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">150</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "137", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "200" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 21, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">137</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "224", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "170" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 22, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">224</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">170</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "138", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "230" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 23, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">138</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">230</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "387", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "290" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 24, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">387</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">290</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "215", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "250" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Apr 25</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 25, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">215</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">250</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "75", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "130" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 26, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">75</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">130</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "383", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "420" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 27, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">383</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "122", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "180" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 28, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">122</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "315", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "240" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 29, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">315</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">240</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "454", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "380" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 30, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">454</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "165", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "220" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 1, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">165</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">220</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "293", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "310" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 2, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">293</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">310</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "247", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "190" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">May 3</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 3, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">247</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "385", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "420" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 4, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">385</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "481", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "390" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 5, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">481</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">390</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "498", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "520" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 6, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">498</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">520</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "388", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "300" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 7, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">388</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">300</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "149", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "210" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 8, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">149</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">210</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "227", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "180" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 9, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">227</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "293", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "330" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 10, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">293</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">330</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "335", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "270" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">May 11</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 11, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">335</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">270</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "197", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "240" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 12, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">197</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">240</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "197", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "160" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 13, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">197</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">160</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "448", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "490" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 14, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">448</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">490</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "473", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "380" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 15, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">473</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "338", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "400" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 16, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">338</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">400</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "499", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "420" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 17, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">499</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "315", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "350" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 18, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">315</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">350</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "235", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "180" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">May 19</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 19, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">235</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "177", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "230" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 20, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">177</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">230</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "82", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "140" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 21, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">82</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">140</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "81", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "120" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 22, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">81</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">120</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "252", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "290" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 23, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">252</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">290</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "294", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "220" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 24, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">294</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">220</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "201", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "250" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 25, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">201</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">250</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "213", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "170" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 26, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">213</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">170</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "420", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "460" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">May 27</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 27, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">460</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "233", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "190" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 28, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">233</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "78", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "130" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 29, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">78</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">130</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "340", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "280" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 30, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">340</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">280</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "178", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "230" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 31, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">178</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">230</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "178", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "200" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 1, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">178</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "470", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "410" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 2, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">470</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">410</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "103", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "160" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 3, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">103</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">160</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "439", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "380" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Jun 4</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 4, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">439</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "88", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "140" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 5, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">88</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">140</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "294", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "250" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 6, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">294</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">250</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "323", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "370" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 7, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">323</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">370</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "385", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "320" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 8, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">385</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">320</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "438", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "480" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 9, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">438</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">480</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "155", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "200" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 10, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">155</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "92", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "150" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 11, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">92</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">150</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "492", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "420" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Jun 12</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 12, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">492</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "81", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "130" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 13, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">81</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">130</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "426", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "380" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 14, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">426</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "307", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "350" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 15, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">307</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">350</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "371", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "310" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 16, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">371</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">310</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "475", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "520" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 17, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">475</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">520</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "107", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "170" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 18, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">107</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">170</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "341", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "290" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 19, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">341</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">290</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "408", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "450" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Jun 20</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 20, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">408</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">450</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "169", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "210" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 21, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">169</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">210</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "317", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "270" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 22, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">317</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">270</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "480", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "530" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 23, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">480</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">530</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "132", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "180" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 24, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">132</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "141", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "190" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 25, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">141</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "434", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "380" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 26, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">434</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "448", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "490" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 27, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">448</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">490</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "149", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "200" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Jun 28</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 28, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">149</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "103", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "160" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 29, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">103</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">160</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--sb-chart-value": "446", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--sb-chart-value": "400" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 30, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">446</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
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
