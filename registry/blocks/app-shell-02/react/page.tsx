"use client";

import { useState } from "react";
import { Bell, Plus, Search } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";

const sections = ["Overview", "Deployments", "Analytics", "Logs", "Settings"];

const deployments = [
  { id: "dpl_84a1", branch: "main", commit: "feat(billing): annual invoice export", state: "Ready", duration: "42s" },
  { id: "dpl_84a0", branch: "feat/guests", commit: "fix(auth): extend passkey timeout", state: "Building", duration: "19s" },
  { id: "dpl_849f", branch: "main", commit: "chore(docs): update API rate table", state: "Ready", duration: "38s" },
];

export default function Page() {
  const [section, setSection] = useState("Deployments");

  return (
    <div className="min-vh-100 d-flex flex-column bg-body">
      <header className="border-bottom px-4 md:px-7 py-3">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div className="d-flex align-items-center gap-3">
            <span className="fw-semibold">Acme</span>
            <span className="fg-3">/</span>
            <span className="small fw-medium">northwind-web</span>
            <Badge variant="outline">Production</Badge>
          </div>
          <div className="d-flex align-items-center gap-2">
            <div className="d-none sm:d-flex align-items-center gap-2 border px-2" style={{ borderRadius: "var(--radius)" }}>
              <Search size={14} className="fg-3" aria-hidden="true" />
              <Input aria-label="Search deployments" placeholder="Jump to..." className="border-0 shadow-none form-control-sm" style={{ width: "11rem" }} />
            </div>
            <Button type="button" variant="ghost" size="icon" aria-label="Notifications">
              <Bell size={16} aria-hidden="true" />
            </Button>
            <Avatar size="sm">
              <AvatarFallback>AO</AvatarFallback>
            </Avatar>
          </div>
        </div>

        <nav aria-label="Project sections" className="d-flex flex-wrap gap-1 mt-3">
          {sections.map((item) => {
            const active = section === item;
            return (
              <Button
                key={item}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => setSection(item)}
                variant="ghost"
                size="sm"
                style={
                  active
                    ? { borderBottom: "2px solid var(--foreground)", borderRadius: 0, fontWeight: 600 }
                    : { borderBottom: "2px solid transparent", borderRadius: 0 }
                }
              >
                {item}
              </Button>
            );
          })}
        </nav>
      </header>

      <main className="px-4 md:px-7 py-6 flex-grow-1 mx-auto w-100" style={{ maxWidth: "70rem" }}>
        <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-5">
          <div>
            <p className="fg-3 small mb-1">northwind-web</p>
            <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
              {section}
            </h1>
          </div>
          <Button type="button" size="sm">
            <Plus size={14} aria-hidden="true" />
            Trigger deploy
          </Button>
        </div>

        <Row gutter={4} className="mb-5">
          {[
            ["Success rate", "99.4%", "Last 30 days"],
            ["Median build", "41s", "Down 6s this week"],
            ["Active previews", "08", "3 awaiting review"],
          ].map(([label, value, note]) => (
            <Col key={label} span={12} md={4}>
              <div className="border-top pt-3">
                <p className="fg-3 small mb-1">{label}</p>
                <p className="h3 mb-1" style={{ fontVariantNumeric: "tabular-nums", letterSpacing: "-0.04em" }}>
                  {value}
                </p>
                <p className="fg-3 small mb-0">{note}</p>
              </div>
            </Col>
          ))}
        </Row>

        <ul className="list-unstyled mb-0">
          {deployments.map((d) => (
            <li key={d.id} className="border-top py-3 d-flex flex-wrap align-items-center justify-content-between gap-3">
              <div>
                <p className="mb-0 fw-medium">{d.commit}</p>
                <p className="fg-3 small mb-0 font-monospace">
                  {d.id} · {d.branch}
                </p>
              </div>
              <div className="d-flex align-items-center gap-3">
                <Badge variant={d.state === "Ready" ? "default" : "secondary"}>{d.state}</Badge>
                <span className="fg-3 small font-monospace">{d.duration}</span>
              </div>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
