"use client";

import { useState } from "react";
import { BookOpen } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import styles from "./page.module.css";

const navGroups = [
  { group: "Getting started", pages: ["Introduction", "Installation", "Quickstart"] },
  { group: "Core concepts", pages: ["Tokens", "Cascade layers", "Dark mode"] },
  { group: "API reference", pages: ["Webhooks", "Rate limits"] },
];

const headings = [
  { id: "overview", label: "Overview" },
  { id: "tokens", label: "Semantic tokens" },
  { id: "layers", label: "Cascade layers" },
  { id: "verification", label: "Verification" },
];

export default function Page() {
  const [page, setPage] = useState("Tokens");
  const [toc, setToc] = useState("overview");

  return (
    <div className={styles.docs}>
      <aside className={styles.nav} aria-label="Documentation navigation">
        <div className="d-flex align-items-center gap-2 pb-3 mb-4 border-bottom fw-semibold small">
          <BookOpen size={15} aria-hidden="true" />
          <span>Acme Docs</span>
          <Badge variant="outline" className="ms-auto">
            v2.4
          </Badge>
        </div>
        <div className="d-flex flex-column gap-4">
          {navGroups.map((section) => (
            <div key={section.group}>
              <p className="fg-3 small fw-semibold mb-2 px-2" style={{ fontSize: "0.75rem", letterSpacing: "0.02em" }}>
                {section.group}
              </p>
              <ul className="list-unstyled d-flex flex-column gap-1 mb-0">
                {section.pages.map((item) => {
                  const active = page === item;
                  return (
                    <li key={item}>
                      <Button
                        type="button"
                        onClick={() => setPage(item)}
                        aria-current={active ? "page" : undefined}
                        variant="ghost"
                        size="sm"
                        className="w-100 justify-content-start px-2"
                        style={
                          active
                            ? {
                                background: "var(--background)",
                                fontWeight: 600,
                                boxShadow: "inset 0 0 0 1px var(--border)",
                              }
                            : undefined
                        }
                      >
                        {item}
                      </Button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </aside>

      <main className="p-5 md:p-7 min-w-0">
        <article className="mx-auto d-flex flex-column gap-4" style={{ maxWidth: "42rem" }}>
          <div className="d-flex align-items-center gap-2">
            <Badge variant="outline">Core concepts</Badge>
            <span className="fg-3 small">Updated May 2026</span>
          </div>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            {page}
          </h1>
          <p className="fg-3 mb-0" style={{ fontSize: "1.0625rem", lineHeight: 1.6 }}>
            Every surface, border, and foreground color reads from semantic CSS variables declared once at the root so
            light and dark themes switch without per-component overrides.
          </p>

          <section id="overview" className="border-top pt-4">
            <h2 className="h4 mb-2">Overview</h2>
            <p className="mb-0" style={{ lineHeight: 1.65 }}>
              Define colors with <code className="font-monospace">light-dark()</code> so the browser picks the right
              value from the active color scheme. Keep spacing and radius tokens outside color functions.
            </p>
          </section>

          <section id="tokens" className="border-top pt-4">
            <h2 className="h4 mb-2">Semantic tokens</h2>
            <p className="mb-0" style={{ lineHeight: 1.65 }}>
              Use <code className="font-monospace">--background</code> and{" "}
              <code className="font-monospace">--foreground</code> for primary reading surfaces, and{" "}
              <code className="font-monospace">--muted</code> for subtle rails and secondary panels.
            </p>
          </section>

          <section id="layers" className="border-top pt-4">
            <h2 className="h4 mb-2">Cascade layers</h2>
            <p className="mb-0" style={{ lineHeight: 1.65 }}>
              Component rules sit inside <code className="font-monospace">@layer custom</code>, below utilities and
              above base resets, keeping overrides predictable.
            </p>
          </section>

          <section id="verification" className="border-top pt-4">
            <h2 className="h4 mb-2">Verification</h2>
            <p className="mb-0" style={{ lineHeight: 1.65 }}>
              Check every page in both color modes, right-to-left direction, and 375px phone width before merging.
            </p>
          </section>
        </article>
      </main>

      <aside className={styles.toc} aria-label="On this page">
        <p className="fg-3 small fw-semibold mb-3" style={{ fontSize: "0.75rem", letterSpacing: "0.02em" }}>
          On this page
        </p>
        <ul className="list-unstyled d-flex flex-column gap-2 mb-0 small">
          {headings.map((h) => (
            <li key={h.id}>
              <a href={`#${h.id}`} onClick={() => setToc(h.id)} data-active={toc === h.id} className={styles.tocLink}>
                {h.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
