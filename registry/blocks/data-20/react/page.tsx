"use client";

import { useState } from "react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Chip } from "@/components/ui/chip";
import { Col, Row } from "@/components/ui/grid";

const divisions = [
  {
    lead: { name: "Amara Osei", initials: "AO", title: "VP Engineering", dept: "Engineering" },
    reports: [
      { name: "Tomasz Kowalski", initials: "TK", title: "Staff SRE", count: 6 },
      { name: "Claire Dubois", initials: "CD", title: "Frontend Lead", count: 8 },
    ],
  },
  {
    lead: { name: "Noah Kim", initials: "NK", title: "Head of Design", dept: "Design" },
    reports: [
      { name: "Sora Tanaka", initials: "ST", title: "Design Systems", count: 4 },
      { name: "Maya Brooks", initials: "MB", title: "Product Design", count: 5 },
    ],
  },
  {
    lead: { name: "Priya Nair", initials: "PN", title: "VP Operations", dept: "Operations" },
    reports: [
      { name: "Dev Patel", initials: "DP", title: "Finance & Billing", count: 3 },
      { name: "Lina Morales", initials: "LM", title: "Customer Success", count: 7 },
    ],
  },
];

export default function Page() {
  const [dept, setDept] = useState("All");
  const visible = dept === "All" ? divisions : divisions.filter((d) => d.lead.dept === dept);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "72rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Reporting structure</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Org chart
          </h1>
        </div>
        <div className="d-flex flex-wrap gap-2" role="group" aria-label="Filter department">
          {["All", "Engineering", "Design", "Operations"].map((d) => (
            <Chip key={d} variant="outline" pressed={dept === d} onPressedChange={() => setDept(d)}>
              {d}
            </Chip>
          ))}
        </div>
      </header>

      <div className="d-flex justify-content-center">
        <article className="border p-4 d-flex align-items-center gap-3" style={{ borderRadius: "var(--radius)", minWidth: "18rem" }}>
          <Avatar>
            <AvatarFallback>EK</AvatarFallback>
          </Avatar>
          <div>
            <span className="fw-semibold d-block">Elena Koster</span>
            <span className="fg-3 small">Chief Executive Officer · 36 people</span>
          </div>
        </article>
      </div>

      <Row className="g-4 border-top pt-4">
        {visible.map((division) => (
          <Col key={division.lead.name} lg={visible.length === 1 ? 12 : 4}>
            <section className="d-flex flex-column gap-3">
              <article className="border bg-1 p-3 d-flex align-items-center justify-content-between gap-2" style={{ borderRadius: "var(--radius)" }}>
                <div className="d-flex align-items-center gap-3">
                  <Avatar>
                    <AvatarFallback>{division.lead.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <span className="fw-semibold small d-block">{division.lead.name}</span>
                    <span className="fg-3 small">{division.lead.title}</span>
                  </div>
                </div>
                <Badge variant="outline">{division.lead.dept}</Badge>
              </article>

              <ul className="list-unstyled mb-0 d-flex flex-column gap-2" style={{ borderInlineStart: "1px solid var(--border)", paddingInlineStart: "1rem", marginInlineStart: "1rem" }}>
                {division.reports.map((rep) => (
                  <li key={rep.name} className="border p-3 d-flex align-items-center justify-content-between gap-2" style={{ borderRadius: "var(--radius)" }}>
                    <div className="d-flex align-items-center gap-2">
                      <Avatar>
                        <AvatarFallback>{rep.initials}</AvatarFallback>
                      </Avatar>
                      <div className="small">
                        <span className="fw-medium d-block">{rep.name}</span>
                        <span className="fg-3">{rep.title}</span>
                      </div>
                    </div>
                    <span className="fg-3 small font-monospace">{rep.count}</span>
                  </li>
                ))}
              </ul>
            </section>
          </Col>
        ))}
      </Row>
    </main>
  );
}
