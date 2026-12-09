"use client";

import { useState } from "react";
import { Check, UserPlus } from "lucide-react";

import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function Page() {
  const [decision, setDecision] = useState<"pending" | "accepted" | "declined">("pending");

  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
      <article className="w-100 d-flex flex-column gap-5" style={{ maxWidth: "38rem" }}>
        <header className="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3">
          <span className="d-inline-flex align-items-center gap-2 small fw-medium">
            <UserPlus size={15} aria-hidden="true" />
            Workspace invitation
          </span>
          <span className="fg-3 small">Expires in 6 days</span>
        </header>

        <div className="d-flex flex-column gap-3">
          <div className="d-flex align-items-center gap-3">
            <Avatar>
              <AvatarFallback>JK</AvatarFallback>
            </Avatar>
            <div className="small">
              <span className="fw-medium">Jordan Kim</span>{" "}
              <span className="fg-3">invited you to join</span>
            </div>
          </div>

          <h1
            className="mb-0"
            style={{
              fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
              letterSpacing: "-0.045em",
              lineHeight: 0.98,
            }}
          >
            Northwind / Product
          </h1>
          <p className="fg-3 mb-0" style={{ maxWidth: "32rem", lineHeight: 1.55 }}>
            Review briefs, leave inline decisions, and publish the Friday summary with the core product team.
          </p>
        </div>

        <dl className="d-grid grid-cols-1 sm:grid-cols-3 gap-4 border-top border-bottom py-4 mb-0">
          <div>
            <dt className="fg-3 small fw-normal mb-1">Your role</dt>
            <dd className="mb-0">
              <Badge variant="outline">Editor</Badge>
            </dd>
          </div>
          <div>
            <dt className="fg-3 small fw-normal mb-1">Workspace</dt>
            <dd className="mb-0 font-monospace small">northwind.acme.app</dd>
          </div>
          <div>
            <dt className="fg-3 small fw-normal mb-1">Teammates</dt>
            <dd className="mb-0">
              <AvatarGroup>
                <Avatar size="sm">
                  <AvatarFallback>AO</AvatarFallback>
                </Avatar>
                <Avatar size="sm">
                  <AvatarFallback>ML</AvatarFallback>
                </Avatar>
                <Avatar size="sm">
                  <AvatarFallback>SR</AvatarFallback>
                </Avatar>
                <AvatarGroupCount>+8</AvatarGroupCount>
              </AvatarGroup>
            </dd>
          </div>
        </dl>

        {decision === "pending" ? (
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div className="d-flex flex-wrap gap-2">
              <Button type="button" onClick={() => setDecision("accepted")}>
                Accept invitation
              </Button>
              <Button type="button" variant="outline" onClick={() => setDecision("declined")}>
                Decline
              </Button>
            </div>
            <p className="fg-3 small mb-0">Signed in as amina@northwind.com</p>
          </div>
        ) : decision === "accepted" ? (
          <div role="status" className="d-flex flex-wrap align-items-center justify-content-between gap-3 bg-1 p-4" style={{ borderRadius: "var(--radius)" }}>
            <div className="d-flex align-items-center gap-2">
              <Check size={16} aria-hidden="true" />
              <span className="fw-medium">You joined Northwind / Product as Editor.</span>
            </div>
            <Button type="button" variant="ghost" size="sm" onClick={() => setDecision("pending")}>
              Reset preview
            </Button>
          </div>
        ) : (
          <div role="status" className="d-flex flex-wrap align-items-center justify-content-between gap-3 border p-4" style={{ borderRadius: "var(--radius)" }}>
            <span className="fg-3 small">Invitation declined. Jordan will not be notified until you confirm.</span>
            <Button type="button" variant="outline" size="sm" onClick={() => setDecision("pending")}>
              Undo
            </Button>
          </div>
        )}
      </article>
    </main>
  );
}
