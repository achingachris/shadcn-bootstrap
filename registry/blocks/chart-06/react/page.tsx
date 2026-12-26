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
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Col, Row } from "@/components/ui/grid";

const data = [
  { name: "Chrome", value: 275 },
  { name: "Safari", value: 200 },
  { name: "Firefox", value: 187 },
  { name: "Edge", value: 173 },
  { name: "Other", value: 90 },
].sort((a, b) => b.value - a.value);

const max = 300;
const vars = (values: Record<string, number | string | undefined>) => values as React.CSSProperties;
const colors = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <Row>
        <Col span={12} lg={8} style={{ marginInline: "auto" }}>
          <Card>
            <CardHeader>
              <CardTitle>Browser share</CardTitle>
              <CardDescription>Ranked by sessions this quarter</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer style={vars({ "--sb-chart-aspect-ratio": "auto", "--sb-chart-min-height": "18rem" })}>
                <div className="chart-plot" role="group" aria-label="Browser sessions ranked horizontally">
                  <div
                    className="chart-bars chart-bars-horizontal"
                    style={vars({
                      "--sb-chart-max": max,
                      "--sb-chart-bar-radius": "4px",
                      "--sb-chart-axis-width": "4.5rem",
                      "--sb-chart-label-offset": "0.5rem",
                      marginInlineEnd: "2.5rem",
                    })}
                  >
                    <div className="chart-grid" />
                    <div className="chart-points" role="list">
                      {data.map((point, i) => (
                        <div key={point.name} className="chart-point" role="listitem" tabIndex={0}>
                          <span
                            className="chart-bar"
                            style={vars({ "--sb-chart-value": point.value, "--sb-chart-series-color": colors[i] })}
                          >
                            <span className="chart-label">{point.value.toLocaleString("en-US")}</span>
                          </span>
                          <span className="chart-tick">{point.name}</span>
                          <ChartTooltip>
                            <ChartTooltipContent>
                              <div className="chart-tooltip-label">{point.name}</div>
                              <div className="chart-tooltip-item">
                                <span
                                  className="chart-tooltip-indicator chart-tooltip-indicator-dot"
                                  style={vars({ "--sb-chart-indicator": colors[i] })}
                                />
                                <span className="chart-tooltip-name">Sessions</span>
                                <span className="chart-tooltip-value">{point.value.toLocaleString("en-US")}</span>
                              </div>
                            </ChartTooltipContent>
                          </ChartTooltip>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ChartContainer>
            </CardContent>
          </Card>
        </Col>
      </Row>
    </section>
  );
}
