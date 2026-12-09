"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const rows = [
  { key: "Tenant ID", value: "org_01j8r4x9n2m0k7", mono: true, copyable: true },
  { key: "Workspace name", value: "Acme Engineering", mono: false, copyable: false },
  { key: "Primary region", value: "eu-west-1 (Frankfurt)", mono: true, copyable: false },
  { key: "SSO provider", value: "Okta SAML 2.0", mono: false, copyable: false, badge: "Verified" },
  { key: "Webhook secret", value: "whsec_live_98a1f3c4e72b", mono: true, copyable: true },
  { key: "Billing contact", value: "finance@acme.io", mono: false, copyable: true },
];

export default function Page() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copy = (key: string, value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedKey(key);
  };

  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "56rem" }}>
      <header className="border-bottom pb-4 mb-4">
        <p className="fg-3 small mb-1">Workspace metadata</p>
        <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
          Description list
        </h1>
      </header>

      <dl className="mb-0">
        {rows.map((row) => (
          <div key={row.key} className="border-bottom py-3 row g-2 align-items-center m-0">
            <dt className="col-sm-4 px-0 fg-3 small fw-normal">{row.key}</dt>
            <dd className="col-sm-8 px-0 mb-0 d-flex flex-wrap align-items-center justify-content-between gap-2">
              <div className="d-flex align-items-center gap-2">
                <span className={row.mono ? "font-monospace small" : "small fw-medium"}>{row.value}</span>
                {row.badge ? <Badge variant="secondary">{row.badge}</Badge> : null}
              </div>
              {row.copyable ? (
                <Button type="button" size="sm" variant="ghost" onClick={() => copy(row.key, row.value)}>
                  {copiedKey === row.key ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                  {copiedKey === row.key ? "Copied" : "Copy"}
                </Button>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>
    </main>
  );
}
