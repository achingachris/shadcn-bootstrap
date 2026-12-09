import type { CSSProperties } from "react";
import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";

const plans = [
  { name: "Starter", price: "$0", note: "A first project", items: ["3 people", "1 project", "The Friday note"], cta: "Start free", featured: false },
  { name: "Team", price: "$12", note: "per person, each month", items: ["Unlimited projects", "Guests", "SSO", "The review"], cta: "Start a team", featured: true },
  { name: "Company", price: "Let's talk", note: "Several teams", items: ["A shared directory", "Region choice", "A security review", "Invoicing"], cta: "Contact sales", featured: false },
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <h2 className="mb-5" style={{ letterSpacing: "-0.03em" }}>
        Start free. Add the team when the project is real.
      </h2>
      <Row gutter={3}>
        {plans.map((plan) => (
          <Col key={plan.name} span={12} lg={4}>
            <article
              className="d-flex flex-column gap-4 h-100 p-4"
              style={
                plan.featured
                  ? { background: "var(--foreground)", color: "var(--background)", borderRadius: "calc(var(--radius) + 6px)" }
                  : { border: "1px solid var(--border)", borderRadius: "calc(var(--radius) + 6px)" }
              }
            >
              <div>
                <p className="mb-2 fw-medium">{plan.name}</p>
                <p className="mb-1 fw-semibold" style={{ fontSize: "2.5rem", letterSpacing: "-0.05em", lineHeight: 1 }}>
                  {plan.price}
                </p>
                <p className="mb-0 small" style={{ opacity: 0.72 }}>
                  {plan.note}
                </p>
              </div>
              <ul className="d-flex flex-column gap-2 list-unstyled mb-0 flex-grow-1">
                {plan.items.map((item) => (
                  <li key={item} className="d-flex align-items-center gap-2">
                    <Check size={16} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                className="w-100"
                variant={plan.featured ? "outline" : "default"}
                style={
                  plan.featured
                    ? ({
                        "--bs-btn-color": "var(--foreground)",
                        "--bs-btn-bg": "var(--background)",
                        "--bs-btn-border-color": "var(--background)",
                        "--bs-btn-hover-color": "var(--foreground)",
                        "--bs-btn-hover-bg": "var(--background)",
                        "--bs-btn-hover-border-color": "var(--background)",
                      } as CSSProperties)
                    : undefined
                }
              >
                {plan.cta}
              </Button>
            </article>
          </Col>
        ))}
      </Row>
    </section>
  );
}
