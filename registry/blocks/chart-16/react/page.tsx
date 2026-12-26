import * as React from "react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChartContainer } from "@/components/ui/chart";
import { Col, Row } from "@/components/ui/grid";

const value = 86;
const target = 90;
const max = 100;
const status = value >= target ? "On track" : value >= 70 ? "Watch" : "Behind";
const badgeVariant = status === "On track" ? "secondary" : status === "Watch" ? "outline" : "destructive";

const vars = (values: Record<string, number | string | undefined>) => values as React.CSSProperties;

export default function Page() {
  return (
    <section className="px-7 py-11">
      <Row>
        <Col span={12} md={8} lg={5} style={{ marginInline: "auto" }}>
          <Card>
            <CardHeader>
              <CardTitle className="d-flex align-items-center justify-content-between gap-3">
                <span>SLA attainment</span>
                <Badge variant={badgeVariant}>{status}</Badge>
              </CardTitle>
              <CardDescription>Target {target}% · warn below 70%</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer>
                <div className="chart-plot" role="group" aria-label={`SLA gauge at ${value} percent, target ${target}`}>
                  <div
                    className="chart-radial"
                    style={vars({
                      "--sb-chart-max": max,
                      "--sb-chart-end-angle": 250,
                    })}
                  >
                    <div className="chart-ring" style={vars({ "--sb-chart-inner": 0.64, "--sb-chart-outer": 0.72 })} />
                    {/* threshold band hint via a faint sector to target */}
                    <div className="chart-points" role="list">
                      <div
                        className="chart-point"
                        role="listitem"
                        style={vars({
                          "--sb-chart-to": target,
                          "--sb-chart-inner": 0.64,
                          "--sb-chart-outer": 0.72,
                          "--sb-chart-series-color": "var(--chart-3)",
                          "--sb-chart-fill-opacity": 0.2,
                        })}
                      >
                        <span className="chart-track" />
                        <span className="chart-sector" aria-hidden="true" style={{ opacity: 0.25 }} />
                      </div>
                      <div
                        className="chart-point"
                        role="listitem"
                        style={vars({
                          "--sb-chart-to": value,
                          "--sb-chart-inner": 0.64,
                          "--sb-chart-outer": 0.72,
                          "--sb-chart-corner": 0.08,
                          "--sb-chart-series-color": value >= target ? "var(--chart-1)" : "var(--chart-4)",
                        })}
                      >
                        <span className="chart-track" />
                        <span className="chart-sector" role="img" tabIndex={0} aria-label={`Current ${value} percent`} />
                      </div>
                    </div>
                    <div className="chart-center">
                      <span className="chart-center-value" style={{ fontSize: "2.25rem" }}>
                        {value}%
                      </span>
                      <span className="chart-center-label">of {target}% target</span>
                    </div>
                  </div>
                </div>
              </ChartContainer>
            </CardContent>
            <CardFooter className="small fg-3 d-flex justify-content-between w-100">
              <span>Thresholds: 70% warn · {target}% target</span>
              <span>4 pts to go</span>
            </CardFooter>
          </Card>
        </Col>
      </Row>
    </section>
  );
}
