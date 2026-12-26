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
              <div className={styles.wrap} role="region" aria-label="Contributions by day" tabIndex={0}>
                <div className={styles.months} aria-hidden="true">
                  {months.map((m) => (
                    <span key={m} className={styles.month}>
                      {m}
                    </span>
                  ))}
                </div>
                <div className={styles.graph} role="table" aria-label="Contribution graph for the past year, 1,284 activities">
                  {Array.from({ length: weeks }, (_, week) => (
                    <div key={week} role="row" style={{ display: "contents" }}>
                      {Array.from({ length: days }, (_, day) => (
                        <span
                          key={day}
                          role="cell"
                          className={styles.cell}
                          style={{ background: colors[level(week, day)] }}
                          title={`Week ${week + 1}, day ${day + 1}: level ${level(week, day)}`}
                          aria-label={`Week ${week + 1}, weekday ${day + 1}, intensity ${level(week, day)} of 4`}
                        />
                      ))}
                    </div>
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
