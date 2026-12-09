"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Stepper, StepperDescription, StepperIndicator, StepperItem, StepperTitle } from "@/components/ui/stepper";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

const steps = [
  { step: 1, title: "Identity", description: "How teammates recognize you" },
  { step: 2, title: "Role & team", description: "Default views and mentions" },
  { step: 3, title: "Working hours", description: "Quiet hours and digest timing" },
];

function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "AO";
  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default function Page() {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [fullName, setFullName] = useState("Amina Okonkwo");
  const [handle, setHandle] = useState("amina");
  const [role, setRole] = useState("Product");
  const [bio, setBio] = useState("Leads product briefs and weekly release reviews.");
  const [timezone, setTimezone] = useState("Africa/Nairobi");
  const [fridayDigest, setFridayDigest] = useState(true);

  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
      <div className="w-100" style={{ maxWidth: "58rem" }}>
        <header className="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3 mb-5">
          <span className="fw-semibold">Acme</span>
          <span className="fg-3 small" style={{ fontVariantNumeric: "tabular-nums" }}>
            {done ? "Profile complete" : `Step ${step} of ${steps.length}`}
          </span>
        </header>

        <Row gutter={6} className="align-items-start">
          <Col span={12} lg={4}>
            <div className="d-flex flex-column gap-4">
              <div className="d-flex align-items-center gap-3">
                <Avatar size="lg">
                  <AvatarFallback>{initialsOf(fullName)}</AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="mb-0 fw-medium text-truncate">{fullName || "Your name"}</p>
                  <p className="fg-3 small mb-0 text-truncate">
                    @{handle || "handle"} · {role}
                  </p>
                </div>
              </div>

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
            </div>
          </Col>

          <Col span={12} lg={8}>
            {done ? (
              <section role="status" className="border-top pt-4 d-flex flex-column gap-4">
                <Check size={24} aria-hidden="true" />
                <div>
                  <h1 className="h2 mb-2" style={{ letterSpacing: "-0.04em" }}>
                    Profile saved
                  </h1>
                  <p className="fg-3 mb-0">
                    {fullName} (@{handle}) · {role} · {timezone}
                  </p>
                </div>
                <div className="d-flex flex-wrap gap-2">
                  <Button asChild>
                    <a href="#">Continue to workspace</a>
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setDone(false);
                      setStep(1);
                    }}
                  >
                    Edit answers
                  </Button>
                </div>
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
                  <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
                    {step === 1
                      ? "How should teammates see you?"
                      : step === 2
                        ? "What do you work on?"
                        : "Set your working rhythm"}
                  </h1>
                </div>

                {step === 1 ? (
                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="wizard-name">Full name</FieldLabel>
                      <Input
                        id="wizard-name"
                        autoComplete="name"
                        required
                        value={fullName}
                        onChange={(event) => setFullName(event.target.value)}
                      />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="wizard-handle">Handle</FieldLabel>
                      <Input
                        id="wizard-handle"
                        autoComplete="username"
                        required
                        value={handle}
                        onChange={(event) => setHandle(event.target.value)}
                      />
                      <FieldDescription>Used when someone mentions you on a review line.</FieldDescription>
                    </Field>
                  </FieldGroup>
                ) : step === 2 ? (
                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="wizard-role">Primary discipline</FieldLabel>
                      <NativeSelect id="wizard-role" value={role} onChange={(event) => setRole(event.target.value)}>
                        <NativeSelectOption value="Product">Product</NativeSelectOption>
                        <NativeSelectOption value="Engineering">Engineering</NativeSelectOption>
                        <NativeSelectOption value="Design">Design</NativeSelectOption>
                        <NativeSelectOption value="Operations">Operations</NativeSelectOption>
                      </NativeSelect>
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="wizard-bio">Short bio</FieldLabel>
                      <Textarea
                        id="wizard-bio"
                        rows={3}
                        value={bio}
                        onChange={(event) => setBio(event.target.value)}
                      />
                      <FieldDescription>Shown on your author card and member directory.</FieldDescription>
                    </Field>
                  </FieldGroup>
                ) : (
                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="wizard-tz">Timezone</FieldLabel>
                      <NativeSelect
                        id="wizard-tz"
                        value={timezone}
                        onChange={(event) => setTimezone(event.target.value)}
                      >
                        <NativeSelectOption value="Africa/Nairobi">Africa/Nairobi (EAT)</NativeSelectOption>
                        <NativeSelectOption value="Europe/London">Europe/London (GMT)</NativeSelectOption>
                        <NativeSelectOption value="America/New_York">America/New_York (EST)</NativeSelectOption>
                        <NativeSelectOption value="Asia/Tokyo">Asia/Tokyo (JST)</NativeSelectOption>
                      </NativeSelect>
                    </Field>
                    <div className="d-flex align-items-center justify-content-between gap-3 border-top pt-3">
                      <div>
                        <p id="wizard-digest-label" className="mb-0 fw-medium">
                          Send me the Friday summary
                        </p>
                        <p className="fg-3 small mb-0">One email at the end of your week with everything that closed.</p>
                      </div>
                      <Switch
                        checked={fridayDigest}
                        onCheckedChange={setFridayDigest}
                        aria-labelledby="wizard-digest-label"
                      />
                    </div>
                  </FieldGroup>
                )}

                <div className="border-top pt-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    disabled={step === 1}
                    onClick={() => setStep((value) => Math.max(1, value - 1))}
                  >
                    <ArrowLeft size={15} aria-hidden="true" />
                    Back
                  </Button>
                  <div className="d-flex align-items-center gap-2">
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => {
                        if (step < steps.length) setStep((value) => value + 1);
                        else setDone(true);
                      }}
                    >
                      Skip
                    </Button>
                    <Button type="submit">
                      {step === steps.length ? "Finish setup" : "Continue"}
                      <ArrowRight size={15} aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </form>
            )}
          </Col>
        </Row>
      </div>
    </main>
  );
}
