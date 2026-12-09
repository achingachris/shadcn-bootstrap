"use client";

import { useState } from "react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const contacts = [
  { name: "Amara Osei", initials: "AO", email: "amara@acme.io", role: "Owner", status: "Active" },
  { name: "Noah Kim", initials: "NK", email: "noah@acme.io", role: "Admin", status: "Active" },
  { name: "Priya Nair", initials: "PN", email: "priya@acme.io", role: "Editor", status: "Active" },
  { name: "Tomasz Kowalski", initials: "TK", email: "tomasz@acme.io", role: "Editor", status: "Invited" },
  { name: "Claire Dubois", initials: "CD", email: "claire@acme.io", role: "Viewer", status: "Active" },
];

export default function Page() {
  const [showAvatars, setShowAvatars] = useState(true);
  const [compact, setCompact] = useState(false);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "52rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Directory</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Simple and avatar list
          </h1>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <Button type="button" size="sm" variant={showAvatars ? "secondary" : "outline"} onClick={() => setShowAvatars((v) => !v)}>
            {showAvatars ? "Avatars: On" : "Avatars: Off"}
          </Button>
          <Button type="button" size="sm" variant={compact ? "secondary" : "outline"} onClick={() => setCompact((v) => !v)}>
            {compact ? "Compact" : "Comfortable"}
          </Button>
        </div>
      </header>

      <ul className="list-unstyled mb-0 border" style={{ borderRadius: "var(--radius)" }}>
        {contacts.map((person, idx) => (
          <li
            key={person.email}
            className={`px-4 ${compact ? "py-2" : "py-3"} d-flex flex-wrap align-items-center justify-content-between gap-3 ${idx > 0 ? "border-top" : ""}`}
          >
            <div className="d-flex align-items-center gap-3">
              {showAvatars ? (
                <Avatar>
                  <AvatarFallback>{person.initials}</AvatarFallback>
                </Avatar>
              ) : null}
              <div>
                <span className="fw-medium d-block small">{person.name}</span>
                <span className="fg-3 small">{person.email}</span>
              </div>
            </div>
            <div className="d-flex align-items-center gap-2">
              <span className="fg-3 small">{person.role}</span>
              <Badge variant={person.status === "Active" ? "outline" : "secondary"}>{person.status}</Badge>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
