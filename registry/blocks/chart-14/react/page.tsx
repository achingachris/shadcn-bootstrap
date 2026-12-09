"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";

import styles from "./page.module.css";

const cells = [
  { className: styles.a, name: "Engineering", value: "$420k", pct: "38%" },
  { className: styles.b, name: "Marketing", value: "$210k", pct: "19%" },
  { className: styles.c, name: "Sales", value: "$165k", pct: "15%" },
  { className: styles.d, name: "Support", value: "$120k", pct: "11%" },
  { className: styles.e, name: "Operations", value: "$185k", pct: "17%" },
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <Row>
        <Col span={12} lg={10} style={{ marginInline: "auto" }}>
          <Card>
            <CardHeader>
              <CardTitle>Spend by category</CardTitle>
              <CardDescription>Operating budget for the current quarter</CardDescription>
            </CardHeader>
            <CardContent>
              <div className={styles.tree} role="list" aria-label="Treemap of spend by category">
                {cells.map((cell) => (
                  <div
                    key={cell.name}
                    className={`${styles.cell} ${cell.className}`}
                    role="listitem"
                    tabIndex={0}
                    aria-label={`${cell.name}: ${cell.value}, ${cell.pct}`}
                  >
                    <span className={styles.name}>{cell.name}</span>
                    <span className={styles.value}>
                      {cell.value} · {cell.pct}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </Col>
      </Row>
    </section>
  );
}
