"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Col, Row } from "@/components/ui/grid";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Separator } from "@/components/ui/separator";

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

export default function Page() {
  const [placed, setPlaced] = useState(false);
  const [sameAsShipping, setSameAsShipping] = useState(true);
  const subtotal = 170;
  const shipping = 12;
  const tax = 13.6;
  const total = subtotal + shipping + tax;

  if (placed) {
    return (
      <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "32rem" }}>
        <div className="border-top pt-4 d-flex flex-column gap-3">
          <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>
            Order placed
          </h1>
          <p className="fg-3 mb-0">A confirmation is on its way to your email.</p>
          <Button type="button" variant="outline" className="align-self-start" onClick={() => setPlaced(false)}>
            Edit checkout
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "72rem" }}>
      <header className="border-bottom pb-4 mb-5">
        <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
          Checkout
        </h1>
      </header>

      <Row gutter={6}>
        <Col span={12} lg={7}>
          <form
            className="d-flex flex-column gap-5"
            onSubmit={(event) => {
              event.preventDefault();
              setPlaced(true);
            }}
          >
            <section className="d-flex flex-column gap-3">
              <h2 className="h5 mb-0">Contact</h2>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input id="email" type="email" required autoComplete="email" />
              </Field>
            </section>

            <section className="d-flex flex-column gap-3">
              <h2 className="h5 mb-0">Shipping</h2>
              <FieldGroup>
                <Row cols={{ base: 1, md: 2 }} gutter={3}>
                  <Col>
                    <Field>
                      <FieldLabel htmlFor="first">First name</FieldLabel>
                      <Input id="first" required autoComplete="given-name" />
                    </Field>
                  </Col>
                  <Col>
                    <Field>
                      <FieldLabel htmlFor="last">Last name</FieldLabel>
                      <Input id="last" required autoComplete="family-name" />
                    </Field>
                  </Col>
                </Row>
                <Field>
                  <FieldLabel htmlFor="address">Address</FieldLabel>
                  <Input id="address" required autoComplete="street-address" />
                </Field>
                <Row cols={{ base: 1, md: 3 }} gutter={3}>
                  <Col>
                    <Field>
                      <FieldLabel htmlFor="city">City</FieldLabel>
                      <Input id="city" required autoComplete="address-level2" />
                    </Field>
                  </Col>
                  <Col>
                    <Field>
                      <FieldLabel htmlFor="region">State</FieldLabel>
                      <NativeSelect id="region" required defaultValue="CA" autoComplete="address-level1">
                        <NativeSelectOption value="CA">California</NativeSelectOption>
                        <NativeSelectOption value="NY">New York</NativeSelectOption>
                        <NativeSelectOption value="TX">Texas</NativeSelectOption>
                      </NativeSelect>
                    </Field>
                  </Col>
                  <Col>
                    <Field>
                      <FieldLabel htmlFor="postal">ZIP</FieldLabel>
                      <Input id="postal" required autoComplete="postal-code" />
                    </Field>
                  </Col>
                </Row>
              </FieldGroup>
            </section>

            <section className="d-flex flex-column gap-3">
              <h2 className="h5 mb-0">Payment</h2>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="card">Card number</FieldLabel>
                  <Input id="card" inputMode="numeric" autoComplete="cc-number" required placeholder="4242 4242 4242 4242" />
                </Field>
                <Row cols={2} gutter={3}>
                  <Col>
                    <Field>
                      <FieldLabel htmlFor="exp">Expiry</FieldLabel>
                      <Input id="exp" autoComplete="cc-exp" required placeholder="MM/YY" />
                    </Field>
                  </Col>
                  <Col>
                    <Field>
                      <FieldLabel htmlFor="cvc">CVC</FieldLabel>
                      <Input id="cvc" autoComplete="cc-csc" required placeholder="123" />
                    </Field>
                  </Col>
                </Row>
              </FieldGroup>
              <div className="d-flex align-items-center gap-2">
                <Checkbox
                  id="billing-same"
                  checked={sameAsShipping}
                  onCheckedChange={(checked) => setSameAsShipping(checked)}
                />
                <Label htmlFor="billing-same">Billing address matches shipping</Label>
              </div>
              {sameAsShipping ? null : (
                <Field>
                  <FieldLabel htmlFor="billing-address">Billing address</FieldLabel>
                  <Input id="billing-address" required autoComplete="billing street-address" />
                </Field>
              )}
            </section>

            <Button type="submit" className="align-self-start">
              Pay {formatPrice(total)}
            </Button>
          </form>
        </Col>
        <Col span={12} lg={5}>
          <aside className="border p-4 d-flex flex-column gap-3 lg:sticky-top" style={{ top: "1.5rem" }}>
            <h2 className="h6 mb-0">Summary</h2>
            <div className="d-flex justify-content-between" style={{ fontVariantNumeric: "tabular-nums" }}>
              <span className="fg-3">Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="d-flex justify-content-between" style={{ fontVariantNumeric: "tabular-nums" }}>
              <span className="fg-3">Shipping</span>
              <span>{formatPrice(shipping)}</span>
            </div>
            <div className="d-flex justify-content-between" style={{ fontVariantNumeric: "tabular-nums" }}>
              <span className="fg-3">Tax</span>
              <span>{formatPrice(tax)}</span>
            </div>
            <Separator />
            <div className="d-flex justify-content-between fw-medium" style={{ fontVariantNumeric: "tabular-nums" }}>
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </aside>
        </Col>
      </Row>
    </main>
  );
}
