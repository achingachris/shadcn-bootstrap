"use client";

import { useState } from "react";
import { ArrowRight, Building, Lock, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";

import styles from "./page.module.css";

const knownDomains: Record<string, { org: string; provider: string; protocol: string }> = {
  "northwind.com": { org: "Northwind Corp", provider: "Okta", protocol: "SAML 2.0" },
  "lumen.io": { org: "Lumen Labs", provider: "Microsoft Entra ID", protocol: "OIDC" },
  "harbor.org": { org: "Harbor Health", provider: "Google Workspace", protocol: "SAML 2.0" },
};

const standards = [
  ["SAML 2.0 & OIDC", "Connect Okta, Entra ID, Google Workspace, or OneLogin."],
  ["Domain enforcement", "Require SSO for every member on verified company domains."],
  ["SCIM provisioning", "Sync roles and deprovision seats automatically from your directory."],
];

export default function Page() {
  const [identifier, setIdentifier] = useState("amina@northwind.com");
  const [redirecting, setRedirecting] = useState(false);

  const normalized = identifier.trim().toLowerCase();
  const domain = normalized.includes("@") ? normalized.split("@")[1] ?? "" : normalized;
  const match = knownDomains[domain];

  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
      <div className="w-100" style={{ maxWidth: "58rem" }}>
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3 mb-5">
          <span className="fw-semibold">Acme</span>
          <span className="d-inline-flex align-items-center gap-2 fg-3 small">
            <Lock size={14} aria-hidden="true" />
            Enterprise single sign-on
          </span>
        </div>

        <Row gutter={6} className="align-items-start">
          <Col span={12} lg={7}>
            <div className="d-flex flex-column gap-4">
              <div>
                <h1
                  className="mb-2"
                  style={{
                    fontSize: "clamp(2rem, 4vw, 3rem)",
                    letterSpacing: "-0.045em",
                    lineHeight: 1.02,
                  }}
                >
                  Sign in with SSO
                </h1>
                <p className="fg-3 mb-0">
                  Enter your work email or company domain to route to your identity provider.
                </p>
              </div>

              {redirecting ? (
                <div role="status" className="border-top border-bottom py-4 d-flex flex-column gap-3">
                  <div className="d-flex align-items-center gap-2">
                    <ShieldCheck size={18} aria-hidden="true" />
                    <span className="fw-medium">
                      Redirecting to {match ? `${match.provider} (${match.org})` : domain || "your identity provider"}
                    </span>
                  </div>
                  <p className="fg-3 small mb-0">
                    Complete authentication with your organization. You will return to Acme automatically.
                  </p>
                  <div>
                    <Button type="button" variant="outline" size="sm" onClick={() => setRedirecting(false)}>
                      Change workspace
                    </Button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    setRedirecting(true);
                  }}
                >
                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="sso-domain">Work email or company domain</FieldLabel>
                      <Input
                        id="sso-domain"
                        type="text"
                        autoComplete="email"
                        required
                        value={identifier}
                        onChange={(event) => setIdentifier(event.target.value)}
                        placeholder="you@company.com"
                      />
                      <FieldDescription>
                        Try{" "}
                        {Object.keys(knownDomains).map((sample, index) => (
                          <span key={sample}>
                            {index > 0 ? ", " : ""}
                            <Button
                              type="button"
                              variant="link"
                              size="sm"
                              className="p-0 align-baseline"
                              onClick={() => setIdentifier(sample)}
                            >
                              {sample}
                            </Button>
                          </span>
                        ))}
                        .
                      </FieldDescription>
                    </Field>

                    {match ? (
                      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 bg-1 p-3" style={{ borderRadius: "var(--radius)" }}>
                        <div className="d-flex align-items-center gap-2">
                          <Building size={16} aria-hidden="true" />
                          <span className="small fw-medium">{match.org}</span>
                        </div>
                        <div className="d-flex align-items-center gap-2">
                          <Badge variant="outline">{match.provider}</Badge>
                          <Badge variant="secondary">{match.protocol}</Badge>
                        </div>
                      </div>
                    ) : null}

                    <Button type="submit" className="w-100" disabled={!domain}>
                      {match ? `Continue with ${match.provider}` : "Continue with SSO"}
                      <ArrowRight size={15} aria-hidden="true" />
                    </Button>
                  </FieldGroup>
                </form>
              )}

              <p className="fg-3 small mb-0">
                Not using SSO? <a href="#">Sign in with email and password</a>
              </p>
            </div>
          </Col>

          <Col span={12} lg={5}>
            <aside className={styles.aside}>
              <p className="fg-3 small fw-medium mb-3">Directory support</p>
              <dl className="d-flex flex-column gap-4 mb-0">
                {standards.map(([title, body]) => (
                  <div key={title} className="border-top pt-3">
                    <dt className="fw-medium mb-1">{title}</dt>
                    <dd className="fg-3 small mb-0">{body}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </Col>
        </Row>
      </div>
    </main>
  );
}
