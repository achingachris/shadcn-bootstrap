"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type Channel = "email" | "push" | "slack";

const events = [
  { id: "mentions", label: "Mentions", description: "Someone @mentions you in a comment" },
  { id: "approvals", label: "Approvals", description: "A brief needs your review" },
  { id: "billing", label: "Billing", description: "Invoices, failed payments, plan changes" },
  { id: "security", label: "Security", description: "New device sign-ins and API key use" },
  { id: "digest", label: "Weekly digest", description: "Friday summary of workspace activity" },
] as const;

const channels: { key: Channel; label: string }[] = [
  { key: "email", label: "Email" },
  { key: "push", label: "Push" },
  { key: "slack", label: "Slack" },
];

const initial: Record<string, Record<Channel, boolean>> = {
  mentions: { email: true, push: true, slack: true },
  approvals: { email: true, push: true, slack: false },
  billing: { email: true, push: false, slack: false },
  security: { email: true, push: true, slack: true },
  digest: { email: true, push: false, slack: false },
};

export default function Page() {
  const [matrix, setMatrix] = useState(initial);
  const [saved, setSaved] = useState(false);

  const toggle = (eventId: string, channel: Channel, next: boolean) => {
    setMatrix((prev) => ({
      ...prev,
      [eventId]: { ...prev[eventId], [channel]: next },
    }));
    setSaved(false);
  };

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "52rem" }}>
      <header className="border-bottom pb-4">
        <p className="fg-3 small mb-1">Settings</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Notifications
        </h1>
        <p className="fg-3 mb-0">Choose which events reach you on email, push, and Slack.</p>
      </header>

      <div className="border overflow-auto" style={{ borderRadius: "var(--radius)" }}>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead style={{ minWidth: "14rem" }}>Event</TableHead>
              {channels.map((channel) => (
                <TableHead key={channel.key} className="text-center" style={{ width: "6.5rem" }}>
                  {channel.label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {events.map((event) => (
              <TableRow key={event.id}>
                <TableCell>
                  <p className="fw-medium small mb-0">{event.label}</p>
                  <p className="fg-3 small mb-0">{event.description}</p>
                </TableCell>
                {channels.map((channel) => (
                  <TableCell key={channel.key} className="text-center">
                    <Switch
                      checked={matrix[event.id][channel.key]}
                      onCheckedChange={(next) => toggle(event.id, channel.key, next)}
                      aria-label={`${event.label} via ${channel.label}`}
                    />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="d-flex align-items-center gap-3">
        <Button
          type="button"
          onClick={() => {
            setSaved(true);
          }}
        >
          Save preferences
        </Button>
        {saved ? (
          <span role="status" className="fg-3 small">
            Preferences saved.
          </span>
        ) : null}
      </div>
    </main>
  );
}
