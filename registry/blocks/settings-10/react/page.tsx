"use client";

import { useState, type FormEvent } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Invite = { id: string; email: string; role: string; sent: string };

const seed: Invite[] = [
  { id: "1", email: "jordan@acme.io", role: "Editor", sent: "2 days ago" },
  { id: "2", email: "sam@kestrel.lab", role: "Viewer", sent: "5 days ago" },
  { id: "3", email: "lee@harbor.grid", role: "Admin", sent: "1 week ago" },
];

export default function Page() {
  const [pending, setPending] = useState(seed);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("editor");
  const [status, setStatus] = useState("");

  const sendInvite = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = email.trim().toLowerCase();
    if (!trimmed) return;
    setPending((prev) => [
      { id: String(Date.now()), email: trimmed, role: role[0].toUpperCase() + role.slice(1), sent: "Just now" },
      ...prev,
    ]);
    setEmail("");
    setStatus(`Invite sent to ${trimmed}.`);
  };

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "42rem" }}>
      <header className="border-bottom pb-4">
        <p className="fg-3 small mb-1">Settings</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Invite members
        </h1>
        <p className="fg-3 mb-0">Send an email invite with a starting role. Pending invites expire in 14 days.</p>
      </header>

      <form className="d-flex flex-column gap-4" onSubmit={sendInvite}>
        <FieldGroup>
          <Row className="g-3 align-items-end">
            <Col span={12} md={7}>
              <Field>
                <FieldLabel htmlFor="invite-email">Email address</FieldLabel>
                <Input
                  id="invite-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="name@company.com"
                  autoComplete="email"
                />
              </Field>
            </Col>
            <Col span={12} md={5}>
              <Field>
                <FieldLabel id="invite-role-label">Role</FieldLabel>
                <Select value={role} onValueChange={setRole}>
                  <SelectTrigger aria-labelledby="invite-role-label">
                    <SelectValue placeholder="Choose a role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="editor">Editor</SelectItem>
                    <SelectItem value="viewer">Viewer</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </Col>
          </Row>
        </FieldGroup>
        <div className="d-flex align-items-center gap-3">
          <Button type="submit">Send invite</Button>
          {status ? (
            <span role="status" className="fg-3 small">
              {status}
            </span>
          ) : null}
        </div>
      </form>

      <section className="d-flex flex-column gap-3">
        <div className="d-flex align-items-center justify-content-between gap-2">
          <h2 className="h4 mb-0">Pending invites</h2>
          <Badge variant="secondary">{pending.length}</Badge>
        </div>
        {pending.length === 0 ? (
          <p className="fg-3 small mb-0 border-top pt-4">No pending invites.</p>
        ) : (
          <ul className="list-unstyled mb-0 border" style={{ borderRadius: "var(--radius)" }}>
            {pending.map((invite, index) => (
              <li
                key={invite.id}
                className={`px-4 py-3 d-flex flex-wrap align-items-center justify-content-between gap-3 ${index > 0 ? "border-top" : ""}`}
              >
                <div>
                  <span className="fw-medium small d-block">{invite.email}</span>
                  <span className="fg-3 small">
                    {invite.role} · Sent {invite.sent}
                  </span>
                </div>
                <div className="d-flex gap-2">
                  <Button type="button" size="sm" variant="outline">
                    Resend
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => setPending((prev) => prev.filter((item) => item.id !== invite.id))}
                  >
                    Revoke
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
