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

const axes = [
  { tick: "Speed", you: 82, peer: 70 },
  { tick: "Reliability", you: 90, peer: 88 },
  { tick: "Support", you: 74, peer: 80 },
  { tick: "Price", you: 68, peer: 75 },
  { tick: "Features", you: 88, peer: 72 },
  { tick: "Ease", you: 79, peer: 84 },
];

const series = [
  { key: "you" as const, label: "Your plan", color: "var(--chart-1)" },
  { key: "peer" as const, label: "Peer avg", color: "var(--chart-2)" },
];

const vars = (values: Record<string, number | string | undefined>) => values as React.CSSProperties;
const max = 100;

export default function Page() {
  const youVars = Object.fromEntries(axes.map((a, i) => [`--sb-chart-v${i + 1}`, a.you]));
  const peerVars = Object.fromEntries(axes.map((a, i) => [`--sb-chart-v${i + 1}`, a.peer]));

  return (
    <section className="px-7 py-11">
      <Row>
        <Col span={12} lg={8} style={{ marginInline: "auto" }}>
          <Card>
            <CardHeader className="text-center">
              <CardTitle>Plan comparison</CardTitle>
              <CardDescription>Your scores against the peer average</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer>
                <div className="chart-plot" role="group" aria-label="Radar comparing your plan to peer average">
                  <div className="chart-radar" style={vars({ "--sb-chart-axes": 6, "--sb-chart-max": max })}>
                    <div className="chart-radar-grid">
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="chart-series" style={vars({ "--sb-chart-series-color": series[0].color, ...youVars })} />
                    <div
                      className="chart-series"
                      style={vars({ "--sb-chart-series-color": series[1].color, "--sb-chart-fill-opacity": 0.35, ...peerVars })}
                    />
                    <div className="chart-points" role="list">
                      {axes.map((axis) => (
                        <div key={axis.tick} className="chart-point" role="listitem" tabIndex={0}>
                          <span className="chart-tick">{axis.tick}</span>
                          <ChartTooltip>
                            <ChartTooltipContent>
                              <div className="chart-tooltip-label">{axis.tick}</div>
                              {series.map((s) => (
                                <div key={s.key} className="chart-tooltip-item">
                                  <span
                                    className="chart-tooltip-indicator chart-tooltip-indicator-line"
                                    style={vars({ "--sb-chart-indicator": s.color })}
                                  />
                                  <span className="chart-tooltip-name">{s.label}</span>
                                  <span className="chart-tooltip-value">{axis[s.key]}</span>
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
