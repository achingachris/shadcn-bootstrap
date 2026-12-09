"use client";

import { useState } from "react";
import { GitBranch, Hash, Mail, MessageSquare } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";

type Integration = {
  id: string;
  name: string;
  description: string;
  icon: typeof Hash;
  connected: boolean;
  detail?: string;
};

const seed: Integration[] = [
  {
    id: "slack",
    name: "Slack",
    description: "Post approvals and digests to a channel.",
    icon: Hash,
    connected: true,
    detail: "#product-updates",
  },
  {
    id: "github",
    name: "GitHub",
    description: "Sync pull request status to briefs.",
    icon: GitBranch,
    connected: true,
    detail: "northwind/app",
  },
  {
    id: "linear",
    name: "Linear",
    description: "Create issues from review comments.",
    icon: MessageSquare,
    connected: false,
  },
  {
    id: "resend",
    name: "Resend",
    description: "Send transactional email from automations.",
    icon: Mail,
    connected: false,
  },
];

export default function Page() {
  const [apps, setApps] = useState(seed);

  const toggle = (id: string) => {
    setApps((prev) =>
      prev.map((app) =>
        app.id === id
          ? {
              ...app,
              connected: !app.connected,
              detail: !app.connected ? "Connected just now" : undefined,
            }
          : app,
      ),
    );
  };

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "52rem" }}>
      <header className="border-bottom pb-4">
        <p className="fg-3 small mb-1">Settings</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Integrations
        </h1>
        <p className="fg-3 mb-0">Connect apps your workspace uses every day.</p>
      </header>

      <Row className="g-3">
        {apps.map((app) => {
          const Icon = app.icon;
          return (
            <Col key={app.id} span={12} md={6}>
              <article className="border p-4 h-100 d-flex flex-column gap-3" style={{ borderRadius: "var(--radius)" }}>
                <div className="d-flex align-items-start justify-content-between gap-3">
                  <div className="d-flex align-items-center gap-3">
                    <div
                      className="d-flex align-items-center justify-content-center border"
                      style={{ width: "2.5rem", height: "2.5rem", borderRadius: "var(--radius)" }}
                    >
                      <Icon size={16} aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="h6 mb-0">{app.name}</h2>
                      {app.connected ? <Badge variant="secondary">Connected</Badge> : null}
                    </div>
                  </div>
                </div>
                <p className="fg-3 small mb-0 flex-grow-1">{app.description}</p>
                {app.connected && app.detail ? <p className="small mb-0 font-monospace">{app.detail}</p> : null}
                <div className="d-flex flex-wrap gap-2">
                  {app.connected ? (
                    <>
                      <Button type="button" size="sm" variant="outline">
                        Manage
                      </Button>
                      <Button type="button" size="sm" variant="ghost" onClick={() => toggle(app.id)}>
                        Disconnect
                      </Button>
                    </>
                  ) : (
                    <Button type="button" size="sm" onClick={() => toggle(app.id)}>
                      Connect
                    </Button>
                  )}
                </div>
              </article>
            </Col>
          );
        })}
      </Row>
    </main>
  );
}
