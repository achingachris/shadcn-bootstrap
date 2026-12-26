"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

import { Button } from "@/components/ui/button";

interface Line {
  kind: "cmd" | "out";
  text: string;
}

const seed: Line[] = [
  { kind: "cmd", text: "sb status --env production" },
  { kind: "out", text: "us-east-1  healthy   p95=84ms   release=v2.18.0" },
  { kind: "out", text: "eu-west-1  healthy   p95=112ms  release=v2.18.0" },
  { kind: "out", text: "Type 'help', 'status', 'version', or 'clear'." },
];

export default function Page() {
  const [lines, setLines] = useState<Line[]>(seed);
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState(false);

  const run = (event: React.FormEvent) => {
    event.preventDefault();
    const cmd = input.trim();
    if (!cmd) return;

    if (cmd === "clear") {
      setLines([]);
      setInput("");
      return;
    }

    const reply =
      cmd === "help"
        ? "Commands: status, version, clear"
        : cmd === "version"
          ? "shadcn-bootstrap cli 0.0.6 (bootstrap 6.0.0-alpha.2)"
          : cmd === "status"
            ? "All 4 regions healthy · 0 active incidents"
            : `Command not found: ${cmd}. Try 'help'.`;

    setLines((prev) => [...prev, { kind: "cmd", text: cmd }, { kind: "out", text: reply }]);
    setInput("");
  };

  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "60rem" }}>
      <h1 className="visually-hidden">Production console</h1>
      <section className="border overflow-hidden" style={{ borderRadius: "var(--radius)" }}>
        <header className="px-4 py-2 border-bottom bg-1 d-flex align-items-center justify-content-between gap-2">
          <span className="d-inline-flex align-items-center gap-2 font-monospace small fw-medium">
            <Terminal size={14} aria-hidden="true" />
            acme-prod · zsh
          </span>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => {
              navigator.clipboard?.writeText(lines.map((l) => (l.kind === "cmd" ? `$ ${l.text}` : l.text)).join("\n")).catch(() => {});
              setCopied(true);
            }}
          >
            {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
            {copied ? "Copied" : "Copy output"}
          </Button>
        </header>

        <div
          className="p-4 font-monospace small d-flex flex-column gap-2"
          style={{
            background: "var(--foreground)",
            color: "var(--background)",
            minHeight: "17rem",
          }}
        >
          {lines.map((line, i) => (
            <div key={i} style={{ opacity: line.kind === "cmd" ? 1 : 0.78 }}>
              {line.kind === "cmd" ? <span style={{ opacity: 0.6 }}>$ </span> : null}
              {line.text}
            </div>
          ))}

          <form onSubmit={run} className="d-flex align-items-center gap-2 pt-2">
            <span style={{ opacity: 0.6 }}>$</span>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="help"
              aria-label="Terminal command input"
              className="flex-fill border-0 bg-transparent font-monospace small"
              style={{ color: "inherit", outline: "none" }}
            />
          </form>
        </div>
      </section>
    </main>
  );
}
