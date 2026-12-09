"use client";

import { useState } from "react";
import { CircleCheck, MailCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";

export default function Page() {
  const [email, setEmail] = useState("amina@northwind.com");
  const [draft, setDraft] = useState("amina@northwind.com");
  const [editing, setEditing] = useState(false);
  const [verified, setVerified] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
      <div className="w-100" style={{ maxWidth: "52rem" }}>
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3 mb-5">
          <div className="d-flex align-items-center gap-2">
            <span className="fw-semibold">Acme</span>
            <span className="fg-3">/</span>
            <span className="fg-3 small">Email verification</span>
          </div>
          <Badge variant={verified ? "default" : "outline"}>{verified ? "Verified" : "Pending confirmation"}</Badge>
        </div>

        <Row gutter={6} className="align-items-start">
          <Col span={12} lg={6}>
            <div className="d-flex flex-column gap-3">
              {verified ? <CircleCheck size={24} aria-hidden="true" /> : <MailCheck size={24} aria-hidden="true" />}
              <h1
                className="mb-0"
                style={{
                  fontSize: "clamp(2rem, 4vw, 2.75rem)",
                  letterSpacing: "-0.04em",
                  lineHeight: 1.05,
                }}
              >
                {verified ? "Your address is confirmed." : "Confirm your email address."}
              </h1>
              <p className="fg-3 mb-0" style={{ lineHeight: 1.55 }}>
                {verified
                  ? `${email} is now verified. You can invite teammates, receive review alerts, and manage billing.`
                  : `We sent a confirmation link to ${email}. Confirming your address keeps account recovery and workspace invites secure.`}
              </p>
              <ul className="d-flex flex-column gap-2 list-unstyled border-top pt-3 mb-0 small fg-3">
                <li>01 · Receive notifications when reviews need sign-off</li>
                <li>02 · Invite collaborators to shared projects</li>
                <li>03 · Recover access if you lose a device</li>
              </ul>
            </div>
          </Col>

          <Col span={12} lg={6}>
            <div className="border-top pt-4 d-flex flex-column gap-4">
              {verified ? (
                <div className="d-flex flex-column gap-3">
                  <p className="mb-0 fw-medium">Everything is ready.</p>
                  <div className="d-flex flex-wrap gap-2">
                    <Button asChild>
                      <a href="#">Go to workspace</a>
                    </Button>
                    <Button type="button" variant="ghost" onClick={() => setVerified(false)}>
                      Reset preview
                    </Button>
                  </div>
                </div>
              ) : editing ? (
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    setEmail(draft);
                    setEditing(false);
                    setNotice(`Updated address and sent a new confirmation to ${draft}.`);
                  }}
                >
                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="verify-email-input">New email address</FieldLabel>
                      <Input
                        id="verify-email-input"
                        type="email"
                        autoComplete="email"
                        required
                        value={draft}
                        onChange={(event) => setDraft(event.target.value)}
                      />
                    </Field>
                    <div className="d-flex flex-wrap gap-2">
                      <Button type="submit">Update and resend</Button>
                      <Button type="button" variant="outline" onClick={() => setEditing(false)}>
                        Cancel
                      </Button>
                    </div>
                  </FieldGroup>
                </form>
              ) : (
                <>
                  <div className="d-flex flex-column gap-1">
                    <span className="fg-3 small">Sent to</span>
                    <span className="font-monospace fw-medium">{email}</span>
                  </div>
                  <div className="d-flex flex-wrap gap-2">
                    <Button
                      type="button"
                      onClick={() => setNotice(`Sent another verification link to ${email}.`)}
                    >
                      Resend verification email
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setDraft(email);
                        setEditing(true);
                      }}
                    >
                      Change email
                    </Button>
                  </div>
                  {notice ? (
                    <p role="status" className="fg-3 small mb-0">
                      {notice}
                    </p>
                  ) : null}
                  <div className="border-top pt-3 d-flex align-items-center justify-content-between gap-2">
                    <span className="fg-3 small">Already clicked the link?</span>
                    <Button type="button" variant="ghost" size="sm" onClick={() => setVerified(true)}>
                      Check status
                    </Button>
                  </div>
                </>
              )}
            </div>
          </Col>
        </Row>
      </div>
    </main>
  );
}
