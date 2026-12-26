"use client";

import { useState } from "react";
import { Camera } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

import styles from "./page.module.css";

const diagnostics = `app: northwind-web@0.0.6
browser: Safari 19.1
os: macOS 15.3
viewport: 1280x800
locale: en-KE
session: 8f2c1a
lastRoute: /billing/invoices
errors: 1 (TypeError: Cannot read properties of undefined)`;

export default function Page() {
  const [includeDiagnostics, setIncludeDiagnostics] = useState(true);
  const [sent, setSent] = useState(false);

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto" style={{ maxWidth: "42rem" }}>
      <header className="mb-5 border-bottom pb-4">
        <p className="fg-3 small mb-1">Diagnostics</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Report a problem
        </h1>
        <p className="fg-3 mb-0">Attach a screenshot and optional environment details.</p>
      </header>

      {sent ? (
        <div className="border rounded-4 p-4">
          <h2 className="h4 mb-2">Report filed</h2>
          <p className="fg-3 mb-3">
            Thanks. Engineering received the screenshot{includeDiagnostics ? " and diagnostics" : ""}.
          </p>
          <Button type="button" variant="outline" onClick={() => setSent(false)}>
            File another report
          </Button>
        </div>
      ) : (
        <form
          className="d-flex flex-column gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            setSent(true);
          }}
        >
          <div>
            <div className="d-flex align-items-center justify-content-between gap-2 mb-2">
              <p className="fw-medium mb-0">Screenshot</p>
              <Badge variant="secondary">Auto-captured</Badge>
            </div>
            <div className={styles.shot} role="img" aria-label="Screenshot of the billing invoices page">
              <span className="d-inline-flex align-items-center gap-2 small fg-3">
                <Camera size={16} aria-hidden="true" />
                billing / invoices
              </span>
            </div>
          </div>

          <Field>
            <FieldLabel htmlFor="problem-note">What went wrong?</FieldLabel>
            <Textarea
              id="problem-note"
              rows={4}
              required
              placeholder="Describe the unexpected behavior"
            />
            <FieldDescription>Avoid passwords or personal data in the note.</FieldDescription>
          </Field>

          <label className="d-flex align-items-start gap-3 border rounded-4 p-3">
            <Checkbox
              checked={includeDiagnostics}
              onCheckedChange={setIncludeDiagnostics}
              className="mt-1"
            />
            <span>
              <span className="d-block fw-medium">Include diagnostics</span>
              <span className="fg-3 small d-block">
                Browser, route, and the last client error. No account secrets.
              </span>
            </span>
          </label>

          {includeDiagnostics ? (
            <pre dir="ltr" className={`${styles.diagnostics} mb-0`} role="region" aria-label="Diagnostics preview">
              {diagnostics}
            </pre>
          ) : null}

          <Button type="submit" className="align-self-start">
            Send report
          </Button>
        </form>
      )}
    </main>
  );
}
