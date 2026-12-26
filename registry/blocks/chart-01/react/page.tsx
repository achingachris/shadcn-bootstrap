"use client";

import * as React from "react";

import {
  Card,
  CardAction,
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
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { TrendingUp } from "lucide-react";

const ranges = {
  "7d": { label: "7 days", points: [
    { tick: "Mon", desktop: 142, mobile: 98, label: "Monday" },
    { tick: "Tue", desktop: 168, mobile: 120, label: "Tuesday" },
    { tick: "Wed", desktop: 155, mobile: 110, label: "Wednesday" },
    { tick: "Thu", desktop: 190, mobile: 145, label: "Thursday" },
    { tick: "Fri", desktop: 210, mobile: 160, label: "Friday" },
    { tick: "Sat", desktop: 130, mobile: 180, label: "Saturday" },
    { tick: "Sun", desktop: 118, mobile: 170, label: "Sunday" },
  ]},
  "30d": { label: "30 days", points: [
    { tick: "W1", desktop: 820, mobile: 640, label: "Week 1" },
    { tick: "W2", desktop: 910, mobile: 700, label: "Week 2" },
    { tick: "W3", desktop: 860, mobile: 680, label: "Week 3" },
    { tick: "W4", desktop: 980, mobile: 760, label: "Week 4" },
  ]},
  "90d": { label: "90 days", points: [
    { tick: "Jan", desktop: 186, mobile: 80, label: "January" },
    { tick: "Feb", desktop: 305, mobile: 200, label: "February" },
    { tick: "Mar", desktop: 237, mobile: 120, label: "March" },
    { tick: "Apr", desktop: 273, mobile: 190, label: "April" },
    { tick: "May", desktop: 209, mobile: 130, label: "May" },
    { tick: "Jun", desktop: 214, mobile: 140, label: "June" },
  ]},
} as const;

type Range = keyof typeof ranges;
type SeriesKey = "desktop" | "mobile";

const seriesMeta: { key: SeriesKey; label: string; color: string }[] = [
  { key: "desktop", label: "Desktop", color: "var(--chart-1)" },
  { key: "mobile", label: "Mobile", color: "var(--chart-2)" },
];

const vars = (values: Record<string, number | string | undefined>) => values as React.CSSProperties;

export default function Page() {
  const [range, setRange] = React.useState<Range>("90d");
  const [active, setActive] = React.useState<SeriesKey[]>(["desktop", "mobile"]);
  const data = ranges[range].points;
  const visible = seriesMeta.filter((s) => active.includes(s.key));
  const max = Math.ceil(Math.max(...data.flatMap((p) => visible.map((s) => p[s.key]))) * 1.1 / 50) * 50 || 100;

  function toggleSeries(key: SeriesKey) {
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
              <CardTitle>Traffic by channel</CardTitle>
              <CardDescription>Sessions for the selected range</CardDescription>
              <CardAction>
                <ToggleGroup type="single" aria-label="Range" value={range} onValueChange={(v) => v && setRange(v as Range)} variant="outline" spacing={0}>
                  <ToggleGroupItem value="7d">7d</ToggleGroupItem>
                  <ToggleGroupItem value="30d">30d</ToggleGroupItem>
                  <ToggleGroupItem value="90d">90d</ToggleGroupItem>
                </ToggleGroup>
              </CardAction>
            </CardHeader>
            <CardContent>
              <ChartContainer style={vars({ "--sb-chart-aspect-ratio": "auto", "--sb-chart-min-height": "16rem" })}>
                <div className="chart-plot" role="group" aria-label={`Desktop and mobile sessions, ${ranges[range].label}`}>
                  <div className="chart-line chart-smooth" style={vars({ "--sb-chart-max": max })}>
                    <div className="chart-grid" />
                    {visible.map((s) => (
                      <div key={s.key} className="chart-series" style={vars({ "--sb-chart-series-color": s.color })}>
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
                          {visible.map((s) => (
                            <span key={s.key} className="chart-dot" style={vars({ "--sb-chart-value": point[s.key], "--sb-chart-series-color": s.color })} />
                          ))}
                          <span className="chart-tick" aria-hidden="true">{point.tick}</span>
                          <ChartTooltip>
                            <ChartTooltipContent>
                              <div className="chart-tooltip-label">{point.label}</div>
                              {visible.map((s) => (
                                <div key={s.key} className="chart-tooltip-item">
                                  <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={vars({ "--sb-chart-indicator": s.color })} />
                                  <span className="chart-tooltip-name">{s.label}</span>
                                  <span className="chart-tooltip-value">{point[s.key].toLocaleString("en-US")}</span>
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
                        onClick={() => toggleSeries(s.key)}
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
            <CardFooter className="d-flex flex-column align-items-start gap-1 small">
              <div className="d-flex align-items-center gap-2 fw-medium">
                Up 5.2% vs prior range
                <TrendingUp size={16} aria-hidden="true" />
              </div>
              <div className="fg-3">Toggle a series in the legend to hide it</div>
            </CardFooter>
          </Card>
        </Col>
      </Row>
    </section>
  );
}
