"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const entries = [
  { id: "1", actor: "Amara Osei", action: "member.role_changed", target: "Priya Nair → Editor", time: "Mar 18, 15:12", severity: "info" },
  { id: "2", actor: "Noah Kim", action: "api_key.created", target: "CI pipeline", time: "Mar 18, 11:04", severity: "info" },
  { id: "3", actor: "System", action: "billing.payment_failed", target: "INV-2008", time: "Mar 17, 09:01", severity: "warning" },
  { id: "4", actor: "Amara Osei", action: "sso.updated", target: "Okta SAML", time: "Mar 16, 18:44", severity: "info" },
  { id: "5", actor: "Claire Dubois", action: "export.started", target: "Members CSV", time: "Mar 16, 10:22", severity: "info" },
  { id: "6", actor: "Noah Kim", action: "webhook.delivery_failed", target: "flag.updated", time: "Mar 15, 22:11", severity: "warning" },
  { id: "7", actor: "Amara Osei", action: "member.removed", target: "guest@agency.co", time: "Mar 14, 16:05", severity: "critical" },
];

export default function Page() {
  const [query, setQuery] = useState("");
  const [action, setAction] = useState("all");
  const [severity, setSeverity] = useState("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((entry) => {
      const matchesQuery =
        !q ||
        entry.actor.toLowerCase().includes(q) ||
        entry.action.toLowerCase().includes(q) ||
        entry.target.toLowerCase().includes(q);
      const matchesAction = action === "all" || entry.action.startsWith(action);
      const matchesSeverity = severity === "all" || entry.severity === severity;
      return matchesQuery && matchesAction && matchesSeverity;
    });
  }, [query, action, severity]);

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "58rem" }}>
      <header className="border-bottom pb-4">
        <p className="fg-3 small mb-1">Settings</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Audit log
        </h1>
        <p className="fg-3 mb-0">Actors, actions, and targets across the workspace.</p>
      </header>

      <div className="d-flex flex-wrap align-items-end gap-3">
        <div className="position-relative flex-grow-1" style={{ minWidth: "14rem" }}>
          <Search
            size={14}
            className="position-absolute top-50 translate-middle-y fg-3"
            style={{ insetInlineStart: "0.75rem" }}
            aria-hidden="true"
          />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search actor, action, or target"
            aria-label="Search audit log"
            style={{ paddingInlineStart: "2.25rem" }}
          />
        </div>
        <Select value={action} onValueChange={setAction}>
          <SelectTrigger aria-label="Filter by action" style={{ width: "11rem" }}>
            <SelectValue placeholder="Action" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All actions</SelectItem>
            <SelectItem value="member">Members</SelectItem>
            <SelectItem value="api_key">API keys</SelectItem>
            <SelectItem value="billing">Billing</SelectItem>
            <SelectItem value="sso">SSO</SelectItem>
            <SelectItem value="export">Exports</SelectItem>
            <SelectItem value="webhook">Webhooks</SelectItem>
          </SelectContent>
        </Select>
        <Select value={severity} onValueChange={setSeverity}>
          <SelectTrigger aria-label="Filter by severity" style={{ width: "10rem" }}>
            <SelectValue placeholder="Severity" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All severities</SelectItem>
            <SelectItem value="info">Info</SelectItem>
            <SelectItem value="warning">Warning</SelectItem>
            <SelectItem value="critical">Critical</SelectItem>
          </SelectContent>
        </Select>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setQuery("");
            setAction("all");
            setSeverity("all");
          }}
        >
          Reset
        </Button>
      </div>

      <div className="border" style={{ borderRadius: "var(--radius)" }}>
        <Table aria-label="Audit log">
          <TableHeader>
            <TableRow>
              <TableHead>Actor</TableHead>
              <TableHead>Action</TableHead>
              <TableHead>Target</TableHead>
              <TableHead>Severity</TableHead>
              <TableHead className="text-end">Time</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center fg-3 small py-5">
                  No events match these filters.
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell className="small fw-medium">{entry.actor}</TableCell>
                  <TableCell className="font-monospace small">{entry.action}</TableCell>
                  <TableCell className="small">{entry.target}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        entry.severity === "critical"
                          ? "destructive"
                          : entry.severity === "warning"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {entry.severity}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-end small fg-3">{entry.time}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </main>
  );
}
