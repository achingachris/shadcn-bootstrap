"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";

const items = [
  { id: "1", name: "Linen overshirt", meta: "Sand · M" },
  { id: "2", name: "Canvas tote", meta: "Natural" },
];

export default function Page() {
  const [selected, setSelected] = useState<string[]>(["1"]);
  const [method, setMethod] = useState("refund");
  const [submitted, setSubmitted] = useState(false);

  const toggle = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  if (submitted) {
    return (
      <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "32rem" }}>
        <div className="border-top pt-4 d-flex flex-column gap-3">
          <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>
            Return requested
          </h1>
          <p className="fg-3 mb-0">Print the label in your email and drop the parcel at any DHL point.</p>
          <Button type="button" variant="outline" className="align-self-start" onClick={() => setSubmitted(false)}>
            Edit request
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "32rem" }}>
      <header className="border-bottom pb-4">
        <p className="fg-3 small mb-1">Order ACM-48291</p>
        <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>
          Return or refund
        </h1>
      </header>

      <form
        className="d-flex flex-column gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (selected.length === 0) return;
          setSubmitted(true);
        }}
      >
        <fieldset className="border-0 p-0 m-0 d-flex flex-column gap-2">
          <legend className="h6 mb-2">Items to return</legend>
          {items.map((item) => (
            <div key={item.id} className="d-flex align-items-center gap-2 border p-3">
              <Checkbox
                id={`return-${item.id}`}
                checked={selected.includes(item.id)}
                onCheckedChange={() => toggle(item.id)}
              />
              <Label htmlFor={`return-${item.id}`} className="flex-grow-1">
                <span className="d-block fw-medium">{item.name}</span>
                <span className="fg-3 small">{item.meta}</span>
              </Label>
            </div>
          ))}
          {selected.length === 0 ? (
            <FieldDescription className="fg-danger">Select at least one item.</FieldDescription>
          ) : null}
        </fieldset>

        <Field>
          <FieldLabel htmlFor="return-reason">Reason</FieldLabel>
          <NativeSelect id="return-reason" required defaultValue="fit">
            <NativeSelectOption value="fit">Does not fit</NativeSelectOption>
            <NativeSelectOption value="quality">Quality issue</NativeSelectOption>
            <NativeSelectOption value="wrong">Wrong item sent</NativeSelectOption>
            <NativeSelectOption value="other">Other</NativeSelectOption>
          </NativeSelect>
        </Field>

        <Field>
          <FieldLabel htmlFor="return-notes">Notes</FieldLabel>
          <Textarea id="return-notes" rows={3} placeholder="Optional details for the warehouse team" />
        </Field>

        <div>
          <p className="h6 mb-2">Resolution</p>
          <RadioGroup value={method} onValueChange={setMethod} aria-label="Resolution" className="d-flex flex-column gap-2">
            <div className="radio-group-item">
              <RadioGroupItem value="refund" id="method-refund" />
              <Label htmlFor="method-refund">Refund to original payment</Label>
            </div>
            <div className="radio-group-item">
              <RadioGroupItem value="exchange" id="method-exchange" />
              <Label htmlFor="method-exchange">Exchange for another size</Label>
            </div>
            <div className="radio-group-item">
              <RadioGroupItem value="store" id="method-store" />
              <Label htmlFor="method-store">Store credit</Label>
            </div>
          </RadioGroup>
        </div>

        <Button type="submit" disabled={selected.length === 0} className="align-self-start">
          Submit return
        </Button>
      </form>
    </main>
  );
}
