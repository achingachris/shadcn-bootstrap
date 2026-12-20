"use client";

import { useState } from "react";
import { Check, Copy, Link2, QrCode } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";

const link = "https://pay.acme.test/r/k7m2pq";

export default function Page() {
  const [amount, setAmount] = useState("120.00");
  const [memo, setMemo] = useState("Invoice March workshop");
  const [status, setStatus] = useState<"open" | "viewed" | "paid">("open");
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      // Demo only: clipboard may be blocked in the iframe.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "28rem" }}>
      <header>
        <p className="fg-3 small mb-1">Requests</p>
        <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
          Ask for payment
        </h1>
      </header>

      <Card>
        <CardHeader>
          <div className="d-flex align-items-start justify-content-between gap-3">
            <div>
              <CardTitle>Shareable link</CardTitle>
              <CardDescription>Anyone with the link can pay this amount.</CardDescription>
            </div>
            <Badge
              variant="outline"
              className={status === "paid" ? "theme-success" : status === "viewed" ? "theme-warning" : ""}
            >
              {status === "open" ? "Open" : status === "viewed" ? "Viewed" : "Paid"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="d-flex flex-column gap-4">
          <Field>
            <FieldLabel htmlFor="request-amount">Amount (USD)</FieldLabel>
            <Input
              id="request-amount"
              inputMode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="request-memo">Memo</FieldLabel>
            <Input id="request-memo" value={memo} onChange={(e) => setMemo(e.target.value)} />
          </Field>
          <Field>
            <FieldLabel htmlFor="request-link">Link</FieldLabel>
            <InputGroup>
              <InputGroupAddon>
                <Link2 size={15} aria-hidden="true" />
              </InputGroupAddon>
              <Input id="request-link" readOnly value={link} className="font-monospace small" />
              <InputGroupAddon align="inline-end">
                <Button type="button" variant="ghost" size="sm" onClick={copy} aria-label="Copy link">
                  {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  {copied ? "Copied" : "Copy"}
                </Button>
              </InputGroupAddon>
            </InputGroup>
          </Field>
        </CardContent>
        <CardFooter className="d-flex flex-wrap gap-2">
          <Button type="button" className="flex-grow-1">
            <QrCode size={15} aria-hidden="true" />
            Show QR
          </Button>
          <Button
            type="button"
            variant="outline"
            className="flex-grow-1"
            onClick={() => setStatus((s) => (s === "open" ? "viewed" : s === "viewed" ? "paid" : "open"))}
          >
            Advance status
          </Button>
        </CardFooter>
      </Card>

      <p className="fg-3 small mb-0">
        Demo control: Advance status cycles Open, Viewed, and Paid so you can preview each state.
      </p>
    </main>
  );
}
