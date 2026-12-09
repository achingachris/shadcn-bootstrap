"use client";

import { useState } from "react";
import { Globe2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

export default function Page() {
  const [region, setRegion] = useState("ke");
  const [language, setLanguage] = useState("en");
  const [currency, setCurrency] = useState("kes");
  const [saved, setSaved] = useState(false);

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto" style={{ maxWidth: "36rem" }}>
      <header className="mb-5 border-bottom pb-4">
        <p className="fg-3 small mb-1 d-inline-flex align-items-center gap-2">
          <Globe2 size={14} aria-hidden="true" />
          Locale
        </p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Region, language, currency
        </h1>
        <p className="fg-3 mb-0">Prices, formats, and copy follow these three choices.</p>
      </header>

      <form
        className="d-flex flex-column gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          setSaved(true);
        }}
      >
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="locale-region">Region</FieldLabel>
            <NativeSelect
              id="locale-region"
              value={region}
              onChange={(event) => {
                setRegion(event.target.value);
                setSaved(false);
              }}
            >
              <NativeSelectOption value="ke">Kenya</NativeSelectOption>
              <NativeSelectOption value="ng">Nigeria</NativeSelectOption>
              <NativeSelectOption value="za">South Africa</NativeSelectOption>
              <NativeSelectOption value="gb">United Kingdom</NativeSelectOption>
              <NativeSelectOption value="us">United States</NativeSelectOption>
            </NativeSelect>
            <FieldDescription>Controls tax rules and shipping defaults.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor="locale-language">Language</FieldLabel>
            <NativeSelect
              id="locale-language"
              value={language}
              onChange={(event) => {
                setLanguage(event.target.value);
                setSaved(false);
              }}
            >
              <NativeSelectOption value="en">English</NativeSelectOption>
              <NativeSelectOption value="sw">Swahili</NativeSelectOption>
              <NativeSelectOption value="fr">French</NativeSelectOption>
              <NativeSelectOption value="pt">Portuguese</NativeSelectOption>
            </NativeSelect>
          </Field>
          <Field>
            <FieldLabel htmlFor="locale-currency">Currency</FieldLabel>
            <NativeSelect
              id="locale-currency"
              value={currency}
              onChange={(event) => {
                setCurrency(event.target.value);
                setSaved(false);
              }}
            >
              <NativeSelectOption value="kes">KES · Kenyan shilling</NativeSelectOption>
              <NativeSelectOption value="ngn">NGN · Nigerian naira</NativeSelectOption>
              <NativeSelectOption value="zar">ZAR · South African rand</NativeSelectOption>
              <NativeSelectOption value="gbp">GBP · Pound sterling</NativeSelectOption>
              <NativeSelectOption value="usd">USD · US dollar</NativeSelectOption>
            </NativeSelect>
          </Field>
        </FieldGroup>

        <div className="d-flex align-items-center gap-3">
          <Button type="submit">Save preferences</Button>
          {saved ? (
            <span className="fg-3 small" role="status">
              Saved · {region.toUpperCase()} / {language} / {currency.toUpperCase()}
            </span>
          ) : null}
        </div>
      </form>
    </main>
  );
}
