"use client";

import { useState } from "react";
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";

import styles from "./page.module.css";

type Banner = "info" | "success" | "warning" | "error";

const copy: Record<Banner, { title: string; body: string; icon: typeof Info }> = {
  info: {
    title: "Scheduled maintenance",
    body: "Exports pause Saturday 02:00 to 04:00 UTC. Reads stay available.",
    icon: Info,
  },
  success: {
    title: "Workspace verified",
    body: "Billing email confirmed. Invoices now go to finance@northwind.co.",
    icon: CircleCheck,
  },
  warning: {
    title: "Storage nearing the plan limit",
    body: "You are using 46 GB of 50 GB. Free space or upgrade before uploads fail.",
    icon: TriangleAlert,
  },
  error: {
    title: "Payment failed",
    body: "We could not charge the card on file. Update payment to keep Team seats active.",
    icon: CircleAlert,
  },
};

export default function Page() {
  const [visible, setVisible] = useState<Record<Banner, boolean>>({
    info: true,
    success: true,
    warning: true,
    error: true,
  });

  return (
    <main className="min-vh-100">
      <div className="d-flex flex-column gap-2 px-7 pt-4">
        {(Object.keys(copy) as Banner[]).map((kind) => {
          if (!visible[kind]) return null;
          const item = copy[kind];
          const Icon = item.icon;
          return (
            <Alert
              key={kind}
              variant={kind === "error" ? "destructive" : "default"}
              className={`${styles.banner} ${styles[kind]} position-relative pe-11`}
            >
              <Icon aria-hidden="true" />
              <AlertTitle>{item.title}</AlertTitle>
              <AlertDescription>{item.body}</AlertDescription>
              <Button
                type="button"
                size="icon-sm"
                variant="ghost"
                className="position-absolute top-50 end-0 translate-middle-y me-2"
                aria-label={`Dismiss ${item.title}`}
                onClick={() => setVisible((current) => ({ ...current, [kind]: false }))}
              >
                <X size={14} aria-hidden="true" />
              </Button>
            </Alert>
          );
        })}
      </div>

      <div className="px-7 py-8">
        <div className="mx-auto" style={{ maxWidth: "56rem" }}>
          <p className="fg-3 small mb-2">Dashboard</p>
          <h1 className="h3 mb-5" style={{ letterSpacing: "-0.03em" }}>
            Northwind overview
          </h1>
          <Row gutter={4}>
            {["Active seats", "Open invoices", "Avg. response"].map((label) => (
              <Col key={label} span={12} md={4}>
                <div className="border-top pt-3">
                  <p className="fg-3 small mb-1">{label}</p>
                  <p className="h4 mb-0" style={{ letterSpacing: "-0.03em" }}>
                    {label === "Active seats" ? "38" : label === "Open invoices" ? "4" : "2h"}
                  </p>
                </div>
              </Col>
            ))}
          </Row>
          {!Object.values(visible).some(Boolean) ? (
            <Button className="mt-6" variant="outline" onClick={() => setVisible({ info: true, success: true, warning: true, error: true })}>
              Show banners again
            </Button>
          ) : null}
        </div>
      </div>
    </main>
  );
}
