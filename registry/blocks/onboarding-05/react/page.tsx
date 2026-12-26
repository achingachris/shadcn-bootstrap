"use client";

import { useState } from "react";
import { ArrowRight, Check, Globe } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon } from "@/components/ui/input-group";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const teamSizes = [
  { value: "1-5", label: "Just a few (1 to 5)" },
  { value: "6-25", label: "Growing team (6 to 25)" },
  { value: "26-100", label: "Multiple squads (26 to 100)" },
  { value: "100+", label: "Organization (100+)" },
];

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** The same while typing: a hyphen at the end stays, or none could be typed. */
function typingSlug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+/, "");
}

export default function Page() {
  const [name, setName] = useState("Northwind");
  const [slug, setSlug] = useState("northwind");
  const [slugEdited, setSlugEdited] = useState(false);
  const [size, setSize] = useState("6-25");
  const [region, setRegion] = useState("eu-west");
  const [created, setCreated] = useState(false);

  const monogram = (name.trim()[0] ?? "N").toUpperCase();
  const activeSlug = slug || "workspace";

  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
      <div className="w-100" style={{ maxWidth: "60rem" }}>
        <header className="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3 mb-5">
          <span className="fw-semibold">Acme</span>
          <span className="fg-3 small">Create workspace</span>
        </header>

        <Row gutter={6} className="align-items-start">
          <Col span={12} lg={6}>
            {created ? (
              <section role="status" className="d-flex flex-column gap-4">
                <Check size={24} aria-hidden="true" />
                <div>
                  <h1 className="h2 mb-2" style={{ letterSpacing: "-0.04em" }}>
                    {name || "Workspace"} is ready
                  </h1>
                  <p className="fg-3 mb-0">
                    Your workspace is provisioned at{" "}
                    <span className="font-monospace">acme.app/{activeSlug}</span>.
                  </p>
                </div>
                <div className="d-flex flex-wrap gap-2">
                  <Button asChild>
                    <a href="#">Open workspace</a>
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setCreated(false)}>
                    Edit details
                  </Button>
                </div>
              </section>
            ) : (
              <form
                className="d-flex flex-column gap-4"
                onSubmit={(event) => {
                  event.preventDefault();
                  setCreated(true);
                }}
              >
                <div>
                  <h1 className="h2 mb-2" style={{ letterSpacing: "-0.04em" }}>
                    Create your workspace
                  </h1>
                  <p className="fg-3 mb-0">
                    Workspaces hold projects, members, and billing. You can add more later.
                  </p>
                </div>

                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="ws-name">Workspace name</FieldLabel>
                    <Input
                      id="ws-name"
                      required
                      value={name}
                      onChange={(event) => {
                        const next = event.target.value;
                        setName(next);
                        if (!slugEdited) setSlug(slugify(next));
                      }}
                    />
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="ws-slug">Workspace URL</FieldLabel>
                    <InputGroup>
                      <InputGroupAddon>acme.app/</InputGroupAddon>
                      <Input
                        id="ws-slug"
                        required
                        value={slug}
                        onChange={(event) => {
                          setSlugEdited(true);
                          setSlug(typingSlug(event.target.value));
                        }}
                        onBlur={() => setSlug(slugify(slug))}
                      />
                    </InputGroup>
                    <FieldDescription>Lowercase letters, numbers, and hyphens only.</FieldDescription>
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="ws-region">Data residency region</FieldLabel>
                    <NativeSelect
                      id="ws-region"
                      value={region}
                      onChange={(event) => setRegion(event.target.value)}
                    >
                      <NativeSelectOption value="eu-west">Europe (Frankfurt)</NativeSelectOption>
                      <NativeSelectOption value="af-east">Africa (Nairobi)</NativeSelectOption>
                      <NativeSelectOption value="us-east">United States (Virginia)</NativeSelectOption>
                    </NativeSelect>
                  </Field>

                  <FieldSet>
                    <FieldLegend variant="label" id="ws-size-label">
                      Team size
                    </FieldLegend>
                    <RadioGroup
                      value={size}
                      onValueChange={setSize}
                      aria-labelledby="ws-size-label"
                      className="d-grid grid-cols-1 sm:grid-cols-2 gap-2"
                    >
                      {teamSizes.map((item) => (
                        <label
                          key={item.value}
                          htmlFor={`size-${item.value}`}
                          className="d-flex align-items-center gap-2 border p-3 mb-0 small"
                          style={{
                            borderRadius: "var(--radius)",
                            cursor: "pointer",
                            borderColor: size === item.value ? "var(--foreground)" : undefined,
                          }}
                        >
                          <RadioGroupItem value={item.value} id={`size-${item.value}`} />
                          <span>{item.label}</span>
                        </label>
                      ))}
                    </RadioGroup>
                  </FieldSet>
                </FieldGroup>

                <Button type="submit" className="align-self-start">
                  Create workspace
                  <ArrowRight size={15} aria-hidden="true" />
                </Button>
              </form>
            )}
          </Col>

          <Col span={12} lg={6}>
            <aside
              className="bg-1 border p-5 md:p-6 d-flex flex-column gap-4"
              style={{ borderRadius: "calc(var(--radius) + 6px)" }}
              aria-label="Workspace preview"
            >
              <div className="d-flex align-items-center justify-content-between gap-2 border-bottom pb-3">
                <span className="fg-3 small font-monospace text-truncate">https://acme.app/{activeSlug}</span>
                <Badge variant="outline">{region}</Badge>
              </div>

              <div className="bg-body border p-4 d-flex flex-column gap-4" style={{ borderRadius: "var(--radius)" }}>
                <div className="d-flex align-items-center gap-3">
                  <span
                    className="d-inline-flex align-items-center justify-content-center fw-semibold flex-shrink-0"
                    style={{
                      width: "2.75rem",
                      height: "2.75rem",
                      borderRadius: "var(--radius)",
                      background: "var(--foreground)",
                      color: "var(--background)",
                    }}
                  >
                    {monogram}
                  </span>
                  <div className="min-w-0">
                    <p className="mb-0 fw-semibold text-truncate">{name || "Untitled workspace"}</p>
                    <p className="fg-3 small mb-0">{size} seats · Free trial</p>
                  </div>
                </div>

                <dl className="d-flex flex-column gap-2 border-top pt-3 mb-0 small">
                  <div className="d-flex justify-content-between gap-2">
                    <dt className="fg-3 fw-normal">Default role</dt>
                    <dd className="mb-0">Editor</dd>
                  </div>
                  <div className="d-flex justify-content-between gap-2">
                    <dt className="fg-3 fw-normal">Residency</dt>
                    <dd className="mb-0 d-inline-flex align-items-center gap-1">
                      <Globe size={13} aria-hidden="true" />
                      {region}
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </Col>
        </Row>
      </div>
    </main>
  );
}
