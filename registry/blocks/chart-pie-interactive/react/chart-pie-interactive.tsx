import * as React from "react";

import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

export function ChartPieInteractive() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Pie Chart - Interactive</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
        <CardAction>
          <NativeSelect size="sm" className="chart-select" aria-label="Month">
            <NativeSelectOption value="january">January</NativeSelectOption>
            <NativeSelectOption value="february">February</NativeSelectOption>
            <NativeSelectOption value="march">March</NativeSelectOption>
            <NativeSelectOption value="april">April</NativeSelectOption>
            <NativeSelectOption value="may">May</NativeSelectOption>
          </NativeSelect>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ChartContainer style={{ "--sb-chart-polar-size": "18.75rem" } as React.CSSProperties}>
          <div className="chart-plot" role="group" aria-label="Desktop visitors by month">
            <div className="chart-pie" style={{ "--sb-chart-max": "1110", "--sb-chart-polar-size": "18.75rem", "--sb-chart-sector-gap": "5px", "--sb-chart-active-offset": "0.0667", "--sb-chart-active-ring": "0.0867" } as React.CSSProperties}>
              <div className="chart-points" role="list">
                <div className="chart-point" role="listitem" data-chart-active="1" style={{ "--sb-chart-to": "186", "--sb-chart-inner": "0.4", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}>
                  <span className="chart-sector" tabIndex={0} role="img" aria-label="January: 186"></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">January</span>
                        <span className="chart-tooltip-value">186</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" data-chart-active="2" style={{ "--sb-chart-from": "186", "--sb-chart-to": "491", "--sb-chart-inner": "0.4", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}>
                  <span className="chart-sector" tabIndex={0} role="img" aria-label="February: 305"></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">February</span>
                        <span className="chart-tooltip-value">305</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" data-chart-active="3" style={{ "--sb-chart-from": "491", "--sb-chart-to": "728", "--sb-chart-inner": "0.4", "--sb-chart-series-color": "var(--chart-3)" } as React.CSSProperties}>
                  <span className="chart-sector" tabIndex={0} role="img" aria-label="March: 237"></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-3)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">March</span>
                        <span className="chart-tooltip-value">237</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" data-chart-active="4" style={{ "--sb-chart-from": "728", "--sb-chart-to": "901", "--sb-chart-inner": "0.4", "--sb-chart-series-color": "var(--chart-4)" } as React.CSSProperties}>
                  <span className="chart-sector" tabIndex={0} role="img" aria-label="April: 173"></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-4)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">April</span>
                        <span className="chart-tooltip-value">173</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" data-chart-active="5" style={{ "--sb-chart-from": "901", "--sb-chart-to": "1110", "--sb-chart-inner": "0.4", "--sb-chart-series-color": "var(--chart-5)" } as React.CSSProperties}>
                  <span className="chart-sector" tabIndex={0} role="img" aria-label="May: 209"></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-5)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">May</span>
                        <span className="chart-tooltip-value">209</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
              </div>
              <div className="chart-center">
                <span className="chart-center-value" data-chart-active="1">186</span>
                <span className="chart-center-value" data-chart-active="2">305</span>
                <span className="chart-center-value" data-chart-active="3">237</span>
                <span className="chart-center-value" data-chart-active="4">173</span>
                <span className="chart-center-value" data-chart-active="5">209</span>
                <span className="chart-center-label">Visitors</span>
              </div>
            </div>
          </div>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
