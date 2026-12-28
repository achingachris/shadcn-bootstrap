"use client";

import { useState } from "react";
import { Tag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";

export default function Page() {
  const [labels, setLabels] = useState(["Billing", "Q1"]);
  const [value, setValue] = useState("");

  return (
    <main className="min-vh-100 px-7 py-9">
      <div className="mx-auto" style={{ maxWidth: "28rem" }}>
        <p className="fg-3 small mb-2">Board · Card</p>
        <article className="border rounded-3 p-5">
          <h1 className="h5 mb-2" style={{ letterSpacing: "-0.02em" }}>
            Export invoices as CSV
          </h1>
          <p className="fg-3 small mb-4">Assigned to Amina · Due Friday</p>

          <div className="d-flex flex-wrap align-items-center gap-2 mb-4">
            {labels.map((label) => (
              <span key={label} className="border rounded-pill px-3 py-1 small">
                {label}
              </span>
            ))}
            <Popover id="overlay-07-label">
              <PopoverTrigger asChild>
                <Button size="sm" variant="outline">
                  <Tag size={14} aria-hidden="true" />
                  Add label
                </Button>
              </PopoverTrigger>
              <PopoverContent side="bottom" align="start" style={{ width: "16rem" }}>
                <PopoverHeader>
                  <PopoverTitle>New label</PopoverTitle>
                  <PopoverDescription>Shown on the card and in filters.</PopoverDescription>
                </PopoverHeader>
                <form
                  className="d-flex flex-column gap-3 mt-3"
                  onSubmit={(event) => {
                    event.preventDefault();
                    const next = value.trim();
                    if (!next || labels.includes(next)) return;
                    setLabels((current) => [...current, next]);
                    setValue("");
                    const popover = document.getElementById("overlay-07-label");
                    if (popover && "hidePopover" in popover) {
                      (popover as HTMLElement & { hidePopover: () => void }).hidePopover();
                    }
                  }}
                >
                  <Field>
                    <FieldLabel htmlFor="label-name">Label name</FieldLabel>
                    <Input
                      id="label-name"
                      value={value}
                      onChange={(event) => setValue(event.target.value)}
                      placeholder="Priority"
                      autoComplete="off"
                    />
                  </Field>
                  <Button type="submit" size="sm" className="align-self-start">
                    Add label
                  </Button>
                </form>
              </PopoverContent>
            </Popover>
          </div>

          <p className="small mb-0 border-top pt-4">
            Description stays on the card. Use the popover when you only need a quick field.
          </p>
        </article>
      </div>
    </main>
  );
}
