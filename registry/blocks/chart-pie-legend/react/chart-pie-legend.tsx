import * as React from "react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartLegend, ChartLegendContent } from "@/components/ui/chart";

export function ChartPieLegend() {
  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle>Pie Chart - Legend</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer>
          <div className="chart-plot" role="group" aria-label="Visitors by browser">
            <div className="chart-pie" style={{ "--sb-chart-max": "925" } as React.CSSProperties}>
              <div className="chart-points" role="list">
                <div className="chart-point" role="listitem" style={{ "--sb-chart-to": "275", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}>
                  <span className="chart-sector" tabIndex={0} role="img" aria-label="Chrome: 275"></span>
                </div>
                <div className="chart-point" role="listitem" style={{ "--sb-chart-from": "275", "--sb-chart-to": "475", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}>
                  <span className="chart-sector" tabIndex={0} role="img" aria-label="Safari: 200"></span>
                </div>
                <div className="chart-point" role="listitem" style={{ "--sb-chart-from": "475", "--sb-chart-to": "662", "--sb-chart-series-color": "var(--chart-3)" } as React.CSSProperties}>
                  <span className="chart-sector" tabIndex={0} role="img" aria-label="Firefox: 187"></span>
                </div>
                <div className="chart-point" role="listitem" style={{ "--sb-chart-from": "662", "--sb-chart-to": "835", "--sb-chart-series-color": "var(--chart-4)" } as React.CSSProperties}>
                  <span className="chart-sector" tabIndex={0} role="img" aria-label="Edge: 173"></span>
                </div>
                <div className="chart-point" role="listitem" style={{ "--sb-chart-from": "835", "--sb-chart-to": "925", "--sb-chart-series-color": "var(--chart-5)" } as React.CSSProperties}>
                  <span className="chart-sector" tabIndex={0} role="img" aria-label="Other: 90"></span>
                </div>
              </div>
            </div>
          </div>
          <ChartLegend>
            <ChartLegendContent style={{ "--sb-chart-legend-item-basis": "25%" } as React.CSSProperties}>
              <div className="chart-legend-item">
                <span className="chart-legend-swatch" style={{ backgroundColor: "var(--chart-1)" }}></span>
                Chrome
              </div>
              <div className="chart-legend-item">
                <span className="chart-legend-swatch" style={{ backgroundColor: "var(--chart-2)" }}></span>
                Safari
              </div>
              <div className="chart-legend-item">
                <span className="chart-legend-swatch" style={{ backgroundColor: "var(--chart-3)" }}></span>
                Firefox
              </div>
              <div className="chart-legend-item">
                <span className="chart-legend-swatch" style={{ backgroundColor: "var(--chart-4)" }}></span>
                Edge
              </div>
              <div className="chart-legend-item">
                <span className="chart-legend-swatch" style={{ backgroundColor: "var(--chart-5)" }}></span>
                Other
              </div>
            </ChartLegendContent>
          </ChartLegend>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
