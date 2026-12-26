"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Copy, Check } from "lucide-react";

import { Button } from "@/components/ui/button";

const CODE = "SPRING20";
const DURATION = 1000 * 60 * (60 * 18 + 42);

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function remaining(left: number) {
  const ms = Math.max(0, left);
  const total = Math.floor(ms / 1000);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return { hours, minutes, seconds, done: ms === 0 };
}

export default function Page() {
  const [time, setTime] = useState(() => remaining(DURATION));
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    // The clock is read in the browser: a page rendered on the server earlier would show another time.
    const endAt = Date.now() + DURATION;
    const id = window.setInterval(() => setTime(remaining(endAt - Date.now())), 1000);
    return () => window.clearInterval(id);
  }, []);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(CODE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      className="px-4 py-5 md:px-7 d-flex flex-wrap align-items-center justify-content-between gap-4 border-bottom"
      style={{ background: "var(--foreground)", color: "var(--background)" }}
    >
      <div className="d-flex flex-column gap-1">
        <p className="small mb-0 text-uppercase" style={{ letterSpacing: "0.08em", color: "inherit", opacity: 0.7 }}>
          Limited offer
        </p>
        <h1 className="h4 mb-0" style={{ letterSpacing: "-0.03em", color: "inherit" }}>
          20% off with code {CODE}
        </h1>
        <p className="mb-0 small" style={{ color: "inherit", opacity: 0.8 }}>
          {time.done ? "This offer has ended." : "Applies to full-price styles until the timer ends."}
        </p>
      </div>

      <div className="d-flex flex-wrap align-items-center gap-3">
        <div
          className="d-flex gap-2"
          style={{ fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em" }}
          role="timer"
          aria-label={`${time.hours} hours, ${time.minutes} minutes, ${time.seconds} seconds remaining`}
        >
          {[
            { label: "hrs", value: time.hours },
            { label: "min", value: time.minutes },
            { label: "sec", value: time.seconds },
          ].map((part) => (
            <div key={part.label} className="text-center" style={{ minWidth: "3rem" }}>
              <div className="fs-xl fw-semibold" style={{ color: "inherit" }}>
                {pad(part.value)}
              </div>
              <div className="small text-uppercase" style={{ color: "inherit", opacity: 0.65 }}>
                {part.label}
              </div>
            </div>
          ))}
        </div>
        <Button
          type="button"
          size="sm"
          onClick={copyCode}
          disabled={time.done}
          style={
            {
              "--bs-btn-color": "var(--foreground)",
              "--bs-btn-bg": "var(--background)",
              "--bs-btn-border-color": "var(--background)",
              "--bs-btn-hover-color": "var(--background)",
              "--bs-btn-hover-bg": "transparent",
              "--bs-btn-hover-border-color": "var(--background)",
              "--bs-btn-disabled-color": "var(--foreground)",
              "--bs-btn-disabled-bg": "var(--background)",
              "--bs-btn-disabled-border-color": "var(--background)",
              opacity: time.done ? 0.5 : 1,
            } as CSSProperties
          }
        >
          {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          {copied ? "Copied" : "Copy code"}
        </Button>
      </div>
    </section>
  );
}
