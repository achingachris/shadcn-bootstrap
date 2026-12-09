"use client";

import { useState } from "react";
import { Download, FileText, Key, Plus, Shield, Users } from "lucide-react";

import { Col, Row } from "@/components/ui/grid";
import { Kbd, KbdGroup } from "@/components/ui/kbd";

const actions = [
  { id: "project", title: "New project", note: "Scaffold a blank workspace brief", keys: ["N", "P"], icon: Plus },
  { id: "invite", title: "Invite member", note: "Send role-scoped email invites", keys: ["I"], icon: Users },
  { id: "key", title: "Generate API key", note: "Mint a short-lived token", keys: ["G", "K"], icon: Key },
  { id: "report", title: "Export weekly report", note: "Download CSV or PDF summary", keys: ["E"], icon: Download },
  { id: "policy", title: "Audit permissions", note: "Review active SSO and SCIM roles", keys: ["A"], icon: Shield },
  { id: "doc", title: "Draft release notes", note: "Open the markdown changelog editor", keys: ["R"], icon: FileText },
];

export default function Page() {
  const [lastTriggered, setLastTriggered] = useState<string | null>(null);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "66rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-2">
        <div>
          <p className="fg-3 small mb-1">Workspace shortcuts</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Quick actions
          </h1>
        </div>
        {lastTriggered ? (
          <span className="fg-3 small" aria-live="polite">
            Opened: <strong className="fg-body">{lastTriggered}</strong>
          </span>
        ) : null}
      </header>

      <Row className="g-3">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <Col key={action.id} sm={6} lg={4}>
              <button
                type="button"
                onClick={() => setLastTriggered(action.title)}
                className="w-100 h-100 text-start border bg-body p-4 d-flex flex-column justify-content-between gap-4"
                style={{ borderRadius: "var(--radius)", cursor: "pointer" }}
              >
                <div className="d-flex align-items-center justify-content-between gap-2 w-100">
                  <span
                    className="d-inline-flex align-items-center justify-content-center border bg-1"
                    style={{ width: "2rem", height: "2rem", borderRadius: "var(--radius)" }}
                  >
                    <Icon size={15} aria-hidden="true" />
                  </span>
                  <KbdGroup>
                    {action.keys.map((key) => (
                      <Kbd key={key}>{key}</Kbd>
                    ))}
                  </KbdGroup>
                </div>
                <div>
                  <span className="fw-medium d-block mb-1">{action.title}</span>
                  <span className="fg-3 small d-block">{action.note}</span>
                </div>
              </button>
            </Col>
          );
        })}
      </Row>
    </main>
  );
}
