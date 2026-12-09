"use client";

import { useState } from "react";
import { LifeBuoy, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import styles from "./page.module.css";

const articles = [
  { id: "a1", title: "Reset a teammate password" },
  { id: "a2", title: "Change the billing email" },
  { id: "a3", title: "Export an audit log" },
];

export default function Page() {
  const [open, setOpen] = useState(true);
  const [tab, setTab] = useState<"articles" | "message">("articles");
  const [sent, setSent] = useState(false);

  return (
    <main className={styles.stage}>
      <div className="px-4 md:px-7 py-7 mx-auto" style={{ maxWidth: "48rem" }}>
        <h1 className="h2 mb-2" style={{ letterSpacing: "-0.04em" }}>
          Workspace home
        </h1>
        <p className="fg-3 mb-0">The support widget sits over the page with articles and a short form.</p>
      </div>

      {open ? (
        <aside className={styles.panel} aria-label="Support widget">
          <header className="px-3 py-3 border-bottom d-flex align-items-center justify-content-between gap-2">
            <div>
              <p className="small fw-medium mb-0">Support</p>
              <p className="fg-3 small mb-0">Articles and a message</p>
            </div>
            <Button type="button" size="icon-sm" variant="ghost" aria-label="Close support" onClick={() => setOpen(false)}>
              <X size={16} aria-hidden="true" />
            </Button>
          </header>

          <div className="px-3 pt-3 d-flex gap-2">
            <Button
              type="button"
              size="sm"
              variant={tab === "articles" ? "default" : "outline"}
              aria-pressed={tab === "articles"}
              onClick={() => setTab("articles")}
            >
              Articles
            </Button>
            <Button
              type="button"
              size="sm"
              variant={tab === "message" ? "default" : "outline"}
              aria-pressed={tab === "message"}
              onClick={() => setTab("message")}
            >
              Message
            </Button>
          </div>

          <div className={`${styles.body} px-3 py-3`}>
            {tab === "articles" ? (
              <ul className="list-unstyled mb-0">
                {articles.map((article, index) => (
                  <li key={article.id} className={`py-2 ${index > 0 ? "border-top" : ""}`}>
                    <a href="#article" className="small">
                      {article.title}
                    </a>
                  </li>
                ))}
              </ul>
            ) : sent ? (
              <div>
                <p className="fw-medium mb-1">Message sent</p>
                <p className="fg-3 small mb-3">A teammate replies on weekdays within one business day.</p>
                <Button type="button" size="sm" variant="outline" onClick={() => setSent(false)}>
                  Write another
                </Button>
              </div>
            ) : (
              <form
                className="d-flex flex-column gap-3"
                onSubmit={(event) => {
                  event.preventDefault();
                  setSent(true);
                }}
              >
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="support-email">Email</FieldLabel>
                    <Input id="support-email" type="email" required autoComplete="email" />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="support-note">How can we help?</FieldLabel>
                    <Textarea id="support-note" rows={4} required />
                  </Field>
                </FieldGroup>
                <Button type="submit" size="sm">
                  Send message
                </Button>
              </form>
            )}
          </div>
        </aside>
      ) : null}

      <div className={styles.launcher}>
        <Button
          type="button"
          size="lg"
          aria-expanded={open}
          aria-label={open ? "Hide support widget" : "Open support widget"}
          onClick={() => setOpen((value) => !value)}
        >
          <LifeBuoy size={18} aria-hidden="true" />
          Help
        </Button>
      </div>
    </main>
  );
}
