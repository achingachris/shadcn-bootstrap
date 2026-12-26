"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";

import styles from "./page.module.css";

const bubbles = [
  { name: "US", x: 72, y: 68, size: 420 },
  { name: "EU", x: 58, y: 55, size: 310 },
  { name: "APAC", x: 40, y: 78, size: 260 },
  { name: "LATAM", x: 35, y: 42, size: 140 },
  { name: "MEA", x: 28, y: 30, size: 90 },
];

const sizeMax = Math.max(...bubbles.map((b) => b.size));
const diameter = (size: number) => 1.5 + (size / sizeMax) * 4.5;

export default function Page() {
  return (
    <section className="px-7 py-11">
      <Row>
        <Col span={12} lg={9} style={{ marginInline: "auto" }}>
          <Card>
            <CardHeader>
              <CardTitle>Markets</CardTitle>
              <CardDescription>Growth (x) · margin (y) · bubble size is revenue</CardDescription>
            </CardHeader>
            <CardContent>
              <div className={styles.plot} role="group" aria-label="Bubble chart of markets by growth, margin, and revenue">
                {bubbles.map((b) => {
                  const d = diameter(b.size);
                  return (
                    <button
                      key={b.name}
                      type="button"
                      className={`${styles.bubble} border-0 p-0`}
                      style={{
                        insetInlineStart: `${b.x}%`,
                        insetBlockEnd: `${b.y}%`,
                        width: `${d}rem`,
                        height: `${d}rem`,
                      }}
                      aria-label={`${b.name}: growth ${b.x}, margin ${b.y}, revenue ${b.size} million`}
                    >
                      {b.name}
                    </button>
                  );
                })}
              </div>
              <div className={styles.axis}>
                <span>Growth →</span>
                <span>Margin ↑</span>
              </div>
              <div className={styles.legend}>
                {bubbles.map((b) => (
                  <span key={b.name}>
                    {b.name}: ${b.size}M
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
