"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";
import { Progress } from "@/components/ui/progress";
import { Stepper, StepperDescription, StepperIndicator, StepperItem, StepperTitle } from "@/components/ui/stepper";

import styles from "./page.module.css";

export default function Page() {
  const [bar, setBar] = useState(18);
  const [circle, setCircle] = useState(42);
  const [step, setStep] = useState(2);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setBar((value) => (value >= 100 ? 12 : value + 8));
      setCircle((value) => (value >= 100 ? 20 : value + 6));
    }, 900);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <main className="min-vh-100 px-7 py-9">
      <div className="mx-auto" style={{ maxWidth: "52rem" }}>
        <p className="fg-3 small mb-2">Imports · Progress</p>
        <h1 className="h3 mb-6" style={{ letterSpacing: "-0.03em" }}>
          Bring data in
        </h1>

        <Row gutter={4}>
          <Col span={12} md={6}>
            <Card className="h-100">
              <CardHeader>
                <CardTitle>Upload bar</CardTitle>
                <CardDescription>customers.csv · determinate progress</CardDescription>
              </CardHeader>
              <CardContent className="d-flex flex-column gap-3">
                <div className="d-flex justify-content-between small">
                  <span>Uploading</span>
                  <span style={{ fontVariantNumeric: "tabular-nums" }}>{bar}%</span>
                </div>
                <Progress value={bar} aria-label="Upload progress" />
              </CardContent>
            </Card>
          </Col>
          <Col span={12} md={6}>
            <Card className="h-100">
              <CardHeader>
                <CardTitle>Sync circle</CardTitle>
                <CardDescription>Mirror job across regions</CardDescription>
              </CardHeader>
              <CardContent className="d-flex align-items-center gap-4">
                <div
                  className={styles.circle}
                  style={{ ["--_value" as string]: circle }}
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={circle}
                  aria-label="Sync progress"
                >
                  <div className={styles.circleInner}>{circle}%</div>
                </div>
                <p className="fg-3 small mb-0">Circle uses a conic fill so light and dark both stay crisp.</p>
              </CardContent>
            </Card>
          </Col>
          <Col span={12}>
            <div className="border rounded-3 p-4">
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
                <div>
                  <p className="mb-1 fw-medium">Setup steps</p>
                  <p className="fg-3 small mb-0">Move the active step without leaving the page.</p>
                </div>
                <div className="d-flex gap-2">
                  <Button size="sm" variant="outline" disabled={step <= 1} onClick={() => setStep((value) => value - 1)}>
                    Back
                  </Button>
                  <Button size="sm" disabled={step >= 3} onClick={() => setStep((value) => value + 1)}>
                    Next
                  </Button>
                </div>
              </div>
              <Stepper value={step} orientation="horizontal">
                <StepperItem step={1}>
                  <StepperIndicator />
                  <div>
                    <StepperTitle>Connect</StepperTitle>
                    <StepperDescription>Source credentials</StepperDescription>
                  </div>
                </StepperItem>
                <StepperItem step={2}>
                  <StepperIndicator />
                  <div>
                    <StepperTitle>Map fields</StepperTitle>
                    <StepperDescription>Match columns</StepperDescription>
                  </div>
                </StepperItem>
                <StepperItem step={3}>
                  <StepperIndicator />
                  <div>
                    <StepperTitle>Review</StepperTitle>
                    <StepperDescription>Run import</StepperDescription>
                  </div>
                </StepperItem>
              </Stepper>
            </div>
          </Col>
        </Row>
      </div>
    </main>
  );
}
