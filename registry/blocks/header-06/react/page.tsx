"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const title = {
  fontSize: "clamp(2.25rem, 4vw, 3.5rem)",
  letterSpacing: "-0.035em",
  lineHeight: 1.08,
  fontWeight: 600,
};

export default function Page() {
  const [sent, setSent] = useState(false);

  return (
    <section className="d-flex min-vh-100 align-items-center px-7 py-11">
      <Row gutter={7} className="align-items-center w-100">
        <Col span={12} lg={6}>
          <div className="d-flex flex-column gap-4" style={{ maxWidth: "32rem" }}>
            <h1 className="mb-0" style={title}>
              A short letter, once a month
            </h1>
            <p className="fg-3 mb-0" style={{ fontSize: "1.0625rem", lineHeight: 1.6 }}>
              The form is the second column. Ask for one thing, and say what the person gets back.
            </p>
          </div>
        </Col>
        <Col span={12} lg={5}>
          <Card>
            <CardHeader>
              <CardTitle>{sent ? "You are on the list" : "Send me the letter"}</CardTitle>
              <CardDescription>
                {sent ? "The first one arrives on the first Monday of the month." : "One email a month. No product pitches, and you can leave any time."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {sent ? (
                <Button variant="outline" type="button" onClick={() => setSent(false)}>
                  Use a different address
                </Button>
              ) : (
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    setSent(true);
                  }}
                >
                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="letter-email">Email</FieldLabel>
                      <Input id="letter-email" type="email" placeholder="amina@acme.com" autoComplete="email" required />
                    </Field>
                    <Field>
                      <Button type="submit">Send it to me</Button>
                    </Field>
                  </FieldGroup>
                </form>
              )}
            </CardContent>
          </Card>
        </Col>
      </Row>
    </section>
  );
}
