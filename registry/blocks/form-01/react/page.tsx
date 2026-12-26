"use client";

import { useMemo, useState } from "react";
import { Check, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { PasswordStrength, PasswordStrengthText } from "@/components/ui/password-strength";

const rules = [
  { id: "length", label: "At least 12 characters", test: (v: string) => v.length >= 12 },
  { id: "upper", label: "One uppercase letter", test: (v: string) => /[A-Z]/.test(v) },
  { id: "lower", label: "One lowercase letter", test: (v: string) => /[a-z]/.test(v) },
  { id: "number", label: "One number", test: (v: string) => /\d/.test(v) },
  { id: "symbol", label: "One symbol", test: (v: string) => /[^A-Za-z0-9]/.test(v) },
];

export default function Page() {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [saved, setSaved] = useState(false);

  const checks = useMemo(
    () => rules.map((rule) => ({ ...rule, ok: rule.test(next) })),
    [next],
  );
  const allOk = checks.every((c) => c.ok);
  const match = next.length > 0 && next === confirm;

  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "28rem" }}>
      <Card>
        <CardHeader>
          <CardTitle asChild>
            <h1>Change password</h1>
          </CardTitle>
          <CardDescription>Pick a new password you do not use anywhere else.</CardDescription>
        </CardHeader>
        <CardContent>
          {saved ? (
            <p className="mb-0" role="status">
              Password updated. Sign in again on other devices.
            </p>
          ) : (
            <form
              className="d-flex flex-column gap-4"
              onSubmit={(event) => {
                event.preventDefault();
                if (allOk && match && current) setSaved(true);
              }}
            >
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="current-password">Current password</FieldLabel>
                  <Input
                    id="current-password"
                    type="password"
                    autoComplete="current-password"
                    value={current}
                    onChange={(e) => setCurrent(e.target.value)}
                    required
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="new-password">New password</FieldLabel>
                  <Input
                    id="new-password"
                    type="password"
                    autoComplete="new-password"
                    value={next}
                    onChange={(e) => setNext(e.target.value)}
                    required
                  />
                  <PasswordStrength minLength={12} />
                  <PasswordStrengthText />
                </Field>
                <Field>
                  <FieldLabel htmlFor="confirm-password">Confirm password</FieldLabel>
                  <Input
                    id="confirm-password"
                    type="password"
                    autoComplete="new-password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    required
                    aria-invalid={confirm.length > 0 && !match ? true : undefined}
                  />
                  {confirm.length > 0 && !match ? (
                    <FieldDescription className="fg-danger mb-0">Passwords do not match.</FieldDescription>
                  ) : null}
                </Field>
              </FieldGroup>

              <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                {checks.map((check) => (
                  <li key={check.id} className="d-flex align-items-center gap-2 small">
                    {check.ok ? (
                      <Check size={14} className="fg-success" aria-hidden="true" />
                    ) : (
                      <X size={14} className="fg-3" aria-hidden="true" />
                    )}
                    <span className={check.ok ? undefined : "fg-3"}>{check.label}</span>
                  </li>
                ))}
              </ul>

              <Button type="submit" disabled={!allOk || !match || !current}>
                Update password
              </Button>
            </form>
          )}
        </CardContent>
        {saved ? (
          <CardFooter>
            <Button type="button" variant="outline" onClick={() => setSaved(false)}>
              Change again
            </Button>
          </CardFooter>
        ) : null}
      </Card>
    </main>
  );
}
