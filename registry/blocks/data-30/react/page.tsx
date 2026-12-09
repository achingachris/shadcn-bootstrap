"use client";

import { useState } from "react";

import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const members = [
  { name: "Amara Osei", initials: "AO", role: "Owner" },
  { name: "Noah Kim", initials: "NK", role: "Design" },
  { name: "Priya Nair", initials: "PN", role: "Engineering" },
  { name: "Tomasz Kowalski", initials: "TK", role: "SRE" },
  { name: "Claire Dubois", initials: "CD", role: "Frontend" },
  { name: "Dev Patel", initials: "DP", role: "Finance" },
];

export default function Page() {
  const [expanded, setExpanded] = useState(false);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "52rem" }}>
      <header>
        <p className="fg-3 small mb-1">Collaborators</p>
        <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
          Avatar group
        </h1>
      </header>

      <section className="border p-4 d-flex flex-column gap-4" style={{ borderRadius: "var(--radius)" }}>
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div>
            <p className="fw-medium mb-1">Design Systems Working Group</p>
            <p className="fg-3 small mb-0">{members.length} active reviewers with write access.</p>
          </div>
          <div className="d-flex align-items-center gap-3">
            <AvatarGroup>
              {members.slice(0, 4).map((m) => (
                <Avatar key={m.initials}>
                  <AvatarFallback>{m.initials}</AvatarFallback>
                </Avatar>
              ))}
              <AvatarGroupCount>+{members.length - 4}</AvatarGroupCount>
            </AvatarGroup>
            <Button type="button" size="sm" variant="outline" onClick={() => setExpanded((v) => !v)} aria-expanded={expanded}>
              {expanded ? "Hide roster" : "View all"}
            </Button>
          </div>
        </div>

        <div className="border-top pt-4 d-flex flex-wrap align-items-center gap-5">
          <div>
            <span className="fg-3 small d-block mb-2">Small</span>
            <AvatarGroup>
              {members.slice(0, 3).map((m) => (
                <Avatar key={m.initials} size="sm">
                  <AvatarFallback>{m.initials}</AvatarFallback>
                </Avatar>
              ))}
              <AvatarGroupCount>+3</AvatarGroupCount>
            </AvatarGroup>
          </div>
          <div>
            <span className="fg-3 small d-block mb-2">Large</span>
            <AvatarGroup>
              {members.slice(0, 3).map((m) => (
                <Avatar key={m.initials} size="lg">
                  <AvatarFallback>{m.initials}</AvatarFallback>
                </Avatar>
              ))}
              <AvatarGroupCount>+3</AvatarGroupCount>
            </AvatarGroup>
          </div>
        </div>

        {expanded ? (
          <ul className="list-unstyled mb-0 border-top pt-3 d-flex flex-column gap-2">
            {members.map((member) => (
              <li key={member.name} className="d-flex align-items-center justify-content-between py-1 small">
                <div className="d-flex align-items-center gap-2">
                  <Avatar size="sm">
                    <AvatarFallback>{member.initials}</AvatarFallback>
                  </Avatar>
                  <span className="fw-medium">{member.name}</span>
                </div>
                <Badge variant="outline">{member.role}</Badge>
              </li>
            ))}
          </ul>
        ) : null}
      </section>
    </main>
  );
}
