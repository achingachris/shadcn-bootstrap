"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Page() {
  const [sent, setSent] = useState(false);

  return (
    <section className="px-7 py-11">
      <Row gutter={6}>
        <Col span={12} lg={4}>
          <h2 className="mb-3" style={{ letterSpacing: "-0.03em" }}>
            Write to the team
          </h2>
          <p className="mb-3">Product questions go to the people who build it.</p>
          <p className="mb-1">
            <a href="mailto:hello@acme.com">hello@acme.com</a>
          </p>
          <p className="fg-3 mb-0">14 Moi Avenue, Nairobi</p>
        </Col>
        <Col span={12} lg={7}>
          {sent ? (
            <div className="border-top pt-4">
              <h3 className="h4 mb-2">We have it</h3>
              <p className="mb-3">A reply comes from a person, on a weekday.</p>
              <Button type="button" variant="outline" onClick={() => setSent(false)}>
                Write another note
              </Button>
            </div>
          ) : (
            <form
              className="d-flex flex-column gap-4 border-top pt-4"
              onSubmit={(event) => {
                event.preventDefault();
                setSent(true);
              }}
            >
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="contact-name">Name</FieldLabel>
                  <Input id="contact-name" required autoComplete="name" />
                </Field>
                <Field>
                  <FieldLabel htmlFor="contact-email">Email</FieldLabel>
                  <Input id="contact-email" type="email" required autoComplete="email" />
                </Field>
                <Field>
                  <FieldLabel htmlFor="contact-note">Note</FieldLabel>
                  <Textarea id="contact-note" required rows={5} />
                </Field>
              </FieldGroup>
              <Button type="submit" className="align-self-start">
                Send the note
              </Button>
            </form>
          )}
        </Col>
      </Row>
    </section>
  );
}
