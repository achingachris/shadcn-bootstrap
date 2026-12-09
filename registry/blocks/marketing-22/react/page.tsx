"use client";

import { useState } from "react";
import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Switch } from "@/components/ui/switch";

const plans = [
  { name: "Starter", monthly: 0, items: ["3 people", "1 project"], cta: "Start free" },
  { name: "Team", monthly: 12, items: ["Unlimited projects", "Guests", "SSO"], cta: "Start a team" },
  { name: "Company", monthly: 29, items: ["Region choice", "A security review", "Invoicing"], cta: "Contact sales" },
];

export default function Page() {
  const [yearly, setYearly] = useState(true);

  return (
    <section className="px-7 py-11">
      <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-5">
        <h2 className="mb-0" style={{ letterSpacing: "-0.03em" }}>
          Monthly, or the year
        </h2>
        <div className="d-flex align-items-center gap-2">
          <span id="bill-yearly">Bill yearly, two months free</span>
          <Switch checked={yearly} onCheckedChange={setYearly} aria-labelledby="bill-yearly" />
        </div>
      </div>
      <Row gutter={3}>
        {plans.map((plan) => {
          const price = yearly ? plan.monthly * 10 : plan.monthly;
          return (
            <Col key={plan.name} span={12} lg={4}>
              <article className="d-flex flex-column gap-4 h-100 border-top pt-4">
                <div>
                  <p className="fw-medium mb-2">{plan.name}</p>
                  <p className="mb-1">
                    {yearly && plan.monthly > 0 ? (
                      <span className="fg-3 text-decoration-line-through me-2">${plan.monthly * 12}</span>
                    ) : null}
                    <span className="fw-semibold" style={{ fontSize: "2.25rem", letterSpacing: "-0.04em" }}>
                      ${price}
                    </span>
                  </p>
                  <p className="fg-3 small mb-0">{yearly ? "per person, for the year" : "per person, each month"}</p>
                </div>
                <ul className="d-flex flex-column gap-2 list-unstyled mb-0 flex-grow-1">
                  {plan.items.map((item) => (
                    <li key={item} className="d-flex align-items-center gap-2">
                      <Check size={16} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button variant={plan.name === "Team" ? "default" : "outline"}>{plan.cta}</Button>
              </article>
            </Col>
          );
        })}
      </Row>
    </section>
  );
}
