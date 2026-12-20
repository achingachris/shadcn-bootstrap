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
            <div className="chart-bars chart-cursor" style={{ "--chart-max": "600", "--sb-chart-padding-x": "0.75rem", "--sb-chart-bar-radius": "0" } as React.CSSProperties}>
              <div className="chart-grid"></div>
              <div className="chart-points" role="list">
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "222", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "150" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Apr 1</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 1, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">222</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">150</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "97", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "180" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 2, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">97</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "167", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "120" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 3, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">167</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">120</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "242", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "260" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 4, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">242</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">260</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "373", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "290" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 5, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">373</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">290</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "301", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "340" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 6, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">301</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">340</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "245", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "180" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 7, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">245</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "409", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "320" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 8, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">409</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">320</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "59", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "110" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Apr 9</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 9, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">59</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">110</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "261", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "190" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 10, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">261</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "327", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "350" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 11, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">327</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">350</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "292", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "210" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 12, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">292</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">210</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "342", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "380" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 13, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">342</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "137", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "220" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 14, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">137</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">220</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "120", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "170" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 15, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">120</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">170</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "138", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "190" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 16, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">138</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "446", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "360" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Apr 17</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 17, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">446</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">360</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "364", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "410" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 18, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">364</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">410</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "243", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "180" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 19, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">243</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "89", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "150" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 20, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">89</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">150</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "137", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "200" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 21, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">137</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "224", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "170" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 22, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">224</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">170</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "138", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "230" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 23, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">138</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">230</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "387", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "290" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 24, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">387</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">290</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "215", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "250" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Apr 25</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 25, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">215</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">250</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "75", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "130" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 26, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">75</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">130</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "383", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "420" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 27, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">383</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "122", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "180" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 28, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">122</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "315", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "240" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 29, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">315</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">240</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "454", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "380" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 30, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">454</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "165", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "220" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 1, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">165</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">220</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "293", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "310" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 2, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">293</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">310</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "247", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "190" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">May 3</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 3, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">247</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "385", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "420" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 4, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">385</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "481", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "390" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 5, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">481</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">390</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "498", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "520" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 6, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">498</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">520</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "388", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "300" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 7, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">388</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">300</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "149", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "210" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 8, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">149</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">210</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "227", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "180" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 9, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">227</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "293", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "330" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 10, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">293</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">330</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "335", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "270" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">May 11</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 11, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">335</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">270</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "197", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "240" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 12, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">197</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">240</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "197", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "160" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 13, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">197</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">160</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "448", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "490" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 14, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">448</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">490</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "473", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "380" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 15, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">473</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "338", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "400" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 16, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">338</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">400</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "499", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "420" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 17, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">499</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "315", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "350" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 18, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">315</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">350</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "235", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "180" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">May 19</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 19, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">235</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "177", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "230" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 20, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">177</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">230</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "82", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "140" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 21, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">82</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">140</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "81", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "120" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 22, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">81</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">120</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "252", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "290" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 23, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">252</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">290</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "294", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "220" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 24, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">294</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">220</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "201", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "250" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 25, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">201</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">250</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "213", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "170" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 26, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">213</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">170</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "420", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "460" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">May 27</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 27, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">460</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "233", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "190" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 28, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">233</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "78", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "130" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 29, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">78</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">130</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "340", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "280" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 30, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">340</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">280</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "178", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "230" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 31, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">178</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">230</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "178", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "200" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 1, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">178</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "470", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "410" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 2, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">470</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">410</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "103", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "160" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 3, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">103</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">160</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "439", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "380" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Jun 4</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 4, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">439</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "88", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "140" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 5, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">88</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">140</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "294", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "250" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 6, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">294</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">250</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "323", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "370" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 7, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">323</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">370</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "385", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "320" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 8, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">385</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">320</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "438", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "480" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 9, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">438</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">480</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "155", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "200" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 10, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">155</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "92", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "150" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 11, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">92</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">150</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "492", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "420" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Jun 12</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 12, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">492</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "81", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "130" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 13, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">81</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">130</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "426", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "380" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 14, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">426</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "307", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "350" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 15, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">307</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">350</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "371", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "310" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 16, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">371</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">310</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "475", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "520" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 17, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">475</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">520</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "107", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "170" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 18, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">107</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">170</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "341", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "290" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 19, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">341</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">290</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "408", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "450" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Jun 20</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 20, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">408</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">450</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "169", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "210" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 21, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">169</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">210</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "317", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "270" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 22, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">317</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">270</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "480", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "530" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 23, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">480</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">530</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "132", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "180" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 24, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">132</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "141", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "190" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 25, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">141</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "434", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "380" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 26, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">434</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "448", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "490" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 27, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">448</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">490</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "149", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "200" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Jun 28</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 28, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">149</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "103", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "160" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 29, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">103</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">160</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-bar" data-chart-show="1" style={{ "--chart-value": "446", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-bar" data-chart-show="2" style={{ "--chart-value": "400" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 30, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">446</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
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
