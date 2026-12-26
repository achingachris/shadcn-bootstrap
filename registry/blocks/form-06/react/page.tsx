"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Stepper,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperTitle,
} from "@/components/ui/stepper";
import { Textarea } from "@/components/ui/textarea";

type Data = {
  name: string;
  slug: string;
  plan: string;
  summary: string;
};

const empty: Data = { name: "", slug: "", plan: "", summary: "" };

export default function Page() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<Data>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Data, string>>>({});
  const [done, setDone] = useState(false);

  const validate = (current: number) => {
    const next: Partial<Record<keyof Data, string>> = {};
    if (current === 1) {
      if (!data.name.trim()) next.name = "Project name is required.";
      if (!/^[a-z0-9-]+$/.test(data.slug)) next.slug = "Use lowercase letters, numbers, and hyphens.";
    }
    if (current === 2 && !data.plan) next.plan = "Pick a plan.";
    if (current === 3 && data.summary.trim().length < 10) next.summary = "Add at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  if (done) {
    return (
      <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-3" style={{ maxWidth: "36rem" }}>
        <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>
          Project created
        </h1>
        <p className="fg-3 mb-0">
          {data.name} is ready on the {data.plan} plan.
        </p>
      </main>
    );
  }

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "40rem" }}>
      <header>
        <h1 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
          Create a project
        </h1>
        <p className="fg-3 mb-0">Three short steps, then a review.</p>
      </header>

      <Stepper value={step} orientation="horizontal" className="contains-inline">
        <StepperItem step={1}>
          <StepperIndicator />
          <div>
            <StepperTitle>Basics</StepperTitle>
            <StepperDescription>Name and slug</StepperDescription>
          </div>
        </StepperItem>
        <StepperItem step={2}>
          <StepperIndicator />
          <div>
            <StepperTitle>Plan</StepperTitle>
            <StepperDescription>Billing tier</StepperDescription>
          </div>
        </StepperItem>
        <StepperItem step={3}>
          <StepperIndicator />
          <div>
            <StepperTitle>Details</StepperTitle>
            <StepperDescription>Short summary</StepperDescription>
          </div>
        </StepperItem>
        <StepperItem step={4}>
          <StepperIndicator />
          <div>
            <StepperTitle>Review</StepperTitle>
            <StepperDescription>Confirm</StepperDescription>
          </div>
        </StepperItem>
      </Stepper>

      {step === 1 ? (
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="project-name">Project name</FieldLabel>
            <Input
              id="project-name"
              value={data.name}
              onChange={(e) => setData((d) => ({ ...d, name: e.target.value }))}
              aria-invalid={errors.name ? true : undefined}
            />
            <FieldError>{errors.name}</FieldError>
          </Field>
          <Field>
            <FieldLabel htmlFor="project-slug">Slug</FieldLabel>
            <Input
              id="project-slug"
              value={data.slug}
              onChange={(e) => setData((d) => ({ ...d, slug: e.target.value.toLowerCase() }))}
              placeholder="acme-dashboard"
              aria-invalid={errors.slug ? true : undefined}
            />
            <FieldError>{errors.slug}</FieldError>
          </Field>
        </FieldGroup>
      ) : null}

      {step === 2 ? (
        <Field>
          <FieldLabel>Plan</FieldLabel>
          <Select value={data.plan} onValueChange={(plan) => setData((d) => ({ ...d, plan }))}>
            <SelectTrigger aria-label="Plan" aria-invalid={errors.plan ? true : undefined}>
              <SelectValue placeholder="Select a plan" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="starter">Starter</SelectItem>
              <SelectItem value="team">Team</SelectItem>
              <SelectItem value="business">Business</SelectItem>
            </SelectContent>
          </Select>
          <FieldError>{errors.plan}</FieldError>
        </Field>
      ) : null}

      {step === 3 ? (
        <Field>
          <FieldLabel htmlFor="summary">Summary</FieldLabel>
          <Textarea
            id="summary"
            rows={4}
            value={data.summary}
            onChange={(e) => setData((d) => ({ ...d, summary: e.target.value }))}
            aria-invalid={errors.summary ? true : undefined}
          />
          <FieldError>{errors.summary}</FieldError>
        </Field>
      ) : null}

      {step === 4 ? (
        <dl className="mb-0 d-flex flex-column gap-3 border-top border-bottom py-4">
          <div>
            <dt className="small fg-3 mb-1">Name</dt>
            <dd className="mb-0 fw-medium">{data.name}</dd>
          </div>
          <div>
            <dt className="small fg-3 mb-1">Slug</dt>
            <dd className="mb-0 font-monospace">{data.slug}</dd>
          </div>
          <div>
            <dt className="small fg-3 mb-1">Plan</dt>
            <dd className="mb-0 text-capitalize">{data.plan}</dd>
          </div>
          <div>
            <dt className="small fg-3 mb-1">Summary</dt>
            <dd className="mb-0">{data.summary}</dd>
          </div>
        </dl>
      ) : null}

      <div className="d-flex justify-content-between gap-2">
        <Button
          type="button"
          variant="outline"
          disabled={step === 1}
          onClick={() => setStep((s) => s - 1)}
        >
          Back
        </Button>
        <Button
          type="button"
          onClick={() => {
            if (step < 4) {
              if (validate(step)) setStep((s) => s + 1);
            } else {
              setDone(true);
            }
          }}
        >
          {step === 4 ? "Create project" : "Continue"}
        </Button>
      </div>
    </main>
  );
}
