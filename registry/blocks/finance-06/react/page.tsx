"use client";

import { useState } from "react";
import { Building2, CreditCard, Plus, Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";

const methods = [
  {
    id: "bank",
    kind: "bank" as const,
    title: "Harbor Bank checking",
    detail: "ACH ···4412",
  },
  {
    id: "visa",
    kind: "card" as const,
    title: "Visa Business",
    detail: "Expires 08/28 ···9021",
  },
  {
    id: "amex",
    kind: "card" as const,
    title: "Amex Corporate",
    detail: "Expires 01/27 ···1005",
  },
];

export default function Page() {
  const [defaultId, setDefaultId] = useState("bank");
  const [removed, setRemoved] = useState<string[]>([]);

  const visible = methods.filter((m) => !removed.includes(m.id));

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "36rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Billing</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Payment methods
          </h1>
        </div>
        <Button type="button" size="sm">
          <Plus size={14} aria-hidden="true" />
          Add method
        </Button>
      </header>

      <p className="fg-3 mb-0">Choose a default for payouts and subscription renewals.</p>

      {visible.length === 0 ? (
        <div className="border-top pt-5">
          <h2 className="h5 mb-2">No methods on file</h2>
          <p className="fg-3 mb-3">Add a bank account or card to continue.</p>
          <Button type="button" onClick={() => setRemoved([])}>
            Restore demo methods
          </Button>
        </div>
      ) : (
        <RadioGroup value={defaultId} onValueChange={setDefaultId} aria-label="Default payment method">
          <ul className="list-unstyled mb-0 d-flex flex-column gap-3">
            {visible.map((method) => {
              const Icon = method.kind === "bank" ? Building2 : CreditCard;
              const isDefault = defaultId === method.id;
              return (
                <li key={method.id} className="border rounded-3 p-3">
                  <div className="d-flex align-items-start gap-3">
                    <div className="radio-group-item pt-1">
                      <RadioGroupItem value={method.id} id={`method-${method.id}`} />
                    </div>
                    <Label htmlFor={`method-${method.id}`} className="flex-column align-items-start gap-0 flex-grow-1 mb-0" style={{ cursor: "pointer" }}>
                      <span className="d-flex align-items-center gap-2 mb-1">
                        <Icon size={15} aria-hidden="true" />
                        <span className="fw-medium">{method.title}</span>
                        {isDefault ? <Badge variant="secondary">Default</Badge> : null}
                      </span>
                      <span className="fg-3 small d-block">{method.detail}</span>
                    </Label>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Remove ${method.title}`}
                      disabled={isDefault}
                      onClick={() => setRemoved((prev) => [...prev, method.id])}
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </Button>
                  </div>
                </li>
              );
            })}
          </ul>
        </RadioGroup>
      )}

      <Separator />
      <p className="fg-3 small mb-0">The default method cannot be removed until another one is selected.</p>
    </main>
  );
}
