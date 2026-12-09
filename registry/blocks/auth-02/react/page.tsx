"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, Mail, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function Page() {
  const [seconds, setSeconds] = useState(30);
  const [resentCount, setResentCount] = useState(0);

  useEffect(() => {
    if (seconds <= 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSeconds(0);
      return;
    }
    const id = window.setInterval(() => {
      setSeconds((value) => (value > 0 ? value - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [seconds]);

  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
      <section className="w-100 d-flex flex-column gap-4" style={{ maxWidth: "34rem" }}>
        <div className="d-flex align-items-center justify-content-between border-bottom pb-3">
          <span className="fw-semibold">Acme</span>
          <span className="fg-3 small" style={{ fontVariantNumeric: "tabular-nums" }}>
            Expires in 15 min
          </span>
        </div>

        <div className="d-flex flex-column gap-3 pt-2">
          <Mail size={24} aria-hidden="true" />
          <h1
            className="mb-0"
            style={{
              fontSize: "clamp(2.25rem, 5vw, 3.5rem)",
              letterSpacing: "-0.045em",
              lineHeight: 0.98,
            }}
          >
            Check your mail.
          </h1>
          <p className="mb-0" style={{ fontSize: "1.0625rem", lineHeight: 1.55 }}>
            We sent a single-use sign-in link to{" "}
            <strong className="font-monospace fw-semibold">amina@northwind.com</strong>. Open it on this device to
            continue straight to your workspace.
          </p>
        </div>

        <div className="d-flex flex-wrap align-items-center gap-3 pt-2">
          <Button asChild>
            <a href="mailto:">Open mail app</a>
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={seconds > 0}
            onClick={() => {
              setResentCount((count) => count + 1);
              setSeconds(30);
            }}
          >
            <RefreshCw size={15} aria-hidden="true" />
            {seconds > 0 ? (
              <span style={{ fontVariantNumeric: "tabular-nums" }}>Resend in {seconds}s</span>
            ) : (
              "Send a new link"
            )}
          </Button>
        </div>

        {resentCount > 0 ? (
          <p role="status" className="fg-3 small mb-0">
            Fresh link sent ({resentCount}). Older links are no longer valid.
          </p>
        ) : null}

        <dl className="d-flex flex-column gap-2 border-top pt-4 mb-0 small">
          <div className="d-flex flex-wrap justify-content-between gap-2">
            <dt className="fg-3 fw-normal">Not in your inbox?</dt>
            <dd className="mb-0">Check spam or search for &ldquo;Acme sign-in&rdquo;.</dd>
          </div>
          <div className="d-flex flex-wrap justify-content-between gap-2">
            <dt className="fg-3 fw-normal">Prefer another method?</dt>
            <dd className="mb-0">
              <a href="#">Sign in with a password or passkey</a>
            </dd>
          </div>
        </dl>

        <p className="mb-0 small">
          <a href="#" className="d-inline-flex align-items-center gap-1 fg-3 text-decoration-none">
            <ArrowLeft size={14} aria-hidden="true" />
            Back to sign in
          </a>
        </p>
      </section>
    </main>
  );
}
