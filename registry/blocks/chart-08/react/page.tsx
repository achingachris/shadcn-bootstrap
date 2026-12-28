import * as React from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Col, Row } from "@/components/ui/grid";

const data = [
  { tick: "Q1", label: "Quarter 1", y2024: 420, y2025: 480 },
  { tick: "Q2", label: "Quarter 2", y2024: 460, y2025: 510 },
  { tick: "Q3", label: "Quarter 3", y2024: 390, y2025: 455 },
  { tick: "Q4", label: "Quarter 4", y2024: 520, y2025: 560 },
];

const series = [
  { key: "y2024" as const, label: "2024", color: "var(--chart-2)" },
  { key: "y2025" as const, label: "2025", color: "var(--chart-1)" },
];

const max = 600;
const vars = (values: Record<string, number | string | undefined>) => values as React.CSSProperties;

export default function Page() {
  return (
    <section className="px-7 py-11">
      <Row>
        <Col span={12} lg={10} style={{ marginInline: "auto" }}>
          <Card>
            <CardHeader>
              <CardTitle>Quarterly bookings</CardTitle>
              <CardDescription>2025 versus 2024 by quarter</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer style={vars({ "--sb-chart-aspect-ratio": "auto", "--sb-chart-min-height": "16rem" })}>
                <div className="chart-plot" role="group" aria-label="Bookings by quarter for 2024 and 2025">
                  <div className="chart-bars" style={vars({ "--sb-chart-max": max, "--sb-chart-bar-radius": "4px" })}>
                    <div className="chart-grid" />
                    <div className="chart-points" role="list">
                      {data.map((point) => (
                        <div key={point.tick} className="chart-point" role="listitem" tabIndex={0}>
                          {series.map((s) => (
                            <span
                              key={s.key}
                              className="chart-bar"
                              style={vars({ "--sb-chart-value": point[s.key], "--sb-chart-series-color": s.color })}
                            />
                          ))}
                          <span className="chart-tick" aria-hidden="true">
                            {point.tick}
                          </span>
                          <ChartTooltip>
                            <ChartTooltipContent>
                              <div className="chart-tooltip-label">{point.label}</div>
                              {series.map((s) => (
                                <div key={s.key} className="chart-tooltip-item">
                                  <span
                                    className="chart-tooltip-indicator chart-tooltip-indicator-dot"
                                    style={vars({ "--sb-chart-indicator": s.color })}
                                  />
                                  <span className="chart-tooltip-name">{s.label}</span>
                                  <span className="chart-tooltip-value">
                                    ${point[s.key].toLocaleString("en-US")}k
                                  </span>
                                </div>
                              ))}
                            </ChartTooltipContent>
                          </ChartTooltip>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <ChartLegend>
                  <ChartLegendContent>
                    {series.map((s) => (
                      <div key={s.key} className="chart-legend-item">
                        <span className="chart-legend-swatch" style={{ backgroundColor: s.color }} />
                        {s.label}
                      </div>
                    ))}
                  </ChartLegendContent>
                </ChartLegend>
              </ChartContainer>
            </CardContent>
          </Card>
        </Col>
      </Row>
    </section>
  );
}
