"use client";

import { useState } from "react";
import { Check, Minus } from "lucide-react";

import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const specs = [
  { feature: "Unlimited projects", starter: true, team: true, enterprise: true },
  { feature: "Custom domains", starter: "3", team: "25", enterprise: "Unlimited" },
  { feature: "SAML SSO & SCIM", starter: false, team: false, enterprise: true },
  { feature: "Audit log retention", starter: "7 days", team: "90 days", enterprise: "7 years" },
  { feature: "Data residency (EU / US)", starter: false, team: true, enterprise: true },
  { feature: "99.99% uptime SLA", starter: false, team: false, enterprise: true },
];

function CellValue({ value }: { value: boolean | string }) {
  if (value === true) return <Check size={15} aria-label="Included" />;
  if (value === false) return <Minus size={15} className="fg-3" aria-label="Not included" />;
  return <span className="font-monospace small">{value}</span>;
}

export default function Page() {
  const [diffOnly, setDiffOnly] = useState(false);

  const visible = diffOnly
    ? specs.filter((row) => !(row.starter === row.team && row.team === row.enterprise))
    : specs;

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "66rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Plan capabilities</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Comparison table
          </h1>
        </div>
        <label className="d-inline-flex align-items-center gap-2 small" style={{ cursor: "pointer" }}>
          <Switch checked={diffOnly} onCheckedChange={setDiffOnly} />
          Show differences only
        </label>
      </header>

      <div className="border" style={{ borderRadius: "var(--radius)" }}>
        <Table aria-label="Comparison table">
          <TableHeader>
            <TableRow>
              <TableHead style={{ minWidth: "14rem" }}>Specification</TableHead>
              <TableHead>Starter</TableHead>
              <TableHead>Team</TableHead>
              <TableHead>Enterprise</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.map((row) => (
              <TableRow key={row.feature}>
                <TableCell className="fw-medium">{row.feature}</TableCell>
                <TableCell>
                  <CellValue value={row.starter} />
                </TableCell>
                <TableCell>
                  <CellValue value={row.team} />
                </TableCell>
                <TableCell>
                  <CellValue value={row.enterprise} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </main>
  );
}
