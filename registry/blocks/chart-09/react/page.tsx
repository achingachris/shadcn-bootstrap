"use client";

import * as React from "react";

import {
  Card,
  CardAction,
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
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

import styles from "./page.module.css";

const samples = [
  12, 14, 15, 16, 18, 19, 20, 21, 22, 22, 23, 24, 25, 25, 26, 27, 28, 28, 29, 30, 31, 32, 33, 34, 35, 36, 38, 40, 42, 45, 48,
  52, 55, 58, 62,
];

function binsFor(size: number) {
  const min = Math.min(...samples);
  const max = Math.max(...samples);
  const edges: number[] = [];
  for (let start = Math.floor(min / size) * size; start <= max; start += size) {
    edges.push(start);
  }
  return edges.map((start) => {
    const end = start + size;
    const count = samples.filter((v) => v >= start && v < end).length;
    return { tick: `${start}`, label: `${start}-${end - 1}`, value: count, start, end };
  });
}

const median = [...samples].sort((a, b) => a - b)[Math.floor(samples.length / 2)];
const vars = (values: Record<string, number | string | undefined>) => values as React.CSSProperties;

export default function Page() {
  const [binSize, setBinSize] = React.useState("5");
  const bins = binsFor(Number(binSize));
  const maxCount = Math.max(...bins.map((b) => b.value), 1);
  const medianIndex = bins.findIndex((b) => median >= b.start && median < b.end);
  const medianPct = ((medianIndex + 0.5) / bins.length) * 100;

  return (
    <section className="px-7 py-11">
      <Row>
        <Col span={12} lg={10} style={{ marginInline: "auto" }}>
          <Card>
            <CardHeader>
              <CardTitle>Response time</CardTitle>
              <CardDescription>Distribution of first-reply minutes</CardDescription>
              <CardAction>
                <ToggleGroup
                  type="single"
                  value={binSize}
                  onValueChange={(v) => v && setBinSize(v)}
                  variant="outline"
                  spacing={0}
                  aria-label="Bin size"
                >
                  <ToggleGroupItem value="5">5m</ToggleGroupItem>
                  <ToggleGroupItem value="10">10m</ToggleGroupItem>
                  <ToggleGroupItem value="15">15m</ToggleGroupItem>
                </ToggleGroup>
              </CardAction>
            </CardHeader>
            <CardContent>
              <div className={styles.wrap}>
                <div className={styles.median} style={{ insetInlineStart: `${medianPct}%` }}>
                  <span className={styles.medianLabel}>Median {median}m</span>
                </div>
                <ChartContainer style={vars({ "--sb-chart-aspect-ratio": "auto", "--sb-chart-min-height": "16rem" })}>
                  <div className="chart-plot" role="group" aria-label="Histogram of response times">
                    <div
                      className="chart-bars"
                      style={vars({ "--sb-chart-max": maxCount, "--sb-chart-bar-radius": "2px", "--sb-chart-bar-category-gap": "0.05" })}
                    >
                      <div className="chart-grid" />
                      <div className="chart-points" role="list">
                        {bins.map((bin) => (
                          <div key={bin.tick} className="chart-point" role="listitem" tabIndex={0}>
                            <span
                              className="chart-bar"
                              style={vars({ "--sb-chart-value": bin.value, "--sb-chart-series-color": "var(--chart-1)" })}
                            />
                            <span className="chart-tick" aria-hidden="true">
                              {bin.tick}
                            </span>
                            <ChartTooltip>
                              <ChartTooltipContent>
                                <div className="chart-tooltip-label">{bin.label} min</div>
                                <div className="chart-tooltip-item">
                                  <span
                                    className="chart-tooltip-indicator chart-tooltip-indicator-dot"
                                    style={vars({ "--sb-chart-indicator": "var(--chart-1)" })}
                                  />
                                  <span className="chart-tooltip-name">Count</span>
                                  <span className="chart-tooltip-value">{bin.value}</span>
                                </div>
                              </ChartTooltipContent>
                            </ChartTooltip>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </ChartContainer>
              </div>
            </CardContent>
          </Card>
        </Col>
      </Row>
    </section>
  );
}
