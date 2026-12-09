"use client";

import { useState } from "react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

export default function Page() {
  const [enabled, setEnabled] = useState(true);
  const [testResult, setTestResult] = useState<"idle" | "ok" | "fail">("idle");
  const [saved, setSaved] = useState(false);

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "42rem" }}>
      <header className="border-bottom pb-4">
        <p className="fg-3 small mb-1">Settings</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Single sign-on
        </h1>
        <p className="fg-3 mb-0">SAML 2.0 configuration for the northwind.com domain.</p>
      </header>

      <div className="d-flex align-items-center justify-content-between gap-3">
        <div>
          <p id="sso-enabled" className="fw-medium mb-1">
            Enable SSO
          </p>
          <p className="fg-3 small mb-0">Require company accounts to authenticate through your IdP.</p>
        </div>
        <Switch checked={enabled} onCheckedChange={setEnabled} aria-labelledby="sso-enabled" />
      </div>

      <form
        className="d-flex flex-column gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          setSaved(true);
          setTestResult("idle");
        }}
      >
        <fieldset disabled={!enabled} className="border-0 p-0 m-0 d-flex flex-column gap-4">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="sso-entity">Identity provider entity ID</FieldLabel>
              <Input
                id="sso-entity"
                defaultValue="https://okta.northwind.com/sso/saml"
                className="font-monospace"
                required
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="sso-sso-url">SSO URL</FieldLabel>
              <Input
                id="sso-sso-url"
                type="url"
                defaultValue="https://okta.northwind.com/app/exk123/sso/saml"
                className="font-monospace"
                required
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="sso-acs">Assertion consumer service URL</FieldLabel>
              <Input
                id="sso-acs"
                readOnly
                value="https://app.northwind.com/auth/saml/acs"
                className="font-monospace"
              />
              <FieldDescription>Paste this into your IdP application settings.</FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="sso-cert">X.509 certificate</FieldLabel>
              <Textarea
                id="sso-cert"
                rows={5}
                className="font-monospace"
                defaultValue={`-----BEGIN CERTIFICATE-----
MIIDdzCCAl+gAwIBAgIEbT...
-----END CERTIFICATE-----`}
                required
              />
            </Field>
          </FieldGroup>
        </fieldset>

        <div className="d-flex flex-wrap align-items-center gap-2">
          <Button type="submit" disabled={!enabled}>
            Save configuration
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={!enabled}
            onClick={() => setTestResult(Math.random() > 0.2 ? "ok" : "fail")}
          >
            Test connection
          </Button>
          {saved ? (
            <span role="status" className="fg-3 small">
              Saved.
            </span>
          ) : null}
        </div>
      </form>

      {testResult === "ok" ? (
        <Alert>
          <AlertTitle>Connection succeeded</AlertTitle>
          <AlertDescription>Metadata and certificate validated against Okta in 412 ms.</AlertDescription>
        </Alert>
      ) : null}
      {testResult === "fail" ? (
        <Alert variant="destructive">
          <AlertTitle>Connection failed</AlertTitle>
          <AlertDescription>Could not fetch IdP metadata. Check the entity ID and certificate.</AlertDescription>
        </Alert>
      ) : null}
    </main>
  );
}
