"use client";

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

const raw = [
  { key: "chrome", name: "Chrome", value: 275, color: "var(--chart-1)" },
  { key: "safari", name: "Safari", value: 200, color: "var(--chart-2)" },
  { key: "firefox", name: "Firefox", value: 187, color: "var(--chart-3)" },
  { key: "edge", name: "Edge", value: 173, color: "var(--chart-4)" },
  { key: "other", name: "Other", value: 90, color: "var(--chart-5)" },
];

const total = raw.reduce((sum, d) => sum + d.value, 0);
const slices = raw.reduce<
  { key: string; name: string; value: number; color: string; from: number; to: number }[]
>((acc, item) => {
  const from = acc.length ? acc[acc.length - 1].to : 0;
  acc.push({ ...item, from, to: from + item.value });
  return acc;
}, []);

const vars = (values: Record<string, number | string | undefined>) => values as React.CSSProperties;

export default function Page() {
  const [selected, setSelected] = React.useState(slices[0].key);
  const active = slices.find((s) => s.key === selected) ?? slices[0];

  return (
    <section className="px-7 py-11">
      <Row>
        <Col span={12} lg={8} style={{ marginInline: "auto" }}>
          <Card>
            <CardHeader>
              <CardTitle>Visitors by browser</CardTitle>
              <CardDescription>Select a segment to focus the center total</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer style={vars({ "--sb-chart-polar-size": "16rem" })}>
                <div className="chart-plot" role="group" aria-label="Donut chart of visitors by browser">
                  <div
                    className="chart-pie"
                    style={vars({
                      "--sb-chart-max": total,
                      "--sb-chart-sector-gap": "5px",
                      "--sb-chart-active-offset": "0.04",
                    })}
                  >
                    <div className="chart-points" role="list">
                      {slices.map((s) => (
                        <div
                          key={s.key}
                          className="chart-point"
                          role="listitem"
                          data-chart-active={selected === s.key ? "1" : undefined}
                          style={vars({
                            "--sb-chart-from": s.from || undefined,
                            "--sb-chart-to": s.to,
                            "--sb-chart-inner": 0.48,
                            "--sb-chart-series-color": s.color,
                          })}
                        >
                          <span
                            className={`chart-sector${selected === s.key ? " active" : ""}`}
                            role="button"
                            tabIndex={0}
                            aria-label={`${s.name}: ${s.value}`}
                            aria-pressed={selected === s.key}
                            onClick={() => setSelected(s.key)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setSelected(s.key);
                              }
                            }}
                          />
                          <ChartTooltip>
                            <ChartTooltipContent>
                              <div className="chart-tooltip-item">
                                <span
                                  className="chart-tooltip-indicator chart-tooltip-indicator-dot"
                                  style={vars({ "--sb-chart-indicator": s.color })}
                                />
                                <span className="chart-tooltip-name">{s.name}</span>
                                <span className="chart-tooltip-value">{s.value.toLocaleString("en-US")}</span>
                              </div>
                            </ChartTooltipContent>
                          </ChartTooltip>
                        </div>
                      ))}
                    </div>
                    <div className="chart-center">
                      <span className="chart-center-value">{active.value.toLocaleString("en-US")}</span>
                      <span className="chart-center-label">{active.name}</span>
                    </div>
                  </div>
                </div>
                <ChartLegend>
                  <ChartLegendContent>
                    {slices.map((s) => (
                      <button
                        key={s.key}
                        type="button"
                        className={`chart-legend-item border-0 bg-transparent p-0${selected === s.key ? "" : " fg-3"}`}
                        aria-pressed={selected === s.key}
                        onClick={() => setSelected(s.key)}
                      >
                        <span className="chart-legend-swatch" style={{ backgroundColor: s.color, opacity: selected === s.key ? 1 : 0.55 }} />
                        {s.name}
                      </button>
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
