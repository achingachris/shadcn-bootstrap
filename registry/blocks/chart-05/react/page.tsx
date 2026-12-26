import * as React from "react";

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
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Col, Row } from "@/components/ui/grid";

import styles from "./page.module.css";

const data = [
  { tick: "Mon", label: "Monday", value: 142 },
  { tick: "Tue", label: "Tuesday", value: 168 },
  { tick: "Wed", label: "Wednesday", value: 210 },
  { tick: "Thu", label: "Thursday", value: 156 },
  { tick: "Fri", label: "Friday", value: 188 },
  { tick: "Sat", label: "Saturday", value: 124 },
  { tick: "Sun", label: "Sunday", value: 98 },
];

const average = Math.round(data.reduce((sum, d) => sum + d.value, 0) / data.length);
const max = 240;
const highlight = "Wed";
const vars = (values: Record<string, number | string | undefined>) => values as React.CSSProperties;

export default function Page() {
  return (
    <section className="px-7 py-11">
      <Row>
        <Col span={12} lg={10} style={{ marginInline: "auto" }}>
          <Card>
            <CardHeader>
              <CardTitle>Tickets closed</CardTitle>
              <CardDescription>Wednesday is highlighted against the weekly average</CardDescription>
            </CardHeader>
            <CardContent>
              <div className={styles.wrap}>
                <div className={styles.avg} style={{ bottom: `calc(${(average / max) * 100}% + 1.25rem)` }}>
                  <span className={styles.avgLabel}>Avg {average}</span>
                </div>
                <ChartContainer style={vars({ "--sb-chart-aspect-ratio": "auto", "--sb-chart-min-height": "16rem" })}>
                  <div className="chart-plot" role="group" aria-label="Tickets closed per weekday with average line">
                    <div className="chart-bars" style={vars({ "--sb-chart-max": max, "--sb-chart-bar-radius": "4px" })}>
                      <div className="chart-grid" />
                      <div className="chart-points" role="list">
                        {data.map((point) => {
                          const active = point.tick === highlight;
                          return (
                            <div key={point.tick} className="chart-point" role="listitem" tabIndex={0}>
                              <span
                                className={`chart-bar${active ? "" : ` ${styles.muted}`}`}
                                style={vars({
                                  "--sb-chart-value": point.value,
                                  "--sb-chart-series-color": active ? "var(--chart-1)" : "var(--chart-2)",
                                })}
                              />
                              <span className="chart-tick" aria-hidden="true">
                                {point.tick}
                              </span>
                              <ChartTooltip>
                                <ChartTooltipContent>
                                  <div className="chart-tooltip-label">{point.label}</div>
                                  <div className="chart-tooltip-item">
                                    <span
                                      className="chart-tooltip-indicator chart-tooltip-indicator-dot"
                                      style={vars({ "--sb-chart-indicator": "var(--chart-1)" })}
                                    />
                                    <span className="chart-tooltip-name">Closed</span>
                                    <span className="chart-tooltip-value">{point.value}</span>
                                  </div>
                                </ChartTooltipContent>
                              </ChartTooltip>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </ChartContainer>
              </div>
            </CardContent>
            <CardFooter className="small fg-3">Peak day is 37% above the weekly average</CardFooter>
          </Card>
        </Col>
      </Row>
    </section>
  );
}
