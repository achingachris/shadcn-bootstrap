"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

export default function Page() {
  const [company, setCompany] = useState(true);
  const [saved, setSaved] = useState(false);

  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "36rem" }}>
      <Card>
        <CardHeader>
          <CardTitle asChild>
            <h1>Billing details</h1>
          </CardTitle>
          <CardDescription>Shown on invoices and tax receipts.</CardDescription>
        </CardHeader>
        <CardContent>
          {saved ? (
            <p className="mb-0" role="status">
              Billing details saved.
            </p>
          ) : (
            <form
              className="d-flex flex-column gap-4"
              onSubmit={(event) => {
                event.preventDefault();
                setSaved(true);
              }}
            >
              <Field orientation="horizontal" className="align-items-center justify-content-between">
                <div>
                  <FieldLabel htmlFor="is-company" className="mb-0">
                    Company purchase
                  </FieldLabel>
                  <FieldDescription className="mb-0">Adds tax ID and company name.</FieldDescription>
                </div>
                <Switch
                  id="is-company"
                  checked={company}
                  onCheckedChange={setCompany}
                />
              </Field>

              <FieldGroup>
                {company ? (
                  <>
                    <Field>
                      <FieldLabel htmlFor="company-name">Company name</FieldLabel>
                      <Input id="company-name" autoComplete="organization" required />
                    </Field>
                    <Row gutter={3}>
                      <Col span={12} md={6}>
                        <Field>
                          <FieldLabel>Tax region</FieldLabel>
                          <Select defaultValue="ke">
                            <SelectTrigger aria-label="Tax region">
                              <SelectValue placeholder="Region" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="ke">Kenya (VAT)</SelectItem>
                              <SelectItem value="eu">European Union (VAT)</SelectItem>
                              <SelectItem value="us">United States</SelectItem>
                            </SelectContent>
                          </Select>
                        </Field>
                      </Col>
                      <Col span={12} md={6}>
                        <Field>
                          <FieldLabel htmlFor="tax-id">Tax ID / VAT</FieldLabel>
                          <Input id="tax-id" placeholder="P051234567A" />
                        </Field>
                      </Col>
                    </Row>
                  </>
                ) : null}
                <Field>
                  <FieldLabel htmlFor="billing-name">Billing name</FieldLabel>
                  <Input id="billing-name" autoComplete="name" required />
                </Field>
                <Field>
                  <FieldLabel htmlFor="invoice-email">Invoice email</FieldLabel>
                  <Input id="invoice-email" type="email" autoComplete="email" required />
                  <FieldDescription>PDF invoices go here each month.</FieldDescription>
                </Field>
                <Field>
                  <FieldLabel htmlFor="billing-address">Billing address</FieldLabel>
                  <Input id="billing-address" autoComplete="street-address" required />
                </Field>
              </FieldGroup>

              <Button type="submit" className="align-self-start">
                Save details
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
