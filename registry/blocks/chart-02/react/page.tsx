import * as React from "react";
import { TrendingUp } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
  { tick: "Mon", label: "Monday", current: 186, previous: 160 },
  { tick: "Tue", label: "Tuesday", current: 220, previous: 190 },
  { tick: "Wed", label: "Wednesday", current: 198, previous: 210 },
  { tick: "Thu", label: "Thursday", current: 250, previous: 205 },
  { tick: "Fri", label: "Friday", current: 278, previous: 230 },
  { tick: "Sat", label: "Saturday", current: 240, previous: 215 },
  { tick: "Sun", label: "Sunday", current: 210, previous: 185 },
];

const series = [
  { key: "previous" as const, label: "Last week", color: "var(--chart-2)", fillOpacity: 0.25 },
  { key: "current" as const, label: "This week", color: "var(--chart-1)", fillOpacity: 0.45 },
];

const vars = (values: Record<string, number | string | undefined>) => values as React.CSSProperties;
const max = 320;

export default function Page() {
  return (
    <section className="px-7 py-11">
      <Row>
        <Col span={12} lg={10} style={{ marginInline: "auto" }}>
          <Card>
            <CardHeader>
              <CardTitle>Weekly revenue</CardTitle>
              <CardDescription>This week against the same days last week</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer style={vars({ "--sb-chart-aspect-ratio": "auto", "--sb-chart-min-height": "16rem" })}>
                <div className="chart-plot" role="group" aria-label="Revenue this week versus last week">
                  <div className="chart-area chart-smooth chart-gradient" style={vars({ "--sb-chart-max": max })}>
                    <div className="chart-grid" />
                    {series.map((s) => (
                      <div
                        key={s.key}
                        className="chart-series"
                        style={vars({ "--sb-chart-series-color": s.color, "--sb-chart-fill-opacity": s.fillOpacity })}
                      >
                        {data.slice(1).map((_, i) => (
                          <span
                            key={i}
                            className="chart-segment"
                            style={vars({
                              "--sb-chart-prev": data[i - 1]?.[s.key],
                              "--sb-chart-from": data[i][s.key],
                              "--sb-chart-to": data[i + 1][s.key],
                              "--sb-chart-next": data[i + 2]?.[s.key],
                            })}
                          />
                        ))}
                      </div>
                    ))}
                    <div className="chart-points" role="list">
                      {data.map((point) => (
                        <div key={point.label} className="chart-point" role="listitem" tabIndex={0}>
                          {series.map((s) => (
                            <span
                              key={s.key}
                              className="chart-dot"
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
                                    ${point[s.key].toLocaleString("en-US")}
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
            <CardFooter className="d-flex flex-column align-items-start gap-1 small">
              <div className="d-flex align-items-center gap-2 fw-medium">
                Up 12% week over week
                <TrendingUp size={16} aria-hidden="true" />
              </div>
              <div className="fg-3">Friday remains the peak for both periods</div>
            </CardFooter>
          </Card>
        </Col>
      </Row>
    </section>
  );
}
