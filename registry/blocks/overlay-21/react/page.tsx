"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";

import styles from "./page.module.css";

const steps = [
  {
    id: "search",
    title: "Search anything",
    body: "Jump to projects, people, and settings from one field.",
  },
  {
    id: "metrics",
    title: "Watch the pulse",
    body: "These three numbers update every hour from billing and support.",
  },
  {
    id: "actions",
    title: "Primary actions live here",
    body: "Invite people or create a project without leaving the home page.",
  },
] as const;

export default function Page() {
  const [active, setActive] = useState(0);
  const [running, setRunning] = useState(true);
  const step = steps[active];

  return (
    <main className="min-vh-100 px-7 py-9 position-relative">
      {running ? <div className={styles.veil} aria-hidden="true" /> : null}

      <div className="mx-auto position-relative" style={{ maxWidth: "56rem", zIndex: running ? 2 : undefined }}>
        <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-5">
          <div>
            <p className="fg-3 small mb-2">Home</p>
            <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>
              Northwind
            </h1>
          </div>
          <div
            id="tour-actions"
            className={`d-flex gap-2 ${running && step.id === "actions" ? styles.spotlight : ""}`}
          >
            <Button variant="outline">Invite</Button>
            <Button>New project</Button>
          </div>
        </div>

        <div className="mb-5 position-relative">
          <label className="visually-hidden" htmlFor="tour-search">
            Search
          </label>
          <Input
            id="tour-search"
            className={running && step.id === "search" ? styles.spotlight : undefined}
            placeholder="Search projects, people, settings"
            readOnly
          />
          {running && step.id === "search" ? (
            <Card className={styles.coach}>
              <CardHeader>
                <CardTitle>
                  Step {active + 1} of {steps.length}
                </CardTitle>
                <CardDescription>{step.title}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="small mb-0">{step.body}</p>
              </CardContent>
              <CardFooter className="d-flex justify-content-between gap-2">
                <Button size="sm" variant="ghost" onClick={() => setRunning(false)}>
                  Skip
                </Button>
                <Button size="sm" onClick={() => setActive(1)}>
                  Next
                </Button>
              </CardFooter>
            </Card>
          ) : null}
        </div>

        <Row gutter={4} id="tour-metrics" className={running && step.id === "metrics" ? styles.spotlight : undefined}>
          {[
            ["Open tasks", "18"],
            ["Seats used", "38"],
            ["NPS", "64"],
          ].map(([label, value]) => (
            <Col key={label} span={12} md={4}>
              <div className="border-top pt-3">
                <p className="fg-3 small mb-1">{label}</p>
                <p className="h4 mb-0" style={{ letterSpacing: "-0.03em" }}>
                  {value}
                </p>
              </div>
            </Col>
          ))}
        </Row>
        {running && step.id === "metrics" ? (
          <Card className={styles.coach}>
            <CardHeader>
              <CardTitle>
                Step {active + 1} of {steps.length}
              </CardTitle>
              <CardDescription>{step.title}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="small mb-0">{step.body}</p>
            </CardContent>
            <CardFooter className="d-flex justify-content-between gap-2">
              <Button size="sm" variant="ghost" onClick={() => setActive(0)}>
                Back
              </Button>
              <Button size="sm" onClick={() => setActive(2)}>
                Next
              </Button>
            </CardFooter>
          </Card>
        ) : null}

        {running && step.id === "actions" ? (
          <Card className={styles.coach} style={{ insetInlineEnd: 0 }}>
            <CardHeader>
              <CardTitle>
                Step {active + 1} of {steps.length}
              </CardTitle>
              <CardDescription>{step.title}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="small mb-0">{step.body}</p>
            </CardContent>
            <CardFooter className="d-flex justify-content-between gap-2">
              <Button size="sm" variant="ghost" onClick={() => setActive(1)}>
                Back
              </Button>
              <Button size="sm" onClick={() => setRunning(false)}>
                Done
              </Button>
            </CardFooter>
          </Card>
        ) : null}

        {!running ? (
          <Button className="mt-6" variant="outline" onClick={() => { setRunning(true); setActive(0); }}>
            Restart tour
          </Button>
        ) : null}
      </div>
    </main>
  );
}
