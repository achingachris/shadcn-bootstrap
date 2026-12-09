"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Stepper, StepperDescription, StepperIndicator, StepperItem, StepperTitle } from "@/components/ui/stepper";

const steps = [
  { step: 1, title: "Information", description: "Contact and shipping" },
  { step: 2, title: "Shipping", description: "Delivery method" },
  { step: 3, title: "Payment", description: "Card details" },
];

export default function Page() {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);

  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "52rem" }}>
      <header className="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3 mb-5">
        <span className="fw-semibold">Acme</span>
        <span className="fg-3 small" style={{ fontVariantNumeric: "tabular-nums" }}>
          {done ? "Complete" : `Step ${step} of ${steps.length}`}
        </span>
      </header>

      <Row gutter={6}>
        <Col span={12} md={4}>
          <Stepper value={done ? steps.length + 1 : step} orientation="vertical">
            {steps.map((item) => (
              <StepperItem key={item.step} step={item.step}>
                <StepperIndicator />
                <div>
                  <StepperTitle>{item.title}</StepperTitle>
                  <StepperDescription>{item.description}</StepperDescription>
                </div>
              </StepperItem>
            ))}
          </Stepper>
        </Col>
        <Col span={12} md={8}>
          {done ? (
            <section role="status" className="border-top pt-4 d-flex flex-column gap-3">
              <Check size={24} aria-hidden="true" />
              <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>
                Order confirmed
              </h1>
              <p className="fg-3 mb-0">Reference #ACM-48291. A receipt is on its way.</p>
              <Button type="button" variant="outline" className="align-self-start" onClick={() => { setDone(false); setStep(1); }}>
                Start again
              </Button>
            </section>
          ) : (
            <form
              className="border-top pt-4 d-flex flex-column gap-4"
              onSubmit={(event) => {
                event.preventDefault();
                if (step < steps.length) setStep((value) => value + 1);
                else setDone(true);
              }}
            >
              <div>
                <p className="fg-3 small mb-1">{steps[step - 1].title}</p>
                <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>
                  {step === 1 ? "Where should we send it?" : step === 2 ? "How fast?" : "How will you pay?"}
                </h1>
              </div>

              {step === 1 ? (
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="ms-email">Email</FieldLabel>
                    <Input id="ms-email" type="email" required autoComplete="email" />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="ms-address">Address</FieldLabel>
                    <Input id="ms-address" required autoComplete="street-address" />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="ms-city">City</FieldLabel>
                    <Input id="ms-city" required autoComplete="address-level2" />
                  </Field>
                </FieldGroup>
              ) : null}

              {step === 2 ? (
                <Field>
                  <FieldLabel htmlFor="ms-ship">Shipping method</FieldLabel>
                  <NativeSelect id="ms-ship" defaultValue="standard" required>
                    <NativeSelectOption value="standard">Standard · 5 to 7 days · $12</NativeSelectOption>
                    <NativeSelectOption value="express">Express · 2 days · $24</NativeSelectOption>
                    <NativeSelectOption value="overnight">Overnight · $42</NativeSelectOption>
                  </NativeSelect>
                </Field>
              ) : null}

              {step === 3 ? (
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="ms-card">Card number</FieldLabel>
                    <Input id="ms-card" inputMode="numeric" autoComplete="cc-number" required />
                  </Field>
                  <Row cols={2} gutter={3}>
                    <Col>
                      <Field>
                        <FieldLabel htmlFor="ms-exp">Expiry</FieldLabel>
                        <Input id="ms-exp" autoComplete="cc-exp" required />
                      </Field>
                    </Col>
                    <Col>
                      <Field>
                        <FieldLabel htmlFor="ms-cvc">CVC</FieldLabel>
                        <Input id="ms-cvc" autoComplete="cc-csc" required />
                      </Field>
                    </Col>
                  </Row>
                </FieldGroup>
              ) : null}

              <div className="d-flex flex-wrap gap-2">
                {step > 1 ? (
                  <Button type="button" variant="outline" onClick={() => setStep((value) => value - 1)}>
                    <ArrowLeft size={16} aria-hidden="true" />
                    Back
                  </Button>
                ) : null}
                <Button type="submit">
                  {step === steps.length ? "Place order" : "Continue"}
                  {step < steps.length ? <ArrowRight size={16} aria-hidden="true" /> : null}
                </Button>
              </div>
            </form>
          )}
        </Col>
      </Row>
    </main>
  );
}
