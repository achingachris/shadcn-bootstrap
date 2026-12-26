"use client";

import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const requests = [
  { id: "1", type: "Access", requester: "priya@northwind.com", submitted: "Mar 12, 2026", status: "In progress" },
  { id: "2", type: "Deletion", requester: "guest@agency.co", submitted: "Mar 4, 2026", status: "Completed" },
  { id: "3", type: "Export", requester: "noah@northwind.com", submitted: "Feb 21, 2026", status: "Completed" },
];

export default function Page() {
  const [analytics, setAnalytics] = useState(true);
  const [productEmail, setProductEmail] = useState(false);
  const [shareUsage, setShareUsage] = useState(true);
  const [requested, setRequested] = useState(false);

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "48rem" }}>
      <header className="border-bottom pb-4">
        <p className="fg-3 small mb-1">Settings</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Privacy and consent
        </h1>
        <p className="fg-3 mb-0">Consent toggles and subject access requests for this workspace.</p>
      </header>

      <section className="d-flex flex-column">
        {[
          {
            id: "analytics",
            label: "Product analytics",
            note: "Collect anonymous usage events to improve the product.",
            checked: analytics,
            onChange: setAnalytics,
          },
          {
            id: "email",
            label: "Product update emails",
            note: "Occasional notes about new features. Not billing or security mail.",
            checked: productEmail,
            onChange: setProductEmail,
          },
          {
            id: "share",
            label: "Share usage with partners",
            note: "Allow aggregated metrics with contracted analytics vendors.",
            checked: shareUsage,
            onChange: setShareUsage,
          },
        ].map((item, index) => (
          <div
            key={item.id}
            className={`d-flex align-items-center justify-content-between gap-3 py-4 ${index > 0 ? "border-top" : ""}`}
          >
            <div>
              <p id={`${item.id}-label`} className="fw-medium mb-1">
                {item.label}
              </p>
              <p className="fg-3 small mb-0">{item.note}</p>
            </div>
            <Switch checked={item.checked} onCheckedChange={item.onChange} aria-labelledby={`${item.id}-label`} />
          </div>
        ))}
      </section>

      <section className="d-flex flex-column gap-3">
        <div className="d-flex flex-wrap align-items-end justify-content-between gap-3">
          <div>
            <h2 className="h4 mb-1">Data requests</h2>
            <p className="fg-3 small mb-0">Access, export, and deletion requests from members.</p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={() => setRequested(true)}>
            Request my data
          </Button>
        </div>
        {requested ? (
          <p role="status" className="fg-3 small mb-0">
            Access request submitted. Expect a reply within 30 days.
          </p>
        ) : null}
        <div className="border" style={{ borderRadius: "var(--radius)" }}>
          <Table aria-label="Data requests">
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Requester</TableHead>
                <TableHead>Submitted</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requests.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="small fw-medium">{row.type}</TableCell>
                  <TableCell className="small">{row.requester}</TableCell>
                  <TableCell className="small fg-3">{row.submitted}</TableCell>
                  <TableCell>
                    <Badge variant={row.status === "Completed" ? "outline" : "secondary"}>{row.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>
    </main>
  );
}
