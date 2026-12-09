"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";

import styles from "./page.module.css";

const steps = [
  { name: "Visited", value: 12400 },
  { name: "Signed up", value: 4100 },
  { name: "Activated", value: 2650 },
  { name: "Trial started", value: 1480 },
  { name: "Paid", value: 620 },
];

const max = steps[0].value;

export default function Page() {
  return (
    <section className="px-7 py-11">
      <Row>
        <Col span={12} lg={8} style={{ marginInline: "auto" }}>
          <Card>
            <CardHeader>
              <CardTitle>Signup funnel</CardTitle>
              <CardDescription>Step-to-step conversion for the last 30 days</CardDescription>
            </CardHeader>
            <CardContent>
              <div className={styles.funnel} role="list" aria-label="Conversion funnel">
                {steps.map((step, i) => {
                  const prev = steps[i - 1];
                  const width = `${Math.max((step.value / max) * 100, 28)}%`;
                  const drop = prev ? ((prev.value - step.value) / prev.value) * 100 : 0;
                  const rate = prev ? (step.value / prev.value) * 100 : 100;
                  return (
                    <div key={step.name} className="w-100 d-flex flex-column align-items-center" role="listitem">
                      {i > 0 && (
                        <div className={styles.meta}>
                          <span className={styles.drop}>
                            Drop-off {drop.toFixed(0)}% · kept {rate.toFixed(0)}%
                          </span>
                        </div>
                      )}
                      <div className={styles.step} style={{ width }} tabIndex={0}>
                        <span className="fw-medium">{step.name}</span>
                        <span className="font-monospace">{step.value.toLocaleString("en-US")}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </Col>
      </Row>
    </section>
  );
}
