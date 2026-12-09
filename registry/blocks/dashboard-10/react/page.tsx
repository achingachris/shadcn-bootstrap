"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Col, Row } from "@/components/ui/grid";

const initialFocus = [
  { id: "f1", label: "Approve v2.18.0 release checklist", done: true },
  { id: "f2", label: "Review EU webhook latency postmortem", done: false },
  { id: "f3", label: "Sign off Q2 enterprise renewal forecast", done: false },
];

const invertedOutlineBtn = {
  "--bs-btn-color": "var(--background)",
  "--bs-btn-bg": "transparent",
  "--bs-btn-border-color": "color-mix(in oklch, var(--background) 32%, transparent)",
  "--bs-btn-hover-color": "var(--foreground)",
  "--bs-btn-hover-bg": "var(--background)",
  "--bs-btn-hover-border-color": "var(--background)",
} as CSSProperties;

export default function Page() {
  const [tasks, setTasks] = useState(initialFocus);
  const remaining = tasks.filter((t) => !t.done).length;

  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "68rem" }}>
      <Row className="g-4">
        <Col lg={7}>
          <section
            className="p-5 md:p-7 h-100 d-flex flex-column justify-content-between gap-5"
            style={{
              background: "var(--foreground)",
              color: "var(--background)",
              borderRadius: "var(--radius)",
            }}
          >
            <div>
              <p className="small mb-2" style={{ opacity: 0.7 }}>
                Wednesday, May 2 · Acme Workspace
              </p>
              <h1 className="h2 mb-2" style={{ color: "inherit", letterSpacing: "-0.04em" }}>
                Good morning, Amara.
              </h1>
              <p className="mb-0 small" style={{ opacity: 0.78, maxWidth: "34rem" }}>
                You have {remaining} priority items left today and 2 pull requests waiting for sign-off before the 15:00
                deploy window.
              </p>
            </div>
            <div className="d-flex flex-wrap gap-2">
              <Button variant="outline" style={invertedOutlineBtn} asChild>
                <a href="#">
                  Open release queue
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </Button>
            </div>
          </section>
        </Col>

        <Col lg={5}>
          <section className="border p-5 h-100 d-flex flex-column justify-content-between gap-4" style={{ borderRadius: "var(--radius)" }}>
            <div>
              <div className="d-flex align-items-center justify-content-between mb-3">
                <h2 className="h6 mb-0">Today&apos;s focus</h2>
                <span className="fg-3 small font-monospace">
                  {tasks.length - remaining}/{tasks.length}
                </span>
              </div>
              <ul className="list-unstyled mb-0 d-flex flex-column gap-3">
                {tasks.map((task) => (
                  <li key={task.id} className="d-flex align-items-start gap-2">
                    <Checkbox
                      id={task.id}
                      checked={task.done}
                      onCheckedChange={(checked) =>
                        setTasks((prev) => prev.map((t) => (t.id === task.id ? { ...t, done: Boolean(checked) } : t)))
                      }
                    />
                    <label
                      htmlFor={task.id}
                      className={`small ${task.done ? "fg-3 text-decoration-line-through" : ""}`}
                      style={{ cursor: "pointer" }}
                    >
                      {task.label}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
            <p className="fg-3 small mb-0 border-top pt-3">Next standup in 35 minutes · #platform-core</p>
          </section>
        </Col>
      </Row>
    </main>
  );
}
