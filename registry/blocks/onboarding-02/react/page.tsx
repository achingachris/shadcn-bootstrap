"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Mail, ShieldCheck, Sparkles, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Progress } from "@/components/ui/progress";

const slides = [
  {
    icon: Sparkles,
    eyebrow: "Drafts",
    title: "Start with a plain note, not a ticket maze.",
    body: "Every project begins as one shared brief. Anyone on the team can read the context without hunting through chat.",
    metric: "1 brief per project",
    note: "No required fields to open a draft.",
  },
  {
    icon: ShieldCheck,
    eyebrow: "Reviews",
    title: "Keep comments next to the line they change.",
    body: "Reviewers approve in one click, and the decision stays pinned to the version that shipped.",
    metric: "Inline sign-off",
    note: "Every approval records who and when.",
  },
  {
    icon: Mail,
    eyebrow: "Friday note",
    title: "Close the week without building a slide deck.",
    body: "Acme gathers what shipped and what is blocked into one calm weekly letter you can edit before sending.",
    metric: "Sent Fridays at 16:00",
    note: "Skip or reschedule any week.",
  },
  {
    icon: Users,
    eyebrow: "Guests",
    title: "Invite clients to one project, nothing else.",
    body: "External reviewers see only the brief you share. Internal notes and other workspaces stay private.",
    metric: "Scoped access",
    note: "Revoke a guest link in one click.",
  },
];

export default function Page() {
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);

  const slide = slides[index];
  const Icon = slide.icon;
  const isLast = index === slides.length - 1;

  return (
    <main className="min-vh-100 d-flex flex-column justify-content-between p-7 md:p-11">
      <header className="d-flex flex-column gap-3 mx-auto w-100" style={{ maxWidth: "56rem" }}>
        <div className="d-flex align-items-center justify-content-between gap-3">
          <span className="fw-semibold">Acme</span>
          <div className="d-flex align-items-center gap-3">
            <span className="fg-3 small" style={{ fontVariantNumeric: "tabular-nums" }}>
              0{index + 1} / 0{slides.length}
            </span>
            <Button type="button" variant="ghost" size="sm" onClick={() => setFinished(true)}>
              Skip tour
            </Button>
          </div>
        </div>
        <Progress value={((index + 1) / slides.length) * 100} aria-label="Onboarding tour progress" />
      </header>

      <section className="mx-auto w-100 my-5" style={{ maxWidth: "56rem" }}>
        {finished ? (
          <div role="status" className="border-top border-bottom py-7 d-flex flex-column align-items-start gap-3">
            <Check size={24} aria-hidden="true" />
            <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
              You are ready to jump in.
            </h1>
            <p className="fg-3 mb-0" style={{ maxWidth: "30rem" }}>
              You can reopen this walkthrough anytime from the help menu.
            </p>
            <div className="d-flex gap-2 pt-2">
              <Button asChild>
                <a href="#">Open workspace</a>
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setFinished(false);
                  setIndex(0);
                }}
              >
                Replay tour
              </Button>
            </div>
          </div>
        ) : (
          <Row gutter={6} className="align-items-center">
            <Col span={12} lg={6}>
              <div
                className="bg-1 border p-6 md:p-7 d-flex flex-column justify-content-between"
                style={{ minHeight: "19rem", borderRadius: "calc(var(--radius) + 6px)" }}
              >
                <div className="d-flex align-items-center justify-content-between">
                  <span className="d-inline-flex align-items-center justify-content-center border bg-body" style={{ width: "2.75rem", height: "2.75rem", borderRadius: "var(--radius)" }}>
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="fg-3 small font-monospace">0{index + 1}</span>
                </div>
                <div className="border-top pt-4">
                  <p className="fw-semibold mb-1" style={{ fontSize: "1.5rem", letterSpacing: "-0.03em" }}>
                    {slide.metric}
                  </p>
                  <p className="fg-3 small mb-0">{slide.note}</p>
                </div>
              </div>
            </Col>

            <Col span={12} lg={6}>
              <div className="d-flex flex-column gap-3">
                <p className="fg-3 small mb-0">{slide.eyebrow}</p>
                <h1
                  className="mb-0"
                  style={{
                    fontSize: "clamp(1.85rem, 3.5vw, 2.75rem)",
                    letterSpacing: "-0.04em",
                    lineHeight: 1.04,
                  }}
                >
                  {slide.title}
                </h1>
                <p className="fg-3 mb-0" style={{ fontSize: "1.0625rem", lineHeight: 1.55 }}>
                  {slide.body}
                </p>
              </div>
            </Col>
          </Row>
        )}
      </section>

      <footer className="mx-auto w-100 border-top pt-4 d-flex flex-wrap align-items-center justify-content-between gap-3" style={{ maxWidth: "56rem" }}>
        <Button
          type="button"
          variant="outline"
          disabled={finished || index === 0}
          onClick={() => setIndex((value) => Math.max(0, value - 1))}
        >
          <ArrowLeft size={15} aria-hidden="true" />
          Back
        </Button>

        <div className="d-flex align-items-center" role="group" aria-label="Tour slides">
          {slides.map((item, i) => {
            const current = !finished && i === index;
            return (
              <button
                key={item.eyebrow}
                type="button"
                aria-label={`Slide ${i + 1}: ${item.eyebrow}`}
                aria-current={current ? "step" : undefined}
                onClick={() => {
                  setFinished(false);
                  setIndex(i);
                }}
                className="d-inline-flex align-items-center justify-content-center p-0 border-0 bg-transparent"
                style={{ minWidth: "1.5rem", height: "1.5rem", cursor: "pointer" }}
              >
                <span
                  style={{
                    width: current ? "1.75rem" : "0.5rem",
                    height: "0.5rem",
                    borderRadius: "999px",
                    background: current ? "var(--foreground)" : "var(--border)",
                  }}
                />
              </button>
            );
          })}
        </div>

        <Button
          type="button"
          disabled={finished}
          onClick={() => {
            if (isLast) setFinished(true);
            else setIndex((value) => value + 1);
          }}
        >
          {isLast ? "Finish" : "Next"}
          <ArrowRight size={15} aria-hidden="true" />
        </Button>
      </footer>
    </main>
  );
}
