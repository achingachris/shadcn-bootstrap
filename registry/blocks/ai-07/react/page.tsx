"use client";

import { useState } from "react";
import { ArrowUp, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const suggestions = [
  "Summarize yesterday's deploy notes",
  "Draft a polite follow-up email",
  "List open risks in the Q3 brief",
  "Explain the token bridge in plain language",
];

export default function Page() {
  const [prompt, setPrompt] = useState("");
  const [submitted, setSubmitted] = useState<string | null>(null);

  const fill = (text: string) => {
    setPrompt(text);
    setSubmitted(null);
  };

  return (
    <main className="min-vh-100 d-flex flex-column">
      <div className="flex-grow-1 d-flex align-items-center justify-content-center px-4 py-7">
        <div className="w-100 d-flex flex-column gap-5" style={{ maxWidth: "36rem" }}>
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <Sparkles size={20} aria-hidden="true" />
              </EmptyMedia>
              <EmptyTitle asChild>
                <h1>Start with a suggestion</h1>
              </EmptyTitle>
              <EmptyDescription>
                Chips fill the prompt so you can edit before sending. Nothing leaves until you press Send.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>

          <div className="d-flex flex-wrap gap-2 justify-content-center" role="group" aria-label="Prompt suggestions">
            {suggestions.map((item) => (
              <Chip key={item} variant="outline" asChild>
                <button type="button" onClick={() => fill(item)}>
                  {item}
                </button>
              </Chip>
            ))}
          </div>
        </div>
      </div>

      <div className="border-top px-4 py-3">
        <form
          className="mx-auto w-100 d-flex flex-column gap-2"
          style={{ maxWidth: "36rem" }}
          onSubmit={(event) => {
            event.preventDefault();
            const text = prompt.trim();
            if (!text) return;
            setSubmitted(text);
            setPrompt("");
          }}
        >
          <Label htmlFor="ai-07-prompt" className="mb-0">
            Prompt
          </Label>
          <div className="border bg-1 p-2 d-flex flex-column gap-2" style={{ borderRadius: "var(--radius)" }}>
            <Textarea
              id="ai-07-prompt"
              rows={3}
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              placeholder="Or write your own..."
              className="border-0 shadow-none bg-transparent"
            />
            <div className="d-flex justify-content-between align-items-center gap-2">
              <span className="small fg-3" role="status">
                {submitted ? `Sent: ${submitted}` : "Select a chip to fill"}
              </span>
              <Button type="submit" size="sm" disabled={!prompt.trim()}>
                <ArrowUp size={14} aria-hidden="true" />
                Send
              </Button>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
