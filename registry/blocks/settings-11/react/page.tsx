"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const roles = ["Admin", "Editor", "Viewer"] as const;
const capabilities = [
  { id: "billing", label: "Manage billing" },
  { id: "members", label: "Invite and remove members" },
  { id: "publish", label: "Publish content" },
  { id: "edit", label: "Edit drafts" },
  { id: "comment", label: "Comment" },
  { id: "export", label: "Export data" },
  { id: "api", label: "Manage API keys" },
] as const;

type Role = (typeof roles)[number];

const initial: Record<string, Record<Role, boolean>> = {
  billing: { Admin: true, Editor: false, Viewer: false },
  members: { Admin: true, Editor: false, Viewer: false },
  publish: { Admin: true, Editor: true, Viewer: false },
  edit: { Admin: true, Editor: true, Viewer: false },
  comment: { Admin: true, Editor: true, Viewer: true },
  export: { Admin: true, Editor: true, Viewer: false },
  api: { Admin: true, Editor: false, Viewer: false },
};

export default function Page() {
  const [matrix, setMatrix] = useState(initial);
  const [saved, setSaved] = useState(false);

  const toggle = (capId: string, role: Role, next: boolean) => {
    setMatrix((prev) => ({
      ...prev,
      [capId]: { ...prev[capId], [role]: next },
    }));
    setSaved(false);
  };

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "48rem" }}>
      <header className="border-bottom pb-4">
        <p className="fg-3 small mb-1">Settings</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Permissions
        </h1>
        <p className="fg-3 mb-0">Capabilities granted to each role. Owner always has full access.</p>
      </header>

      <div className="border overflow-auto" style={{ borderRadius: "var(--radius)" }}>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead style={{ minWidth: "14rem" }}>Capability</TableHead>
              {roles.map((role) => (
                <TableHead key={role} className="text-center" style={{ width: "6rem" }}>
                  {role}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {capabilities.map((cap) => (
              <TableRow key={cap.id}>
                <TableCell className="small fw-medium">{cap.label}</TableCell>
                {roles.map((role) => (
                  <TableCell key={role} className="text-center">
                    <Checkbox
                      checked={matrix[cap.id][role]}
                      onCheckedChange={(checked) => toggle(cap.id, role, checked)}
                      aria-label={`${cap.label} for ${role}`}
                    />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="d-flex align-items-center gap-3">
        <Button type="button" onClick={() => setSaved(true)}>
          Save permissions
        </Button>
        {saved ? (
          <span role="status" className="fg-3 small">
            Permissions saved.
          </span>
        ) : null}
      </div>
    </main>
  );
}
