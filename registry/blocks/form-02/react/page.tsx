"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const saved = [
  {
    id: "home",
    label: "Home",
    line: "14 Moi Avenue, Mombasa 80100, Kenya",
  },
  {
    id: "office",
    label: "Office",
    line: "2nd Floor, Westlands Square, Nairobi 00100, Kenya",
  },
];

export default function Page() {
  const [mode, setMode] = useState<"saved" | "new">("saved");
  const [selected, setSelected] = useState("home");
  const [country, setCountry] = useState("KE");

  const showState = country === "US" || country === "CA";
  const postalLabel = country === "US" ? "ZIP code" : country === "GB" ? "Postcode" : "Postal code";

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "40rem" }}>
      <header>
        <h1 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
          Shipping address
        </h1>
        <p className="fg-3 mb-0">Use a saved address or enter a new one.</p>
      </header>

      <RadioGroup
        value={mode}
        onValueChange={(value) => setMode(value as "saved" | "new")}
        aria-label="Address mode"
        className="d-flex flex-column gap-2"
      >
        <label className="d-flex align-items-start gap-3 border p-3 mb-0" style={{ borderRadius: "var(--radius)", cursor: "pointer" }}>
          <RadioGroupItem value="saved" id="addr-saved" className="mt-1" />
          <span>
            <span className="d-block fw-medium">Saved addresses</span>
            <span className="small fg-3">Pick one you have used before.</span>
          </span>
        </label>
        <label className="d-flex align-items-start gap-3 border p-3 mb-0" style={{ borderRadius: "var(--radius)", cursor: "pointer" }}>
          <RadioGroupItem value="new" id="addr-new" className="mt-1" />
          <span>
            <span className="d-block fw-medium">New address</span>
            <span className="small fg-3">Fields adjust to the country you pick.</span>
          </span>
        </label>
      </RadioGroup>

      {mode === "saved" ? (
        <div className="d-flex flex-column gap-2">
          {saved.map((address) => (
            <button
              key={address.id}
              type="button"
              onClick={() => setSelected(address.id)}
              className={`text-start border p-3 bg-transparent ${selected === address.id ? "border-2" : ""}`}
              style={{ borderRadius: "var(--radius)", cursor: "pointer" }}
              aria-pressed={selected === address.id}
            >
              <span className="d-flex align-items-center gap-2 fw-medium mb-1">
                <MapPin size={14} aria-hidden="true" />
                {address.label}
              </span>
              <span className="small fg-3">{address.line}</span>
            </button>
          ))}
          <Button type="button" className="align-self-start">
            Deliver here
          </Button>
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>New address</CardTitle>
            <CardDescription>State, province, and postal labels follow the country.</CardDescription>
          </CardHeader>
          <CardContent>
            <form
              className="d-flex flex-column gap-4"
              onSubmit={(event) => event.preventDefault()}
            >
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="full-name">Full name</FieldLabel>
                  <Input id="full-name" autoComplete="name" required />
                </Field>
                <Field>
                  <FieldLabel>Country</FieldLabel>
                  <Select value={country} onValueChange={setCountry}>
                    <SelectTrigger aria-label="Country">
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="KE">Kenya</SelectItem>
                      <SelectItem value="US">United States</SelectItem>
                      <SelectItem value="GB">United Kingdom</SelectItem>
                      <SelectItem value="CA">Canada</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel htmlFor="line1">Address line 1</FieldLabel>
                  <Input id="line1" autoComplete="address-line1" required />
                </Field>
                <Field>
                  <FieldLabel htmlFor="line2">Address line 2</FieldLabel>
                  <Input id="line2" autoComplete="address-line2" placeholder="Apartment, suite, floor" />
                </Field>
                <Row gutter={3}>
                  <Col span={12} md={showState ? 4 : 6}>
                    <Field>
                      <FieldLabel htmlFor="city">City</FieldLabel>
                      <Input id="city" autoComplete="address-level2" required />
                    </Field>
                  </Col>
                  {showState ? (
                    <Col span={12} md={4}>
                      <Field>
                        <FieldLabel htmlFor="state">{country === "CA" ? "Province" : "State"}</FieldLabel>
                        <Input id="state" autoComplete="address-level1" required />
                      </Field>
                    </Col>
                  ) : null}
                  <Col span={12} md={showState ? 4 : 6}>
                    <Field>
                      <FieldLabel htmlFor="postal">{postalLabel}</FieldLabel>
                      <Input id="postal" autoComplete="postal-code" required />
                    </Field>
                  </Col>
                </Row>
              </FieldGroup>
              <Button type="submit" className="align-self-start">
                Save and continue
              </Button>
            </form>
          </CardContent>
        </Card>
      )}
    </main>
  );
}
