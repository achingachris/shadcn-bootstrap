"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";

import styles from "./page.module.css";

type Box = { name: string; min: number; q1: number; median: number; q3: number; max: number };

const groups: Box[] = [
  { name: "Mobile", min: 40, q1: 62, median: 78, q3: 95, max: 120 },
  { name: "Desktop", min: 55, q1: 80, median: 98, q3: 118, max: 145 },
  { name: "Tablet", min: 48, q1: 70, median: 86, q3: 104, max: 130 },
  { name: "TV", min: 30, q1: 50, median: 66, q3: 82, max: 110 },
];

const scaleMin = 20;
const scaleMax = 160;
const y = (v: number) => ((v - scaleMin) / (scaleMax - scaleMin)) * 100;

export default function Page() {
  return (
    <section className="px-7 py-11">
      <Row>
        <Col span={12} lg={10} style={{ marginInline: "auto" }}>
          <Card>
            <CardHeader>
              <CardTitle>Session length</CardTitle>
              <CardDescription>Minutes by device class (min, Q1, median, Q3, max)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className={styles.plot} role="img" aria-label="Box plots of session length by device">
                {groups.map((g) => (
                  <div key={g.name} className={styles.col} title={`${g.name}: median ${g.median}`}>
                    <span className={styles.whisker} style={{ bottom: `${y(g.min)}%`, height: `${y(g.max) - y(g.min)}%` }} />
                    <span className={styles.cap} style={{ bottom: `${y(g.min)}%` }} />
                    <span className={styles.cap} style={{ bottom: `${y(g.max)}%` }} />
                    <span
                      className={styles.box}
                      style={{ bottom: `${y(g.q1)}%`, height: `${Math.max(y(g.q3) - y(g.q1), 2)}%` }}
                    >
                      <span className={styles.median} style={{ bottom: `${((g.median - g.q1) / (g.q3 - g.q1 || 1)) * 100}%` }} />
                    </span>
                  </div>
                ))}
              </div>
              <div className={styles.ticks}>
                {groups.map((g) => (
                  <span key={g.name}>{g.name}</span>
                ))}
              </div>
              <div className={styles.legend} aria-hidden="true">
                {groups.map((g) => (
                  <span key={g.name}>
                    {g.name}: {g.min}-{g.max} (med {g.median})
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
