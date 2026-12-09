"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";

import styles from "./page.module.css";

type Step = { label: string; delta: number; kind: "total" | "up" | "down" };

const steps: Step[] = [
  { label: "Open", delta: 420, kind: "total" },
  { label: "Sales", delta: 180, kind: "up" },
  { label: "Refunds", delta: -45, kind: "down" },
  { label: "Fees", delta: -28, kind: "down" },
  { label: "Other", delta: 22, kind: "up" },
  { label: "Close", delta: 0, kind: "total" },
];

const running: { label: string; bottom: number; top: number; value: number; kind: Step["kind"] }[] = [];
let balance = 0;
for (const step of steps) {
  if (step.kind === "total" && step.label === "Open") {
    balance = step.delta;
    running.push({ label: step.label, bottom: 0, top: balance, value: balance, kind: step.kind });
  } else if (step.kind === "total") {
    running.push({ label: step.label, bottom: 0, top: balance, value: balance, kind: step.kind });
  } else {
    const start = balance;
    balance += step.delta;
    running.push({
      label: step.label,
      bottom: Math.min(start, balance),
      top: Math.max(start, balance),
      value: step.delta,
      kind: step.kind,
    });
  }
}

const max = Math.max(...running.map((r) => r.top)) * 1.05;
const y = (v: number) => (v / max) * 100;

export default function Page() {
  return (
    <section className="px-7 py-11">
      <Row>
        <Col span={12} lg={10} style={{ marginInline: "auto" }}>
          <Card>
            <CardHeader>
              <CardTitle>Cash bridge</CardTitle>
              <CardDescription>Opening balance to close for March</CardDescription>
            </CardHeader>
            <CardContent>
              <div className={styles.plot} role="img" aria-label="Waterfall from opening to closing balance">
                {running.map((r, i) => (
                  <div key={r.label} className={styles.col}>
                    {i < running.length - 1 && (
                      <span
                        className={styles.connector}
                        style={{ bottom: `${y(r.top)}%`, width: "calc(100% + 0.5rem)" }}
                      />
                    )}
                    <span
                      className={`${styles.bar} ${
                        r.kind === "total" ? (r.label === "Open" ? styles.open : styles.close) : r.kind === "up" ? styles.up : styles.down
                      }`}
                      style={{ bottom: `${y(r.bottom)}%`, height: `${Math.max(y(r.top) - y(r.bottom), 1.5)}%` }}
                    />
                  </div>
                ))}
              </div>
              <div className={styles.ticks}>
                {running.map((r) => (
                  <span key={r.label}>{r.label}</span>
                ))}
              </div>
              <div className={styles.values}>
                {running.map((r) => (
                  <span key={r.label}>
                    {r.kind === "total" ? "" : r.value > 0 ? "+" : ""}
                    {r.kind === "total" ? r.value : r.value}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </Col>
      </Row>
    </section>
  );
}
