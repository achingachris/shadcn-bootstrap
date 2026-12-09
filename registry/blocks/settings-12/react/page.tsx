"use client";

import { useState } from "react";
import { Copy, KeyRound } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type ApiKey = { id: string; name: string; prefix: string; created: string; lastUsed: string };

const seed: ApiKey[] = [
  { id: "1", name: "Production", prefix: "sb_live_8f3a", created: "Jan 12, 2026", lastUsed: "2 hours ago" },
  { id: "2", name: "CI pipeline", prefix: "sb_live_2c91", created: "Feb 3, 2026", lastUsed: "Yesterday" },
];

export default function Page() {
  const [keys, setKeys] = useState(seed);
  const [name, setName] = useState("");
  const [revealed, setRevealed] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const createKey = () => {
    const label = name.trim() || "Untitled key";
    const secret = `sb_live_${Math.random().toString(36).slice(2, 10)}${Math.random().toString(36).slice(2, 18)}`;
    setKeys((prev) => [
      {
        id: String(Date.now()),
        name: label,
        prefix: secret.slice(0, 14),
        created: "Just now",
        lastUsed: "Never",
      },
      ...prev,
    ]);
    setRevealed(secret);
    setName("");
    setCopied(false);
  };

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "48rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3 border-bottom pb-4">
        <div>
          <p className="fg-3 small mb-1">Settings</p>
          <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
            API keys
          </h1>
          <p className="fg-3 mb-0">Create keys for integrations. Secrets are shown once.</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button type="button">
              <KeyRound size={14} aria-hidden="true" />
              Create key
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create API key</DialogTitle>
              <DialogDescription>Give the key a name so you can revoke it later.</DialogDescription>
            </DialogHeader>
            <Field>
              <FieldLabel htmlFor="key-name">Name</FieldLabel>
              <Input
                id="key-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Staging webhook"
              />
            </Field>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </DialogClose>
              <DialogClose asChild>
                <Button type="button" onClick={createKey}>
                  Generate
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </header>

      {revealed ? (
        <Alert>
          <AlertTitle>Copy this key now</AlertTitle>
          <AlertDescription>
            You will not be able to see it again. Store it in your secrets manager.
          </AlertDescription>
          <div className="d-flex flex-wrap align-items-center gap-2 mt-3">
            <code className="small border px-3 py-2 font-monospace" style={{ borderRadius: "var(--radius)" }}>
              {revealed}
            </code>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => {
                void navigator.clipboard?.writeText(revealed);
                setCopied(true);
              }}
            >
              <Copy size={14} aria-hidden="true" />
              {copied ? "Copied" : "Copy"}
            </Button>
            <Button type="button" size="sm" variant="ghost" onClick={() => setRevealed(null)}>
              Dismiss
            </Button>
          </div>
        </Alert>
      ) : null}

      <div className="border" style={{ borderRadius: "var(--radius)" }}>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Key</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>Last used</TableHead>
              <TableHead className="text-end"> </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {keys.map((key) => (
              <TableRow key={key.id}>
                <TableCell className="small fw-medium">{key.name}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="font-monospace">
                    {key.prefix}…
                  </Badge>
                </TableCell>
                <TableCell className="small fg-3">{key.created}</TableCell>
                <TableCell className="small fg-3">{key.lastUsed}</TableCell>
                <TableCell className="text-end">
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => setKeys((prev) => prev.filter((item) => item.id !== key.id))}
                  >
                    Revoke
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
