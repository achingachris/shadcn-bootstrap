"use client";

import { useState } from "react";
import { KeyRound, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp";

export default function Page() {
  const [mode, setMode] = useState<"totp" | "recovery">("totp");
  const [code, setCode] = useState("");
  const [recovery, setRecovery] = useState("");
  const [trustDevice, setTrustDevice] = useState(true);
  const [verified, setVerified] = useState(false);

  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center bg-1 p-7 md:p-11">
      <section
        className="w-100 bg-body border p-5 md:p-7 d-flex flex-column gap-4"
        style={{ maxWidth: "28rem", borderRadius: "calc(var(--radius) + 4px)" }}
      >
        <div className="d-flex align-items-center justify-content-between">
          <span className="d-inline-flex align-items-center gap-2 small fw-medium">
            <ShieldCheck size={16} aria-hidden="true" />
            Two-factor verification
          </span>
          <span className="fg-3 small">Step 2 of 2</span>
        </div>

        {verified ? (
          <div role="status" className="d-flex flex-column gap-3 border-top pt-4">
            <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>
              Device verified
            </h1>
            <p className="fg-3 mb-0">
              {trustDevice
                ? "This browser is trusted for 30 days. Redirecting you to Northwind."
                : "Signed in for this session only. Redirecting you to Northwind."}
            </p>
            <div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setVerified(false);
                  setCode("");
                  setRecovery("");
                }}
              >
                Try another code
              </Button>
            </div>
          </div>
        ) : (
          <form
            className="d-flex flex-column gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              setVerified(true);
            }}
          >
            <div>
              <h1 className="h3 mb-2" style={{ letterSpacing: "-0.03em" }}>
                {mode === "totp" ? "Enter your 6-digit code" : "Enter a recovery code"}
              </h1>
              <p className="fg-3 mb-0 small">
                {mode === "totp"
                  ? "Open your authenticator app and enter or paste the code for Acme."
                  : "Use one of the backup codes saved when you enabled two-factor authentication."}
              </p>
            </div>

            <FieldGroup>
              {mode === "totp" ? (
                <Field>
                  <FieldLabel htmlFor="otp-code">Authentication code</FieldLabel>
                  <InputOTP
                    id="otp-code"
                    maxLength={6}
                    value={code}
                    onChange={setCode}
                    onComplete={() => setVerified(true)}
                  >
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                    </InputOTPGroup>
                    <InputOTPSeparator />
                    <InputOTPGroup>
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                  <FieldDescription>Paste from your password manager or authenticator app.</FieldDescription>
                </Field>
              ) : (
                <Field>
                  <FieldLabel htmlFor="recovery-code">Recovery code</FieldLabel>
                  <Input
                    id="recovery-code"
                    autoComplete="one-time-code"
                    required
                    value={recovery}
                    onChange={(event) => setRecovery(event.target.value)}
                    placeholder="XXXX-XXXX-XX"
                    className="font-monospace"
                  />
                  <FieldDescription>Each recovery code can only be used once.</FieldDescription>
                </Field>
              )}

              <div className="d-flex align-items-center gap-2">
                <Checkbox
                  id="trust-device"
                  checked={trustDevice}
                  onCheckedChange={setTrustDevice}
                />
                <label htmlFor="trust-device" className="small mb-0" style={{ cursor: "pointer" }}>
                  Trust this browser for 30 days
                </label>
              </div>
            </FieldGroup>

            <Button
              type="submit"
              className="w-100"
              disabled={mode === "totp" ? code.length < 6 : recovery.trim().length < 6}
            >
              Verify and continue
            </Button>

            <div className="border-top pt-3 d-flex flex-wrap align-items-center justify-content-between gap-2 small">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="px-0"
                onClick={() => setMode(mode === "totp" ? "recovery" : "totp")}
              >
                <KeyRound size={14} aria-hidden="true" />
                {mode === "totp" ? "Use a recovery code" : "Use authenticator app"}
              </Button>
              <a href="#" className="fg-3">
                Use a passkey instead
              </a>
            </div>
          </form>
        )}
      </section>
    </main>
  );
}
