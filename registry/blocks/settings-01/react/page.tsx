"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Page() {
  const [saved, setSaved] = useState(false);

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto" style={{ maxWidth: "42rem" }}>
      <header className="border-bottom pb-4 mb-5">
        <p className="fg-3 small mb-1">Settings</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          General
        </h1>
        <p className="fg-3 mb-0">Workspace identity, public URL, language, and time zone.</p>
      </header>

      <form
        className="d-flex flex-column gap-5"
        onSubmit={(event) => {
          event.preventDefault();
          setSaved(true);
        }}
      >
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="ws-name">Workspace name</FieldLabel>
            <Input id="ws-name" defaultValue="Northwind" required autoComplete="organization" />
          </Field>
          <Field>
            <FieldLabel htmlFor="ws-url">Workspace URL</FieldLabel>
            <div className="d-flex align-items-center gap-2">
              <span className="fg-3 small font-monospace flex-shrink-0">app.northwind.com/</span>
              <Input id="ws-url" defaultValue="northwind" className="font-monospace" required />
            </div>
            <FieldDescription>Used on invites and shared links. Letters, numbers, and hyphens only.</FieldDescription>
          </Field>
        </FieldGroup>

        <Row className="g-4">
          <Col span={12} md={6}>
            <Field>
              <FieldLabel id="ws-lang-label">Language</FieldLabel>
              <Select defaultValue="en">
                <SelectTrigger aria-labelledby="ws-lang-label">
                  <SelectValue placeholder="Choose a language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="fr">French</SelectItem>
                  <SelectItem value="de">German</SelectItem>
                  <SelectItem value="es">Spanish</SelectItem>
                  <SelectItem value="pt">Portuguese</SelectItem>
                </SelectContent>
              </Select>
            </Field>
          </Col>
          <Col span={12} md={6}>
            <Field>
              <FieldLabel id="ws-tz-label">Time zone</FieldLabel>
              <Select defaultValue="africa-nairobi">
                <SelectTrigger aria-labelledby="ws-tz-label">
                  <SelectValue placeholder="Choose a time zone" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="africa-nairobi">Africa/Nairobi (EAT)</SelectItem>
                  <SelectItem value="utc">UTC</SelectItem>
                  <SelectItem value="america-new-york">America/New_York (ET)</SelectItem>
                  <SelectItem value="europe-london">Europe/London (GMT)</SelectItem>
                  <SelectItem value="asia-tokyo">Asia/Tokyo (JST)</SelectItem>
                </SelectContent>
              </Select>
            </Field>
          </Col>
        </Row>

        <div className="d-flex align-items-center gap-3 border-top pt-4">
          <Button type="submit">Save changes</Button>
          {saved ? (
            <span role="status" className="fg-3 small">
              Saved.
            </span>
          ) : null}
        </div>
      </form>
    </main>
  );
}
