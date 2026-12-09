"use client";

import { useState } from "react";
import { Check, ChevronDown, ChevronRight, Copy } from "lucide-react";

import { Button } from "@/components/ui/button";

const payload = {
  id: "evt_01j9x7f3k9m2",
  type: "invoice.paid",
  created: "2026-05-02T12:40:18Z",
  data: {
    customer: {
      id: "cus_northwind",
      name: "Northwind Health",
      region: "eu-west-1",
    },
    amount_cents: 480000,
    currency: "USD",
    lines: ["Enterprise Annual (50 seats)", "Dedicated EU Residency"],
  },
};

const allPaths = ["root", "root.data", "root.data.customer", "root.data.lines"];

export default function Page() {
  const [openPaths, setOpenPaths] = useState<string[]>(["root", "root.data", "root.data.customer"]);
  const [copied, setCopied] = useState(false);

  const toggle = (path: string) =>
    setOpenPaths((prev) => (prev.includes(path) ? prev.filter((p) => p !== path) : [...prev, path]));

  const renderValue = (val: unknown, path: string, label?: string): React.ReactNode => {
    const isObj = typeof val === "object" && val !== null;
    if (!isObj) {
      return (
        <div key={path} className="py-1 font-monospace small">
          {label ? <span className="fg-3">&quot;{label}&quot;: </span> : null}
          <span className="fw-medium">{JSON.stringify(val)}</span>
        </div>
      );
    }

    const isArr = Array.isArray(val);
    const entries = isArr ? val.map((v, i) => [String(i), v] as const) : Object.entries(val);
    const isOpen = openPaths.includes(path);

    return (
      <div key={path} className="font-monospace small">
        <button
          type="button"
          onClick={() => toggle(path)}
          aria-expanded={isOpen}
          className="border-0 bg-transparent p-0 py-1 d-inline-flex align-items-center gap-1 fg-body"
          style={{ cursor: "pointer" }}
        >
          {isOpen ? <ChevronDown size={13} aria-hidden="true" /> : <ChevronRight size={13} aria-hidden="true" />}
          {label ? <span className="fg-3">&quot;{label}&quot;: </span> : null}
          <span>{isArr ? `[${entries.length}]` : `{${entries.length}}`}</span>
        </button>
        {isOpen ? (
          <div style={{ borderInlineStart: "1px solid var(--border)", paddingInlineStart: "1rem", marginInlineStart: "0.4rem" }}>
            {entries.map(([k, v]) => renderValue(v, `${path}.${k}`, isArr ? undefined : k))}
          </div>
        ) : null}
      </div>
    );
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "56rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-2">
        <div>
          <p className="fg-3 small mb-1">Webhook payload</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            JSON viewer
          </h1>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <Button type="button" size="sm" variant="outline" onClick={() => setOpenPaths(allPaths)}>
            Expand all
          </Button>
          <Button type="button" size="sm" variant="outline" onClick={() => setOpenPaths(["root"])}>
            Collapse
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => {
              navigator.clipboard?.writeText(JSON.stringify(payload, null, 2)).catch(() => {});
              setCopied(true);
            }}
          >
            {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
            {copied ? "Copied" : "Copy JSON"}
          </Button>
        </div>
      </header>

      <div className="border p-4 bg-1" style={{ borderRadius: "var(--radius)" }}>
        {renderValue(payload, "root")}
      </div>
    </main>
  );
}
