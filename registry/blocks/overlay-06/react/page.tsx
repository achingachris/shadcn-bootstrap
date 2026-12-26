"use client";

import { useState } from "react";
import { UserPlus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Stepper, StepperDescription, StepperIndicator, StepperItem, StepperTitle } from "@/components/ui/stepper";

export default function Page() {
  const [step, setStep] = useState(1);

  return (
    <main className="min-vh-100 px-7 py-9">
      <div className="mx-auto" style={{ maxWidth: "40rem" }}>
        <p className="fg-3 small mb-2">Team · Members</p>
        <h1 className="h3 mb-2" style={{ letterSpacing: "-0.03em" }}>
          People in Northwind
        </h1>
        <p className="fg-3 mb-5">Invite someone with a short drawer flow: details, role, then review.</p>

        <ul className="list-unstyled border-top mb-6">
          {["Amina Otieno · Admin", "Samir Rahman · Editor", "Leila Kamau · Viewer"].map((row) => (
            <li key={row} className="border-bottom py-3">
              {row}
            </li>
          ))}
        </ul>

        <Drawer id="overlay-06-invite" direction="bottom">
          <DrawerTrigger asChild>
            <Button
              onClick={() => setStep(1)}
            >
              <UserPlus size={15} aria-hidden="true" />
              Invite member
            </Button>
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Invite a member</DrawerTitle>
              <DrawerDescription>Drag the handle or use Cancel to dismiss.</DrawerDescription>
            </DrawerHeader>

            <div className="px-4 pb-2">
              <Stepper value={step} orientation="horizontal" className="mb-5">
                <StepperItem step={1}>
                  <StepperIndicator />
                  <div>
                    <StepperTitle>Details</StepperTitle>
                    <StepperDescription>Name and email</StepperDescription>
                  </div>
                </StepperItem>
                <StepperItem step={2}>
                  <StepperIndicator />
                  <div>
                    <StepperTitle>Role</StepperTitle>
                    <StepperDescription>Access level</StepperDescription>
                  </div>
                </StepperItem>
                <StepperItem step={3}>
                  <StepperIndicator />
                  <div>
                    <StepperTitle>Review</StepperTitle>
                    <StepperDescription>Send invite</StepperDescription>
                  </div>
                </StepperItem>
              </Stepper>

              {step === 1 ? (
                <div className="d-flex flex-column gap-4">
                  <Field>
                    <FieldLabel htmlFor="invite-name">Full name</FieldLabel>
                    <Input id="invite-name" placeholder="Jordan Lee" />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="invite-email">Work email</FieldLabel>
                    <Input id="invite-email" type="email" placeholder="jordan@company.com" />
                  </Field>
                </div>
              ) : null}

              {step === 2 ? (
                <fieldset className="d-flex flex-column gap-3 border-0 p-0 m-0">
                  <legend className="form-label mb-0">Role</legend>
                  <RadioGroup name="invite-role" defaultValue="Editor" aria-label="Role" className="gap-3">
                    {["Admin", "Editor", "Viewer"].map((role) => (
                      <label key={role} className="d-flex align-items-center gap-3 border rounded-3 px-4 py-3">
                        <RadioGroupItem value={role} />
                        <span>{role}</span>
                      </label>
                    ))}
                  </RadioGroup>
                </fieldset>
              ) : null}

              {step === 3 ? (
                <div className="border rounded-3 p-4">
                  <p className="mb-1 fw-medium">Ready to send</p>
                  <p className="fg-3 small mb-0">
                    An email invite expires in 7 days. The member joins with the role you selected.
                  </p>
                </div>
              ) : null}
            </div>

            <DrawerFooter>
              <DrawerClose asChild>
                <Button type="button" variant="outline" onClick={() => setStep(1)}>
                  Cancel
                </Button>
              </DrawerClose>
              {step > 1 ? (
                <Button type="button" variant="ghost" onClick={() => setStep((value) => value - 1)}>
                  Back
                </Button>
              ) : null}
              {step < 3 ? (
                <Button type="button" onClick={() => setStep((value) => value + 1)}>
                  Continue
                </Button>
              ) : (
                <DrawerClose asChild>
                  <Button type="button" onClick={() => setStep(1)}>
                    Send invite
                  </Button>
                </DrawerClose>
              )}
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </div>
    </main>
  );
}
