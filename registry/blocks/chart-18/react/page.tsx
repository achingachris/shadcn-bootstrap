"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";

import styles from "./page.module.css";

const points = [
  { name: "A", x: 22, y: 35 },
  { name: "B", x: 28, y: 48 },
  { name: "C", x: 35, y: 40 },
  { name: "D", x: 42, y: 62 },
  { name: "E", x: 48, y: 55 },
  { name: "F", x: 55, y: 70 },
  { name: "G", x: 62, y: 58 },
  { name: "H", x: 70, y: 78 },
  { name: "I", x: 78, y: 72 },
  { name: "J", x: 85, y: 88 },
  { name: "K", x: 30, y: 72 },
  { name: "L", x: 68, y: 32 },
];

const midX = 50;
const midY = 50;
// Simple trend: y ≈ 0.8x + 15
const trend = { x1: 10, y1: 23, x2: 90, y2: 87 };

export default function Page() {
  return (
    <section className="px-7 py-11">
      <Row>
        <Col span={12} lg={9} style={{ marginInline: "auto" }}>
          <Card>
            <CardHeader>
              <CardTitle>Effort vs impact</CardTitle>
              <CardDescription>Initiatives plotted with a fitted trend</CardDescription>
            </CardHeader>
            <CardContent>
              <div className={styles.plot} role="group" aria-label="Scatter plot of effort versus impact with trend line">
                <span className={`${styles.quad} ${styles.tl}`}>High impact · low effort</span>
                <span className={`${styles.quad} ${styles.tr}`}>High impact · high effort</span>
                <span className={`${styles.quad} ${styles.bl}`}>Low impact · low effort</span>
                <span className={`${styles.quad} ${styles.br}`}>Low impact · high effort</span>
                <svg className={styles.trend} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <line x1={trend.x1} y1={100 - trend.y1} x2={trend.x2} y2={100 - trend.y2} />
                </svg>
                {points.map((p) => (
                  <button
                    key={p.name}
                    type="button"
                    className={`${styles.point} border-0 p-0`}
                    style={{ insetInlineStart: `${p.x}%`, insetBlockEnd: `${p.y}%` }}
                    title={`${p.name}: effort ${p.x}, impact ${p.y}`}
                    aria-label={`${p.name}, effort ${p.x}, impact ${p.y}`}
                  />
                ))}
              </div>
              <div className={styles.axis}>
                <span>Effort →</span>
                <span>
                  Mid {midX}/{midY}
                </span>
                <span>Impact ↑</span>
              </div>
            </CardContent>
          </Card>
        </Col>
      </Row>
    </section>
  );
}
