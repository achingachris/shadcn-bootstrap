"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const countries = [
  { id: "KE", dial: "+254", mask: "xxx xxx xxx", example: "712 345 678" },
  { id: "US", dial: "+1", mask: "(xxx) xxx-xxxx", example: "(415) 555-0132" },
  { id: "GB", dial: "+44", mask: "xxxx xxx xxx", example: "7911 123 456" },
  { id: "NG", dial: "+234", mask: "xxx xxx xxxx", example: "803 123 4567" },
];

function formatNational(digits: string, mask: string) {
  let index = 0;
  let out = "";
  for (const char of mask) {
    if (char === "x") {
      if (index >= digits.length) break;
      out += digits[index++];
    } else if (index < digits.length) {
      out += char;
    }
  }
  return out;
}

export default function Page() {
  const [countryId, setCountryId] = useState("KE");
  const [digits, setDigits] = useState("");
  const [saved, setSaved] = useState(false);

  const country = countries.find((item) => item.id === countryId) ?? countries[0];
  const display = useMemo(() => formatNational(digits, country.mask), [digits, country.mask]);
  const e164 = digits ? `${country.dial}${digits}` : "";

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "28rem" }}>
      <header>
        <h1 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
          Phone number
        </h1>
        <p className="fg-3 mb-0">Country code first, then a formatted national number.</p>
      </header>

      <form
        className="d-flex flex-column gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (digits.length >= 7) setSaved(true);
        }}
      >
        <Field>
          <FieldLabel htmlFor="phone">Mobile</FieldLabel>
          <InputGroup>
            <InputGroupAddon className="p-0 border-0">
              <Select
                value={countryId}
                onValueChange={(value) => {
                  setCountryId(value);
                  setDigits("");
                  setSaved(false);
                }}
              >
                <SelectTrigger aria-label="Country code" className="border-0 rounded-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((item) => (
                    <SelectItem key={item.id} value={item.id}>
                      {item.id} {item.dial}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </InputGroupAddon>
            <Input
              id="phone"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder={country.example}
              value={display}
              onChange={(event) => {
                const next = event.target.value.replace(/\D/g, "").slice(0, country.mask.split("x").length - 1);
                setDigits(next);
                setSaved(false);
              }}
              required
            />
          </InputGroup>
          <FieldDescription>
            Stored as E.164: {e164 || "not set yet"}
          </FieldDescription>
        </Field>

        <Button type="submit" className="align-self-start" disabled={digits.length < 7}>
          Save phone
        </Button>
      </form>

      {saved ? (
        <p className="small mb-0" role="status">
          Saved {e164}.
        </p>
      ) : null}
    </main>
  );
}
