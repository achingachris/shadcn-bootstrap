"use client";

import { useState } from "react";
import { Delete, UserRound } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "back"] as const;

const recipients = [
  { id: "ada", name: "Ada Okonkwo", handle: "@ada" },
  { id: "noah", name: "Noah Kim", handle: "@noah" },
  { id: "priya", name: "Priya Nair", handle: "@priya" },
];

function formatAmount(raw: string) {
  if (!raw || raw === ".") return "0.00";
  const num = Number(raw);
  if (Number.isNaN(num)) return "0.00";
  return num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function Page() {
  const [mode, setMode] = useState("send");
  const [amount, setAmount] = useState("0");
  const [recipient, setRecipient] = useState(recipients[0].id);
  const [note, setNote] = useState("");

  const press = (key: (typeof keys)[number]) => {
    setAmount((prev) => {
      if (key === "back") {
        if (prev.length <= 1) return "0";
        return prev.slice(0, -1);
      }
      if (key === ".") {
        if (prev.includes(".")) return prev;
        return `${prev}.`;
      }
      // Digits only past this point ("." and "back" already returned).
      if (prev === "0") return key;
      const [whole, frac] = prev.split(".");
      if (frac !== undefined && frac.length >= 2) return prev;
      if (whole.length >= 6 && frac === undefined) return prev;
      return `${prev}${key}`;
    });
  };

  const selected = recipients.find((r) => r.id === recipient) ?? recipients[0];
  const canSubmit = Number(amount) > 0;

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "24rem" }}>
      <header className="text-center">
        <p className="fg-3 small mb-1">Transfer</p>
        <h1 className="h3 mb-0" style={{ letterSpacing: "-0.04em" }}>
          Move money
        </h1>
      </header>

      <Tabs defaultValue="send" onValueChange={setMode}>
        <TabsList className="w-100" variant="line">
          <TabsTrigger value="send" className="flex-grow-1">
            Send
          </TabsTrigger>
          <TabsTrigger value="receive" className="flex-grow-1">
            Receive
          </TabsTrigger>
        </TabsList>

        <TabsContent value="send" className="pt-4">
          <p className="visually-hidden">Send money to a contact</p>
        </TabsContent>
        <TabsContent value="receive" className="pt-4">
          <p className="visually-hidden">Request money from a contact</p>
        </TabsContent>
      </Tabs>

      <div className="text-center py-2">
        <p className="fg-3 small mb-1" id="amount-label">
          Amount (USD)
        </p>
        <p
          className="mb-0 fw-semibold"
          aria-labelledby="amount-label"
          style={{
            fontSize: "clamp(2.5rem, 8vw, 3.25rem)",
            letterSpacing: "-0.05em",
            fontVariantNumeric: "tabular-nums",
            lineHeight: 1,
          }}
        >
          ${formatAmount(amount)}
        </p>
      </div>

      <div className="d-flex flex-column gap-2" role="listbox" aria-label="Recipient">
        {recipients.map((person) => {
          const active = person.id === recipient;
          return (
            <button
              key={person.id}
              type="button"
              role="option"
              aria-selected={active}
              onClick={() => setRecipient(person.id)}
              className="btn btn-outline d-flex align-items-center gap-3 text-start w-100"
              style={{
                borderColor: active ? "var(--foreground)" : undefined,
                background: active ? "color-mix(in oklch, var(--foreground) 4%, transparent)" : undefined,
              }}
            >
              <Avatar size="sm">
                <AvatarFallback>{person.name.slice(0, 1)}</AvatarFallback>
              </Avatar>
              <span className="flex-grow-1 min-w-0">
                <span className="fw-medium d-block text-truncate">{person.name}</span>
                <span className="fg-3 small">{person.handle}</span>
              </span>
              {active ? <UserRound size={14} aria-hidden="true" /> : null}
            </button>
          );
        })}
      </div>

      <Field>
        <FieldLabel htmlFor="transfer-note">Note</FieldLabel>
        <Input
          id="transfer-note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Optional message"
        />
      </Field>

      <div className="d-grid grid-cols-3 gap-2" role="group" aria-label="Amount keypad">
        {keys.map((key) => (
          <Button
            key={key}
            type="button"
            variant="outline"
            className="justify-content-center"
            style={{ minHeight: "3rem" }}
            onClick={() => press(key)}
            aria-label={key === "back" ? "Delete" : key === "." ? "Decimal" : key}
          >
            {key === "back" ? <Delete size={16} aria-hidden="true" /> : key}
          </Button>
        ))}
      </div>

      <Button type="button" size="lg" className="w-100" disabled={!canSubmit}>
        {mode === "receive" ? `Request $${formatAmount(amount)} from ${selected.name}` : `Send $${formatAmount(amount)} to ${selected.name}`}
      </Button>
    </main>
  );
}
