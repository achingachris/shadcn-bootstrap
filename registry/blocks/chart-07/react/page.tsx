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

type SeriesKey = "direct" | "organic" | "referral";

const seriesMeta: { key: SeriesKey; label: string; color: string }[] = [
  { key: "direct", label: "Direct", color: "var(--chart-1)" },
  { key: "organic", label: "Organic", color: "var(--chart-2)" },
  { key: "referral", label: "Referral", color: "var(--chart-3)" },
];

const data = [
  { tick: "Jan", label: "January", direct: 120, organic: 90, referral: 40 },
  { tick: "Feb", label: "February", direct: 140, organic: 110, referral: 55 },
  { tick: "Mar", label: "March", direct: 130, organic: 100, referral: 48 },
  { tick: "Apr", label: "April", direct: 160, organic: 125, referral: 62 },
  { tick: "May", label: "May", direct: 150, organic: 118, referral: 58 },
  { tick: "Jun", label: "June", direct: 170, organic: 135, referral: 70 },
];

const vars = (values: Record<string, number | string | undefined>) => values as React.CSSProperties;

export default function Page() {
  const [active, setActive] = React.useState<SeriesKey[]>(["direct", "organic", "referral"]);
  const visible = seriesMeta.filter((s) => active.includes(s.key));
  const max =
    Math.ceil(
      Math.max(...data.map((d) => visible.reduce((sum, s) => sum + d[s.key], 0))) / 50,
    ) * 50 || 100;

  function toggle(key: SeriesKey) {
    setActive((prev) => {
      if (prev.includes(key)) {
        if (prev.length === 1) return prev;
        return prev.filter((k) => k !== key);
      }
      return [...prev, key];
    });
  }

  return (
    <section className="px-7 py-11">
      <Row>
        <Col span={12} lg={10} style={{ marginInline: "auto" }}>
          <Card>
            <CardHeader>
              <CardTitle>Acquisition mix</CardTitle>
              <CardDescription>Click a legend item to filter the stack</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer style={vars({ "--sb-chart-aspect-ratio": "auto", "--sb-chart-min-height": "16rem" })}>
                <div className="chart-plot" role="group" aria-label="Stacked acquisition by month">
                  <div
                    className="chart-bars chart-bars-stacked"
                    style={vars({ "--sb-chart-max": max, "--sb-chart-bar-radius": "4px" })}
                  >
                    <div className="chart-grid" />
                    <div className="chart-points" role="list">
                      {data.map((point) => (
                        <div key={point.tick} className="chart-point" role="listitem" tabIndex={0}>
                          {visible.map((s) => (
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
                              {visible.map((s) => (
                                <div key={s.key} className="chart-tooltip-item">
                                  <span
                                    className="chart-tooltip-indicator chart-tooltip-indicator-dot"
                                    style={vars({ "--sb-chart-indicator": s.color })}
                                  />
                                  <span className="chart-tooltip-name">{s.label}</span>
                                  <span className="chart-tooltip-value">{point[s.key]}</span>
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
                    {seriesMeta.map((s) => (
                      <button
                        key={s.key}
                        type="button"
                        className="chart-legend-item border-0 bg-transparent p-0"
                        aria-pressed={active.includes(s.key)}
                        onClick={() => toggle(s.key)}
                        style={{ opacity: active.includes(s.key) ? 1 : 0.4 }}
                      >
                        <span className="chart-legend-swatch" style={{ backgroundColor: s.color }} />
                        {s.label}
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
