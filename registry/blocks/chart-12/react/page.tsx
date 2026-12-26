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

const raw = [
  { name: "Product", value: 420, color: "var(--chart-1)" },
  { name: "Services", value: 280, color: "var(--chart-2)" },
  { name: "Licensing", value: 190, color: "var(--chart-3)" },
  { name: "Support", value: 140, color: "var(--chart-4)" },
  { name: "Other", value: 70, color: "var(--chart-5)" },
].sort((a, b) => b.value - a.value);

const total = raw.reduce((sum, d) => sum + d.value, 0);
const slices = raw.reduce<
  { name: string; value: number; color: string; from: number; to: number; pct: number }[]
>((acc, item) => {
  const from = acc.length ? acc[acc.length - 1].to : 0;
  const to = from + item.value;
  acc.push({ ...item, from, to, pct: (item.value / total) * 100 });
  return acc;
}, []);

const vars = (values: Record<string, number | string | undefined>) => values as React.CSSProperties;

export default function Page() {
  return (
    <section className="px-7 py-11">
      <Row className="align-items-center" gutter={6}>
        <Col span={12} md={6}>
          <Card>
            <CardHeader>
              <CardTitle>Revenue mix</CardTitle>
              <CardDescription>Share of Q1 revenue by line</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer>
                <div className="chart-plot" role="group" aria-label="Revenue mix pie chart">
                  <div className="chart-pie" style={vars({ "--sb-chart-max": total })}>
                    <div className="chart-points" role="list">
                      {slices.map((s) => (
                        <div
                          key={s.name}
                          className="chart-point"
                          role="listitem"
                          style={vars({
                            "--sb-chart-from": s.from || undefined,
                            "--sb-chart-to": s.to,
                            "--sb-chart-series-color": s.color,
                          })}
                        >
                          <span className="chart-sector" role="img" tabIndex={0} aria-label={`${s.name}: ${s.value}`} />
                          <ChartTooltip>
                            <ChartTooltipContent>
                              <div className="chart-tooltip-item">
                                <span
                                  className="chart-tooltip-indicator chart-tooltip-indicator-dot"
                                  style={vars({ "--sb-chart-indicator": s.color })}
                                />
                                <span className="chart-tooltip-name">{s.name}</span>
                                <span className="chart-tooltip-value">
                                  ${s.value.toLocaleString("en-US")}k · {s.pct.toFixed(0)}%
                                </span>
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
        <Col span={12} md={6}>
          <ol className="list-unstyled d-flex flex-column gap-3 mb-0" aria-label="Ranked legend">
            {slices.map((s, i) => (
              <li key={s.name} className="d-flex align-items-center justify-content-between gap-3 border-bottom pb-3">
                <span className="d-flex align-items-center gap-3">
                  <span className="fg-3 font-monospace" style={{ width: "1.25rem" }}>
                    {i + 1}
                  </span>
                  <span
                    className="rounded-1"
                    style={{ width: "0.75rem", height: "0.75rem", backgroundColor: s.color }}
                    aria-hidden="true"
                  />
                  <span className="fw-medium">{s.name}</span>
                </span>
                <span className="d-flex align-items-baseline gap-2 font-monospace">
                  <span>{s.pct.toFixed(0)}%</span>
                  <span className="fg-3 small">${s.value.toLocaleString("en-US")}k</span>
                </span>
              </li>
            ))}
          </ol>
        </Col>
      </Row>
    </section>
  );
}
