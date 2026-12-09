"use client";

import { useState } from "react";
import { Copy } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const dnsRecords = [
  { type: "TXT", host: "_sb-verify", value: "sb-site-verify=9f2c1a88e0", purpose: "Domain verification" },
  { type: "CNAME", host: "app", value: "cname.northwind-edge.com", purpose: "Custom app hostname" },
  { type: "TXT", host: "@", value: "v=spf1 include:_spf.northwind.com ~all", purpose: "Email SPF" },
];

export default function Page() {
  const [domain, setDomain] = useState("northwind.com");
  const [status, setStatus] = useState<"pending" | "verified">("pending");
  const [copied, setCopied] = useState<string | null>(null);

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "52rem" }}>
      <header className="border-bottom pb-4">
        <p className="fg-3 small mb-1">Settings</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Domains
        </h1>
        <p className="fg-3 mb-0">Add a custom domain and prove ownership with DNS records.</p>
      </header>

      <form
        className="d-flex flex-wrap align-items-end gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          setStatus("pending");
        }}
      >
        <Field className="flex-grow-1" style={{ minWidth: "16rem" }}>
          <FieldLabel htmlFor="domain-name">Domain</FieldLabel>
          <Input
            id="domain-name"
            value={domain}
            onChange={(event) => setDomain(event.target.value)}
            className="font-monospace"
            required
          />
        </Field>
        <Button type="submit">Add domain</Button>
      </form>

      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div className="d-flex align-items-center gap-2">
          <span className="fw-medium font-monospace">{domain}</span>
          <Badge variant={status === "verified" ? "secondary" : "outline"}>
            {status === "verified" ? "Verified" : "Pending verification"}
          </Badge>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setStatus((prev) => (prev === "verified" ? "pending" : "verified"))}
        >
          {status === "verified" ? "Mark pending" : "Check DNS"}
        </Button>
      </div>

      {status === "pending" ? (
        <Alert>
          <AlertTitle>Add these DNS records</AlertTitle>
          <AlertDescription>
            Propagation can take up to 48 hours. Recheck once the TXT record is live.
          </AlertDescription>
        </Alert>
      ) : (
        <Alert>
          <AlertTitle>Domain verified</AlertTitle>
          <AlertDescription>Members with @{domain} emails can join without approval.</AlertDescription>
        </Alert>
      )}

      <div className="border" style={{ borderRadius: "var(--radius)" }}>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Type</TableHead>
              <TableHead>Host</TableHead>
              <TableHead>Value</TableHead>
              <TableHead>Purpose</TableHead>
              <TableHead className="text-end"> </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {dnsRecords.map((record) => (
              <TableRow key={`${record.type}-${record.host}`}>
                <TableCell>
                  <Badge variant="outline">{record.type}</Badge>
                </TableCell>
                <TableCell className="font-monospace small">{record.host}</TableCell>
                <TableCell className="font-monospace small" style={{ maxWidth: "14rem" }}>
                  <span className="text-truncate d-inline-block w-100" title={record.value}>
                    {record.value}
                  </span>
                </TableCell>
                <TableCell className="small fg-3">{record.purpose}</TableCell>
                <TableCell className="text-end">
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    aria-label={`Copy ${record.type} value`}
                    onClick={() => {
                      void navigator.clipboard?.writeText(record.value);
                      setCopied(record.value);
                    }}
                  >
                    <Copy size={14} aria-hidden="true" />
                    {copied === record.value ? "Copied" : "Copy"}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </main>
  );
}
