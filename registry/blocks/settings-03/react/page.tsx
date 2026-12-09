"use client";

import { useState } from "react";
import { ShieldCheck, Smartphone } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const sessions = [
  { id: "1", device: "MacBook Pro · Chrome", location: "Mombasa, KE", lastActive: "Now", current: true },
  { id: "2", device: "iPhone 16 · Safari", location: "Nairobi, KE", lastActive: "2 hours ago", current: false },
  { id: "3", device: "Windows · Edge", location: "London, GB", lastActive: "Mar 12, 2026", current: false },
];

export default function Page() {
  const [twoFactor, setTwoFactor] = useState(true);
  const [rows, setRows] = useState(sessions);

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "48rem" }}>
      <header className="border-bottom pb-4">
        <p className="fg-3 small mb-1">Settings</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Security
        </h1>
        <p className="fg-3 mb-0">Two-factor authentication, active sessions, and trusted devices.</p>
      </header>

      <section className="d-flex flex-column gap-3">
        <div className="d-flex align-items-start justify-content-between gap-3">
          <div className="d-flex gap-3">
            <ShieldCheck size={20} className="fg-3 mt-1 flex-shrink-0" aria-hidden="true" />
            <div>
              <p id="twofa-label" className="fw-medium mb-1">
                Two-factor authentication
              </p>
              <p className="fg-3 small mb-0">Require an authenticator code when signing in from a new device.</p>
            </div>
          </div>
          <Switch checked={twoFactor} onCheckedChange={setTwoFactor} aria-labelledby="twofa-label" />
        </div>
        {twoFactor ? (
          <Alert>
            <AlertTitle>Authenticator app connected</AlertTitle>
            <AlertDescription>Last verified on Mar 2, 2026. Recovery codes: 6 remaining.</AlertDescription>
          </Alert>
        ) : (
          <div className="d-flex flex-wrap gap-2">
            <Button type="button" size="sm">
              Set up authenticator
            </Button>
            <Button type="button" size="sm" variant="outline">
              Use SMS instead
            </Button>
          </div>
        )}
      </section>

      <section className="d-flex flex-column gap-3">
        <div className="d-flex flex-wrap align-items-end justify-content-between gap-2">
          <div>
            <h2 className="h4 mb-1">Sessions and devices</h2>
            <p className="fg-3 small mb-0">Sign out of anything you do not recognize.</p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setRows((prev) => prev.filter((s) => s.current))}
          >
            Sign out other sessions
          </Button>
        </div>
        <div className="border" style={{ borderRadius: "var(--radius)" }}>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Device</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Last active</TableHead>
                <TableHead className="text-end"> </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((session) => (
                <TableRow key={session.id}>
                  <TableCell>
                    <div className="d-flex align-items-center gap-2">
                      <Smartphone size={14} className="fg-3 flex-shrink-0" aria-hidden="true" />
                      <span className="small fw-medium">{session.device}</span>
                      {session.current ? <Badge variant="secondary">This device</Badge> : null}
                    </div>
                  </TableCell>
                  <TableCell className="small fg-3">{session.location}</TableCell>
                  <TableCell className="small">{session.lastActive}</TableCell>
                  <TableCell className="text-end">
                    {session.current ? null : (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setRows((prev) => prev.filter((s) => s.id !== session.id))}
                      >
                        Sign out
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>
    </main>
  );
}
