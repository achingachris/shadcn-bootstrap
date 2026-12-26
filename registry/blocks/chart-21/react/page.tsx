"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";

import styles from "./page.module.css";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const hours = Array.from({ length: 24 }, (_, i) => i);

// Deterministic fake intensity 0-4
function intensity(day: number, hour: number) {
  const work = day < 5;
  if (hour < 7 || hour > 21) return hour % 5 === 0 ? 1 : 0;
  if (work && hour >= 9 && hour <= 17) return 2 + ((day + hour) % 3);
  if (!work && hour >= 11 && hour <= 18) return 1 + ((day + hour) % 3);
  return (day + hour) % 3;
}

const colors = [
  "color-mix(in oklab, var(--chart-1) 12%, var(--muted))",
  "color-mix(in oklab, var(--chart-1) 35%, transparent)",
  "color-mix(in oklab, var(--chart-1) 55%, transparent)",
  "color-mix(in oklab, var(--chart-1) 75%, transparent)",
  "var(--chart-1)",
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <Row>
        <Col span={12} style={{ marginInline: "auto" }}>
          <Card>
            <CardHeader>
              <CardTitle>Active hours</CardTitle>
              <CardDescription>Sessions by weekday and hour of day</CardDescription>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <div className={styles.grid} role="table" aria-label="Activity heatmap by weekday and hour">
                {days.map((day, di) => (
                  <div key={day} role="row" style={{ display: "contents" }}>
                    <span className={styles.day} role="rowheader">{day}</span>
                    {hours.map((hour) => {
                      const level = intensity(di, hour);
                      return (
                        <span
                          key={`${day}-${hour}`}
                          role="cell"
                          className={styles.cell}
                          style={{ background: colors[level] }}
                          title={`${day} ${hour}:00 · level ${level}`}
                          aria-label={`${day} at ${hour}:00, intensity ${level} of 4`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
              <div className={styles.hours} aria-hidden="true">
                <span />
                {hours.map((h) => (
                  <span key={h}>{h % 3 === 0 ? h : ""}</span>
                ))}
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
