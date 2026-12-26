"use client";

import { useState } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Col, Row } from "@/components/ui/grid";
import { Progress } from "@/components/ui/progress";

const initialTasks = [
  { id: "workspace", title: "Confirm workspace details", note: "Set the name, URL, and default timezone.", time: "1 min", done: true },
  { id: "passkey", title: "Add a passkey or 2FA", note: "Protect reviews and billing with hardware-backed sign-in.", time: "1 min", done: true },
  { id: "project", title: "Create your first brief", note: "Start from a blank note or import a Markdown document.", time: "2 min", done: false },
  { id: "teammates", title: "Invite two teammates", note: "Bring someone who reviews your drafts each week.", time: "1 min", done: false },
  { id: "friday", title: "Schedule the Friday note", note: "Pick a delivery time and who receives the digest.", time: "1 min", done: false },
];

export default function Page() {
  const [tasks, setTasks] = useState(initialTasks);
  const [dismissed, setDismissed] = useState(false);

  const completed = tasks.filter((task) => task.done).length;
  const percent = Math.round((completed / tasks.length) * 100);

  const toggle = (id: string) => {
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
  };

  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
      <div className="w-100" style={{ maxWidth: "60rem" }}>
        {dismissed ? (
          <div role="status" className="border-top border-bottom py-5 d-flex flex-wrap align-items-center justify-content-between gap-3">
            <p className="mb-0">Checklist dismissed. You can reopen it anytime from Workspace settings.</p>
            <Button type="button" variant="outline" size="sm" onClick={() => setDismissed(false)}>
              Show checklist
            </Button>
          </div>
        ) : (
          <Row gutter={6} className="align-items-start">
            <Col span={12} lg={4}>
              <div className="d-flex flex-column gap-4">
                <div>
                  <p className="fg-3 small mb-2">Getting started</p>
                  <p
                    className="mb-1 fw-semibold"
                    style={{
                      fontSize: "clamp(2.5rem, 5vw, 3.75rem)",
                      letterSpacing: "-0.05em",
                      lineHeight: 1,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {completed}/{tasks.length}
                  </p>
                  <p className="fg-3 small mb-0">
                    {completed === tasks.length ? "All steps complete." : `${tasks.length - completed} ${tasks.length - completed === 1 ? "step" : "steps"} remaining`}
                  </p>
                </div>

                <Progress value={percent} aria-label="Onboarding checklist progress" />

                <p className="fg-3 small mb-0" style={{ lineHeight: 1.55 }}>
                  Complete these in any order. Everything stays editable after setup.
                </p>

                <div>
                  <Button type="button" variant="ghost" size="sm" className="px-0" onClick={() => setDismissed(true)}>
                    Dismiss checklist
                  </Button>
                </div>
              </div>
            </Col>

            <Col span={12} lg={8}>
              <h1 className="visually-hidden">Onboarding checklist</h1>
              <ul className="list-unstyled mb-0">
                {tasks.map((task) => (
                  <li key={task.id} className="border-top py-4 d-flex align-items-start justify-content-between gap-3">
                    <div className="d-flex align-items-start gap-3">
                      <Checkbox
                        id={`task-${task.id}`}
                        checked={task.done}
                        onCheckedChange={() => toggle(task.id)}
                        className="mt-1"
                      />
                      <div>
                        <label
                          htmlFor={`task-${task.id}`}
                          className={task.done ? "fw-medium fg-3 text-decoration-line-through d-block" : "fw-medium d-block"}
                          style={{ cursor: "pointer" }}
                        >
                          {task.title}
                        </label>
                        <p className="fg-3 small mb-0 mt-1">{task.note}</p>
                      </div>
                    </div>
                    <div className="d-flex align-items-center gap-2 flex-shrink-0">
                      <span className="fg-3 small d-none sm:d-inline" style={{ fontVariantNumeric: "tabular-nums" }}>
                        {task.time}
                      </span>
                      {task.done ? (
                        <Badge variant="secondary">Done</Badge>
                      ) : (
                        <Button type="button" variant="outline" size="sm" onClick={() => toggle(task.id)}>
                          Start
                          <ArrowRight size={14} aria-hidden="true" />
                        </Button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              {completed === tasks.length ? (
                <div role="status" className="border-top pt-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
                  <span className="d-inline-flex align-items-center gap-2 fw-medium">
                    <CircleCheck size={16} aria-hidden="true" />
                    Northwind is ready for your team.
                  </span>
                  <Button asChild>
                    <a href="#">Open workspace</a>
                  </Button>
                </div>
              ) : null}
            </Col>
          </Row>
        )}
      </div>
    </main>
  );
}
