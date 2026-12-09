"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";

import styles from "./page.module.css";

const weeks = 53;
const days = 7;
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const colors = [
  "color-mix(in oklab, var(--chart-1) 10%, var(--muted))",
  "color-mix(in oklab, var(--chart-1) 35%, transparent)",
  "color-mix(in oklab, var(--chart-1) 55%, transparent)",
  "color-mix(in oklab, var(--chart-1) 75%, transparent)",
  "var(--chart-1)",
];

function level(week: number, day: number) {
  const n = (week * 7 + day) * 17;
  if (n % 11 === 0) return 0;
  return n % 5;
}

export default function Page() {
  const cells = Array.from({ length: weeks * days }, (_, i) => {
    const week = Math.floor(i / days);
    const day = i % days;
    return { week, day, level: level(week, day), key: `${week}-${day}` };
  });

  return (
    <section className="px-7 py-11">
      <Row>
        <Col span={12} style={{ marginInline: "auto" }}>
          <Card>
            <CardHeader>
              <CardTitle>Contributions</CardTitle>
              <CardDescription>1,284 activities in the last year</CardDescription>
            </CardHeader>
            <CardContent>
              <div className={styles.wrap}>
                <div className={styles.months} aria-hidden="true">
                  {months.map((m) => (
                    <span key={m} className={styles.month}>
                      {m}
                    </span>
                  ))}
                </div>
                <div className={styles.graph} role="img" aria-label="Contribution graph for the past year">
                  {cells.map((c) => (
                    <button
                      key={c.key}
                      type="button"
                      className={styles.cell}
                      style={{ background: colors[c.level] }}
                      title={`Week ${c.week + 1}, day ${c.day + 1}: level ${c.level}`}
                      aria-label={`Week ${c.week + 1}, weekday ${c.day + 1}, intensity ${c.level} of 4`}
                    />
                  ))}
                </div>
              </div>
              <div className={styles.legend}>
                Less
                {colors.map((c, i) => (
                  <span key={i} className={styles.swatch} style={{ background: c }} />
                ))}
                More
              </div>
            </CardContent>
          </Card>
        </Col>
      </Row>
    </section>
  );
}
