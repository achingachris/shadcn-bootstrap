"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Download } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type Range = "7d" | "30d" | "90d";

const datasets: Record<
  Range,
  {
    kpis: [string, string, string, boolean][];
    bars: [string, number, number][];
    channels: [string, string, string, string][];
  }
> = {
  "7d": {
    kpis: [
      ["Sessions", "48,910", "+9.4%", true],
      ["Signups", "1,842", "+14.1%", true],
      ["Conversion", "3.77%", "+0.4 pts", true],
      ["Avg. latency", "142 ms", "-6.2%", true],
    ],
    bars: [
      ["Mon", 58, 28],
      ["Tue", 74, 38],
      ["Wed", 82, 46],
      ["Thu", 69, 35],
      ["Fri", 91, 52],
      ["Sat", 49, 24],
      ["Sun", 63, 31],
    ],
    channels: [
      ["Organic search", "22,410", "4.2%", "+11%"],
      ["Direct", "13,805", "3.9%", "+6%"],
      ["Product docs", "7,920", "5.1%", "+18%"],
      ["Referrals", "4,775", "2.4%", "-2%"],
    ],
  },
  "30d": {
    kpis: [
      ["Sessions", "194,200", "+12.8%", true],
      ["Signups", "7,410", "+16.3%", true],
      ["Conversion", "3.82%", "+0.5 pts", true],
      ["Avg. latency", "149 ms", "+3.1%", false],
    ],
    bars: [
      ["W1", 62, 34],
      ["W2", 78, 41],
      ["W3", 86, 48],
      ["W4", 94, 56],
    ],
    channels: [
      ["Organic search", "88,120", "4.3%", "+15%"],
      ["Direct", "54,310", "3.8%", "+8%"],
      ["Product docs", "31,940", "5.4%", "+22%"],
      ["Referrals", "19,830", "2.3%", "-4%"],
    ],
  },
  "90d": {
    kpis: [
      ["Sessions", "562,840", "+24.1%", true],
      ["Signups", "21,190", "+28.7%", true],
      ["Conversion", "3.76%", "+0.7 pts", true],
      ["Avg. latency", "156 ms", "-11.4%", true],
    ],
    bars: [
      ["Mar", 66, 36],
      ["Apr", 81, 45],
      ["May", 96, 58],
    ],
    channels: [
      ["Organic search", "261,400", "4.1%", "+26%"],
      ["Direct", "158,920", "3.7%", "+19%"],
      ["Product docs", "91,300", "5.2%", "+31%"],
      ["Referrals", "51,220", "2.5%", "+4%"],
    ],
  },
};

export default function Page() {
  const [range, setRange] = useState<Range>("7d");
  const data = datasets[range];

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-6" style={{ maxWidth: "74rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3 border-bottom pb-4">
        <div>
          <p className="fg-3 small mb-1">Analytics</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Acquisition overview
          </h1>
        </div>
        <div className="d-flex flex-wrap align-items-center gap-2">
          <div className="d-inline-flex border p-1 gap-1" style={{ borderRadius: "var(--radius)" }} role="group" aria-label="Date range">
            {(["7d", "30d", "90d"] as Range[]).map((key) => (
              <Button key={key} type="button" size="sm" variant={range === key ? "default" : "ghost"} onClick={() => setRange(key)}>
                {key}
              </Button>
            ))}
          </div>
          <Button type="button" variant="outline" size="sm">
            <Download size={14} aria-hidden="true" />
            Export CSV
          </Button>
        </div>
      </header>

      <Row className="g-0 border-bottom">
        {data.kpis.map(([label, value, delta, positive]) => (
          <Col key={label} span={6} lg={3} className="pb-4 pe-4">
            <span className="fg-3 small d-block mb-1">{label}</span>
            <strong className="h2 d-block mb-1" style={{ letterSpacing: "-0.04em", fontVariantNumeric: "tabular-nums" }}>
              {value}
            </strong>
            <span className="small d-inline-flex align-items-center gap-1 fg-3">
              {positive ? <ArrowUp size={13} aria-hidden="true" /> : <ArrowDown size={13} aria-hidden="true" />}
              {delta} vs prior {range}
            </span>
          </Col>
        ))}
      </Row>

      <Row className="g-5">
        <Col lg={7}>
          <section className="border p-4 h-100 d-flex flex-column justify-content-between gap-4" style={{ borderRadius: "var(--radius)" }}>
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
              <div>
                <h2 className="h6 mb-1">Sessions vs signups</h2>
                <p className="fg-3 small mb-0">Normalized share across the selected window.</p>
              </div>
              <div className="d-flex align-items-center gap-3 small fg-3">
                <span className="d-inline-flex align-items-center gap-1">
                  <span style={{ width: 10, height: 10, borderRadius: 2, background: "var(--chart-1)", display: "inline-block" }} />
                  Sessions
                </span>
                <span className="d-inline-flex align-items-center gap-1">
                  <span style={{ width: 10, height: 10, borderRadius: 2, background: "var(--chart-2)", display: "inline-block" }} />
                  Signups
                </span>
              </div>
            </div>

            <div className="d-flex align-items-end gap-3" style={{ height: "13rem" }} role="img" aria-label={`Bar chart for ${range} sessions and signups`}>
              {data.bars.map(([label, sessions, signups]) => (
                <div key={label} className="flex-fill d-flex flex-column align-items-center gap-2 h-100 justify-content-end">
                  <div className="d-flex align-items-end gap-1 w-100 justify-content-center" style={{ height: "11rem" }}>
                    <span
                      style={{
                        width: "42%",
                        maxWidth: "1.5rem",
                        height: `${sessions}%`,
                        background: "var(--chart-1)",
                        borderRadius: "3px 3px 0 0",
                      }}
                    />
                    <span
                      style={{
                        width: "42%",
                        maxWidth: "1.5rem",
                        height: `${signups}%`,
                        background: "var(--chart-2)",
                        borderRadius: "3px 3px 0 0",
                      }}
                    />
                  </div>
                  <span className="fg-3 small font-monospace">{label}</span>
                </div>
              ))}
            </div>
          </section>
        </Col>

        <Col lg={5}>
          <section className="border p-4 h-100" style={{ borderRadius: "var(--radius)" }}>
            <div className="d-flex align-items-center justify-content-between mb-3">
              <h2 className="h6 mb-0">Top channels</h2>
              <Badge variant="outline">{range}</Badge>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Channel</TableHead>
                  <TableHead className="text-end">Sessions</TableHead>
                  <TableHead className="text-end">Conv.</TableHead>
                  <TableHead className="text-end">Delta</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.channels.map(([channel, sessions, conv, delta]) => (
                  <TableRow key={channel}>
                    <TableCell className="fw-medium">{channel}</TableCell>
                    <TableCell className="text-end font-monospace">{sessions}</TableCell>
                    <TableCell className="text-end font-monospace">{conv}</TableCell>
                    <TableCell className="text-end font-monospace fg-3">{delta}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </section>
        </Col>
      </Row>
    </main>
  );
}
