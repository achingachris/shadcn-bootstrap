"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";

import styles from "./page.module.css";

const sources = [
  { name: "Organic", value: 420 },
  { name: "Paid", value: 310 },
  { name: "Referral", value: 180 },
];

const outcomes = [
  { name: "Signup", value: 390 },
  { name: "Bounce", value: 320 },
  { name: "Subscribe", value: 200 },
];

// Paths roughly map source rows to outcome rows
const links = [
  { d: "M0 40 C120 40, 120 50, 240 50", w: 28 },
  { d: "M0 40 C120 40, 120 150, 240 150", w: 14 },
  { d: "M0 120 C120 120, 120 50, 240 50", w: 18 },
  { d: "M0 120 C120 120, 120 150, 240 150", w: 16 },
  { d: "M0 120 C120 120, 120 250, 240 250", w: 10 },
  { d: "M0 200 C120 200, 120 250, 240 250", w: 22 },
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <Row>
        <Col span={12} lg={10} style={{ marginInline: "auto" }}>
          <Card>
            <CardHeader>
              <CardTitle>Traffic flow</CardTitle>
              <CardDescription>Sources on the left, outcomes on the right</CardDescription>
            </CardHeader>
            <CardContent>
              <div className={styles.sankey} role="img" aria-label="Sankey diagram of traffic from source to outcome">
                <div className={styles.col}>
                  {sources.map((s) => (
                    <div key={s.name} className={styles.node}>
                      {s.name}
                      <div className="fg-3 fw-normal small">{s.value.toLocaleString("en-US")}</div>
                    </div>
                  ))}
                </div>
                <svg className={styles.flows} viewBox="0 0 240 300" preserveAspectRatio="none" aria-hidden="true">
                  {links.map((link) => (
                    <path key={link.d} className={styles.flow} d={link.d} strokeWidth={link.w} />
                  ))}
                </svg>
                <div className={styles.col}>
                  {outcomes.map((o) => (
                    <div key={o.name} className={styles.node}>
                      {o.name}
                      <div className="fg-3 fw-normal small">{o.value.toLocaleString("en-US")}</div>
                    </div>
                  ))}
                </div>
              </div>
              <p className={`${styles.caption} mb-0`}>
                Organic and paid feed most signups; referral leans toward subscribe.
              </p>
            </CardContent>
          </Card>
        </Col>
      </Row>
    </section>
  );
}
