"use client";

import { useState } from "react";
import { CircleAlert, Info } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";

export default function Page() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="min-vh-100 px-7 py-9">
      <div className="mx-auto" style={{ maxWidth: "52rem" }}>
        <p className="fg-3 small mb-2">Settings · Profile</p>
        <h1 className="h3 mb-6" style={{ letterSpacing: "-0.03em" }}>
          Account details
        </h1>

        <Row gutter={5}>
          <Col span={12} lg={7}>
            <form
              className="d-flex flex-column gap-4 border-top pt-4"
              onSubmit={(event) => {
                event.preventDefault();
                setSubmitted(true);
              }}
            >
              {submitted ? (
                <Alert variant="destructive">
                  <CircleAlert aria-hidden="true" />
                  <AlertTitle>Username is already taken</AlertTitle>
                  <AlertDescription>Try another handle. Display name can stay the same.</AlertDescription>
                </Alert>
              ) : null}

              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="display-name">Display name</FieldLabel>
                  <Input id="display-name" defaultValue="Amina Otieno" />
                </Field>
                <Field>
                  <FieldLabel htmlFor="username">Username</FieldLabel>
                  <Input id="username" defaultValue="amina" aria-invalid={submitted || undefined} />
                </Field>
              </FieldGroup>
              <Button type="submit" className="align-self-start">
                Save profile
              </Button>
            </form>
          </Col>
          <Col span={12} lg={5}>
            <Card>
              <CardHeader>
                <CardTitle>Billing contact</CardTitle>
                <CardDescription>Used on invoices and dunning email.</CardDescription>
              </CardHeader>
              <CardContent className="d-flex flex-column gap-3">
                <Alert>
                  <Info aria-hidden="true" />
                  <AlertTitle>Finance owns this address</AlertTitle>
                  <AlertDescription>
                    Changing it notifies finance@northwind.co and updates the next invoice PDF.
                  </AlertDescription>
                </Alert>
                <p className="small mb-0">
                  Current contact: <span className="fw-medium">finance@northwind.co</span>
                </p>
              </CardContent>
            </Card>
          </Col>
        </Row>
      </div>
    </main>
  );
}
