"use client";

import { useRef, useState } from "react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type Errors = Partial<Record<"name" | "email" | "url" | "bio", string>>;

export default function Page() {
  const [values, setValues] = useState({ name: "", email: "", url: "", bio: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);

  const validate = (): Errors => {
    const next: Errors = {};
    if (!values.name.trim()) next.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "Enter a valid email.";
    if (values.url && !/^https?:\/\//.test(values.url)) next.url = "URL must start with http:// or https://.";
    if (values.bio.trim().length > 0 && values.bio.trim().length < 20) next.bio = "Bio needs at least 20 characters.";
    return next;
  };

  const entries = Object.entries(errors) as [keyof Errors, string][];

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "36rem" }}>
      <header>
        <h1 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
          Public profile
        </h1>
        <p className="fg-3 mb-0">Fix every item in the summary before saving.</p>
      </header>

      {submitted && entries.length > 0 ? (
        <Alert variant="destructive" ref={summaryRef} tabIndex={-1}>
          <AlertTitle>Fix {entries.length} {entries.length === 1 ? "issue" : "issues"}</AlertTitle>
          <AlertDescription>
            <ul className="mb-0 ps-3">
              {entries.map(([id, message]) => (
                <li key={id}>
                  <a
                    href={`#field-${id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      document.getElementById(`field-${id}`)?.focus();
                    }}
                  >
                    {message}
                  </a>
                </li>
              ))}
            </ul>
          </AlertDescription>
        </Alert>
      ) : null}

      {submitted && entries.length === 0 ? (
        <Alert>
          <AlertTitle>Saved</AlertTitle>
          <AlertDescription>Your profile is up to date.</AlertDescription>
        </Alert>
      ) : null}

      <form
        className="d-flex flex-column gap-4"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          const next = validate();
          setErrors(next);
          setSubmitted(true);
          if (Object.keys(next).length) {
            queueMicrotask(() => summaryRef.current?.focus());
          }
        }}
      >
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="field-name">Full name</FieldLabel>
            <Input
              id="field-name"
              value={values.name}
              onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
              aria-invalid={errors.name ? true : undefined}
              required
            />
            <FieldError>{errors.name}</FieldError>
          </Field>
          <Row gutter={3}>
            <Col span={12} md={6}>
              <Field>
                <FieldLabel htmlFor="field-email">Email</FieldLabel>
                <Input
                  id="field-email"
                  type="email"
                  value={values.email}
                  onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                  aria-invalid={errors.email ? true : undefined}
                  required
                />
                <FieldError>{errors.email}</FieldError>
              </Field>
            </Col>
            <Col span={12} md={6}>
              <Field>
                <FieldLabel htmlFor="field-url">Website</FieldLabel>
                <Input
                  id="field-url"
                  type="url"
                  value={values.url}
                  onChange={(e) => setValues((v) => ({ ...v, url: e.target.value }))}
                  placeholder="https://"
                  aria-invalid={errors.url ? true : undefined}
                />
                <FieldError>{errors.url}</FieldError>
              </Field>
            </Col>
          </Row>
          <Field>
            <FieldLabel htmlFor="field-bio">Bio</FieldLabel>
            <Textarea
              id="field-bio"
              rows={4}
              value={values.bio}
              onChange={(e) => setValues((v) => ({ ...v, bio: e.target.value }))}
              aria-invalid={errors.bio ? true : undefined}
            />
            <FieldError>{errors.bio}</FieldError>
          </Field>
        </FieldGroup>
        <Button type="submit" className="align-self-start">
          Save profile
        </Button>
      </form>
    </main>
  );
}
