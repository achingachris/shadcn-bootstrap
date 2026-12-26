"use client";

import { useState } from "react";
import { Check, Sparkles, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import styles from "./page.module.css";

const SUGGESTION =
  " Links expire after 14 days, and owners can revoke access in one click without affecting other briefs.";

export default function Page() {
  const [body, setBody] = useState(
    "Guest Review Links let external clients comment on a single brief without creating a workspace seat.",
  );
  const [suggestion, setSuggestion] = useState<string | null>(SUGGESTION);
  const [status, setStatus] = useState<string | null>(null);

  const accept = () => {
    if (!suggestion) return;
    setBody((prev) => prev + suggestion);
    setSuggestion(null);
    setStatus("Suggestion accepted");
  };

  const dismiss = () => {
    setSuggestion(null);
    setStatus("Suggestion dismissed");
  };

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto" style={{ maxWidth: "40rem" }}>
      <header className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-5">
        <div>
          <p className="small fg-3 mb-1">Inline assist</p>
          <h1 className="h3 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Accept or dismiss
          </h1>
        </div>
        <Badge variant="outline">AI suggestion</Badge>
      </header>

      <div className="border p-4 d-flex flex-column gap-3" style={{ borderRadius: "var(--radius)" }}>
        <Label htmlFor="ai-08-doc" className="mb-0">
          Brief body
        </Label>
        <div
          className="border-0"
          style={{ fontSize: "1.0625rem", lineHeight: 1.7, whiteSpace: "pre-wrap" }}
          aria-live="polite"
        >
          <span>{body}</span>
          {suggestion ? (
            <span className={styles.ghost}>
              <span className="visually-hidden"> Suggested continuation: </span>
              {suggestion}
            </span>
          ) : null}
        </div>

        {suggestion ? (
          <div className={styles.bar} role="group" aria-label="Suggestion actions">
            <Button type="button" size="sm" onClick={accept}>
              <Check size={14} aria-hidden="true" />
              Accept
            </Button>
            <Button type="button" size="sm" variant="outline" onClick={dismiss}>
              <X size={14} aria-hidden="true" />
              Dismiss
            </Button>
            <span className="small fg-3 d-inline-flex align-items-center gap-1 ms-1">
              <Sparkles size={12} aria-hidden="true" />
              Tab to accept in the product app
            </span>
          </div>
        ) : (
          <div className="d-flex flex-wrap align-items-center gap-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => {
                setSuggestion(SUGGESTION);
                setStatus(null);
              }}
            >
              <Sparkles size={14} aria-hidden="true" />
              Suggest again
            </Button>
            {status ? (
              <span className="small fg-3" role="status">
                {status}
              </span>
            ) : null}
          </div>
        )}

        <Textarea
          id="ai-08-doc"
          rows={5}
          value={body}
          onChange={(event) => {
            setBody(event.target.value);
            setSuggestion(null);
          }}
          aria-describedby="ai-08-help"
        />
        <p id="ai-08-help" className="small fg-3 mb-0">
          Editing the field clears the pending suggestion.
        </p>
      </div>
    </main>
  );
}
