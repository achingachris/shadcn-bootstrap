"use client";

import { useState } from "react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Col, Row } from "@/components/ui/grid";

const plans = [
  {
    id: "starter",
    name: "Starter",
    price: "$29",
    blurb: "For small teams getting started.",
    features: ["5 seats", "10 GB storage", "Email support"],
  },
  {
    id: "team",
    name: "Team",
    price: "$79",
    blurb: "Collaboration tools for growing orgs.",
    features: ["25 seats", "100 GB storage", "Priority support", "SSO"],
  },
  {
    id: "business",
    name: "Business",
    price: "$199",
    blurb: "Controls and limits for larger workspaces.",
    features: ["Unlimited seats", "1 TB storage", "Dedicated CSM", "Audit log"],
  },
] as const;

export default function Page() {
  const [plan, setPlan] = useState("team");
  const [canceled, setCanceled] = useState(false);

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "58rem" }}>
      <header className="border-bottom pb-4">
        <p className="fg-3 small mb-1">Settings</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Subscription
        </h1>
        <p className="fg-3 mb-0">Change your plan or cancel at the end of the billing period.</p>
      </header>

      {canceled ? (
        <Alert variant="destructive">
          <AlertTitle>Cancellation scheduled</AlertTitle>
          <AlertDescription>
            Team plan stays active until Apr 1, 2026. You can resume anytime before then.
          </AlertDescription>
        </Alert>
      ) : (
        <Alert>
          <AlertTitle>Current plan: Team</AlertTitle>
          <AlertDescription>Renews Apr 1, 2026 · $79 / month · 14 of 25 seats used.</AlertDescription>
        </Alert>
      )}

      <Row className="g-3">
        {plans.map((item) => {
          const selected = plan === item.id;
          return (
            <Col key={item.id} span={12} md={4}>
              <article
                className={`border h-100 p-4 d-flex flex-column gap-3 ${selected ? "border-2" : ""}`}
                style={{ borderRadius: "var(--radius)" }}
              >
                <div className="d-flex align-items-start justify-content-between gap-2">
                  <div>
                    <h2 className="h5 mb-1">{item.name}</h2>
                    <p className="fg-3 small mb-0">{item.blurb}</p>
                  </div>
                  {selected ? <Badge>Current</Badge> : null}
                </div>
                <p className="mb-0">
                  <span className="h3" style={{ letterSpacing: "-0.03em" }}>
                    {item.price}
                  </span>
                  <span className="fg-3 small"> / month</span>
                </p>
                <ul className="list-unstyled small mb-0 d-flex flex-column gap-1 flex-grow-1">
                  {item.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <Button
                  type="button"
                  variant={selected ? "outline" : "default"}
                  disabled={selected || canceled}
                  onClick={() => setPlan(item.id)}
                >
                  {selected ? "Selected" : `Switch to ${item.name}`}
                </Button>
              </article>
            </Col>
          );
        })}
      </Row>

      <div className="border-top pt-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <p className="fw-medium mb-1">Cancel subscription</p>
          <p className="fg-3 small mb-0">Access continues until the period ends. Exports stay available for 30 days.</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button type="button" variant="destructive" disabled={canceled}>
              Cancel plan
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Cancel Team plan?</DialogTitle>
              <DialogDescription>
                Your workspace keeps Team features through Apr 1, 2026. After that it moves to a read-only Starter
                view.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  Keep plan
                </Button>
              </DialogClose>
              <DialogClose asChild>
                <Button type="button" variant="destructive" onClick={() => setCanceled(true)}>
                  Confirm cancellation
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </main>
  );
}
