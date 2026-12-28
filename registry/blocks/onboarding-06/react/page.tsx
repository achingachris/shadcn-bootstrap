"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import { ArrowRight, Check } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Switch } from "@/components/ui/switch";

const plans = [
  {
    id: "starter",
    name: "Starter",
    monthly: 0,
    summary: "For solo work or testing a first project.",
    items: ["Up to 3 members", "2 active projects", "Weekly summary email"],
  },
  {
    id: "team",
    name: "Team",
    monthly: 12,
    summary: "For product and engineering teams shipping weekly.",
    badge: "Most popular",
    items: ["Unlimited projects", "Guest review links", "SSO & passkey policy", "Audit log (1 year)"],
  },
  {
    id: "company",
    name: "Company",
    monthly: 29,
    summary: "For multiple teams with residency and compliance needs.",
    items: ["Data residency choice", "SCIM provisioning", "Dedicated support", "Custom invoicing"],
  },
];

const onInvertedBadge: CSSProperties = {
  background: "var(--background)",
  color: "var(--foreground)",
  borderColor: "var(--background)",
};

export default function Page() {
  const [yearly, setYearly] = useState(true);
  const [selected, setSelected] = useState("team");
  const [confirmed, setConfirmed] = useState(false);

  const activePlan = plans.find((plan) => plan.id === selected) ?? plans[1];
  const activePrice = yearly ? activePlan.monthly * 10 : activePlan.monthly;

  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
      <div className="w-100 d-flex flex-column gap-5" style={{ maxWidth: "62rem" }}>
        <header className="d-flex flex-wrap align-items-end justify-content-between gap-4 border-bottom pb-4">
          <div>
            <p className="fg-3 small mb-1">Step 3 of 3 · Plan</p>
            <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
              Choose how Northwind starts
            </h1>
          </div>
          <div className="d-flex align-items-center gap-2">
            <span id="onboarding-billing-toggle" className="small">
              Bill yearly (2 months free)
            </span>
            <Switch
              checked={yearly}
              onCheckedChange={setYearly}
              aria-labelledby="onboarding-billing-toggle"
            />
          </div>
        </header>

        <div role="radiogroup" aria-label="Workspace plan">
          <Row gutter={4}>
            {plans.map((plan) => {
              const isSelected = selected === plan.id;
              const price = yearly ? plan.monthly * 10 : plan.monthly;
              return (
                <Col key={plan.id} span={12} lg={4}>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => {
                      setSelected(plan.id);
                      setConfirmed(false);
                    }}
                    className="w-100 h-100 text-start p-5 d-flex flex-column gap-4"
                    style={
                      isSelected
                        ? {
                            background: "var(--foreground)",
                            color: "var(--background)",
                            border: "1px solid var(--foreground)",
                            borderRadius: "calc(var(--radius) + 6px)",
                            cursor: "pointer",
                          }
                        : {
                            background: "var(--background)",
                            color: "var(--foreground)",
                            border: "1px solid var(--border)",
                            borderRadius: "calc(var(--radius) + 6px)",
                            cursor: "pointer",
                          }
                    }
                  >
                    <div className="d-flex align-items-center justify-content-between gap-2 w-100">
                      <span className="fw-semibold">{plan.name}</span>
                      {plan.badge ? (
                        <Badge variant="outline" style={isSelected ? onInvertedBadge : undefined}>
                          {plan.badge}
                        </Badge>
                      ) : null}
                    </div>

                    <div>
                      <p className="mb-1">
                        {yearly && plan.monthly > 0 ? (
                          <span
                            className="text-decoration-line-through me-2 small"
                            style={{ opacity: 0.6, fontVariantNumeric: "tabular-nums" }}
                          >
                            ${plan.monthly * 12}
                          </span>
                        ) : null}
                        <span
                          className="fw-semibold"
                          style={{
                            fontSize: "2.25rem",
                            letterSpacing: "-0.05em",
                            lineHeight: 1,
                            fontVariantNumeric: "tabular-nums",
                          }}
                        >
                          ${price}
                        </span>
                      </p>
                      <p className="small mb-0" style={{ opacity: 0.72 }}>
                        {plan.monthly === 0
                          ? "Free forever"
                          : yearly
                            ? "per seat, per year"
                            : "per seat, per month"}
                      </p>
                    </div>

                    <p className="small mb-0" style={{ opacity: 0.8 }}>
                      {plan.summary}
                    </p>

                    <ul className="list-unstyled d-flex flex-column gap-2 mb-0 small mt-auto">
                      {plan.items.map((item) => (
                        <li key={item} className="d-flex align-items-center gap-2">
                          <Check size={14} aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </button>
                </Col>
              );
            })}
          </Row>
        </div>

        <footer className="border-top pt-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
          {confirmed ? (
            <p role="status" className="mb-0 fw-medium">
              {activePlan.monthly === 0
                ? `Selected ${activePlan.name}. It stays free.`
                : `Selected ${activePlan.name} ($${activePrice} ${yearly ? "yearly" : "monthly"}). No card charged during the 14-day trial.`}
            </p>
          ) : (
            <p className="fg-3 small mb-0">
              Selected: <strong className="fg-body">{activePlan.name}</strong> ·{" "}
              {activePlan.monthly === 0
                ? "Free"
                : `$${activePrice} per seat ${yearly ? "per year" : "per month"} after 14-day trial`}
            </p>
          )}

          <div className="d-flex flex-wrap align-items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setSelected("starter");
                setConfirmed(true);
              }}
            >
              Start on Free
            </Button>
            <Button type="button" onClick={() => setConfirmed(true)}>
              {activePlan.monthly === 0 ? "Continue on Starter" : `Start 14-day ${activePlan.name} trial`}
              <ArrowRight size={15} aria-hidden="true" />
            </Button>
          </div>
        </footer>
      </div>
    </main>
  );
}
