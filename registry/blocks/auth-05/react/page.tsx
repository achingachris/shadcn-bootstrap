"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import { Check, Fingerprint, Laptop, Smartphone } from "lucide-react";

import { Button } from "@/components/ui/button";

const onInverted = {
  "--bs-btn-color": "var(--foreground)",
  "--bs-btn-bg": "var(--background)",
  "--bs-btn-border-color": "var(--background)",
  "--bs-btn-hover-color": "var(--foreground)",
  "--bs-btn-hover-bg": "var(--background)",
  "--bs-btn-hover-border-color": "var(--background)",
} as CSSProperties;

export default function Page() {
  const [flow, setFlow] = useState<"signin" | "enroll">("signin");
  const [status, setStatus] = useState<"idle" | "done">("idle");

  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
      <section
        className="w-100 border overflow-hidden"
        style={{ maxWidth: "30rem", borderRadius: "calc(var(--radius) + 6px)" }}
      >
        <div
          className="p-6 md:p-7 d-flex flex-column gap-4"
          style={{ background: "var(--foreground)", color: "var(--background)" }}
        >
          <div className="d-flex align-items-center justify-content-between gap-2">
            <span className="fw-semibold">Acme</span>
            <div role="tablist" aria-label="Passkey flow" className="d-flex gap-1">
              {(["signin", "enroll"] as const).map((item) => {
                const active = flow === item;
                return (
                  <Button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setFlow(item);
                      setStatus("idle");
                    }}
                    variant="ghost"
                    size="sm"
                    style={{
                      background: active ? "var(--background)" : "transparent",
                      color: active ? "var(--foreground)" : "var(--background)",
                      borderColor: active ? "var(--background)" : "color-mix(in oklch, var(--background) 30%, transparent)",
                      cursor: "pointer",
                    }}
                  >
                    {item === "signin" ? "Sign in" : "Add key"}
                  </Button>
                );
              })}
            </div>
          </div>

          <div className="d-flex flex-column gap-2 pt-2">
            <Fingerprint size={28} aria-hidden="true" />
            <h1
              className="h2 mb-0"
              style={{ color: "inherit", letterSpacing: "-0.04em", lineHeight: 1.05 }}
            >
              {flow === "signin" ? "Use your passkey" : "Save a passkey on this device"}
            </h1>
            <p className="mb-0 small" style={{ opacity: 0.78, lineHeight: 1.55 }}>
              {flow === "signin"
                ? "Confirm with Touch ID or your security key. Your biometric never leaves this device."
                : "Skip passwords and SMS codes next time. Passkeys sync across your signed-in devices."}
            </p>
          </div>

          <div>
            <Button
              type="button"
              style={onInverted}
              className="w-100"
              onClick={() => setStatus("done")}
            >
              {status === "done" ? (
                <>
                  <Check size={16} aria-hidden="true" />
                  {flow === "signin" ? "Verified with Touch ID" : "Passkey saved to MacBook Pro"}
                </>
              ) : flow === "signin" ? (
                "Continue with passkey"
              ) : (
                "Create passkey"
              )}
            </Button>
          </div>
        </div>

        <div className="p-6 md:p-7 bg-body d-flex flex-column gap-4">
          <ul className="list-unstyled d-flex flex-column gap-3 mb-0 small">
            <li className="d-flex align-items-start gap-3">
              <Laptop size={16} className="mt-1 flex-shrink-0 fg-3" aria-hidden="true" />
              <div>
                <p className="fw-medium mb-0">This device</p>
                <p className="fg-3 mb-0">MacBook Pro · Touch ID ready</p>
              </div>
            </li>
            <li className="d-flex align-items-start gap-3">
              <Smartphone size={16} className="mt-1 flex-shrink-0 fg-3" aria-hidden="true" />
              <div>
                <p className="fw-medium mb-0">Another device</p>
                <p className="fg-3 mb-0">Scan a QR code with your phone or insert a USB security key.</p>
              </div>
            </li>
          </ul>

          <div className="border-top pt-3 d-flex flex-wrap align-items-center justify-content-between gap-2 small">
            <a href="#">Sign in with email instead</a>
            {status === "done" ? (
              <Button type="button" variant="ghost" size="sm" onClick={() => setStatus("idle")}>
                Reset
              </Button>
            ) : (
              <span className="fg-3">WebAuthn / FIDO2</span>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
