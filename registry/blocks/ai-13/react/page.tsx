"use client";

import { useState } from "react";
import { ThumbsDown, ThumbsUp } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Field, FieldLabel } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
} from "@/components/ui/message";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";

const reasons = [
  { id: "wrong", label: "Incorrect or outdated" },
  { id: "vague", label: "Too vague" },
  { id: "tone", label: "Wrong tone" },
  { id: "other", label: "Something else" },
];

export default function Page() {
  const [vote, setVote] = useState<"up" | "down" | null>(null);
  const [reason, setReason] = useState("wrong");
  const [detail, setDetail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto" style={{ maxWidth: "40rem" }}>
      <header className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-5">
        <div>
          <p className="small fg-3 mb-1">Quality loop</p>
          <h1 className="h3 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Rate this reply
          </h1>
        </div>
        <Badge variant="outline">AI generated</Badge>
      </header>

      <Message className="mb-5">
        <MessageAvatar>
          <Avatar size="sm">
            <AvatarFallback>AI</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>Assistant</MessageHeader>
          <Bubble variant="secondary">
            <BubbleContent>
              Use an unlayered bridge after Bootstrap, map colors onto <code>--bs-*</code>, and keep font tokens inside theme files so scoped themes can override them.
            </BubbleContent>
          </Bubble>
          <MessageFooter>
            <div className="d-flex align-items-center gap-1" role="group" aria-label="Message feedback">
              <Button
                type="button"
                size="icon-sm"
                variant={vote === "up" ? "default" : "ghost"}
                aria-pressed={vote === "up"}
                aria-label="Thumbs up"
                onClick={() => {
                  setVote("up");
                  setSubmitted(false);
                }}
              >
                <ThumbsUp size={14} aria-hidden="true" />
              </Button>
              <Button
                type="button"
                size="icon-sm"
                variant={vote === "down" ? "default" : "ghost"}
                aria-pressed={vote === "down"}
                aria-label="Thumbs down"
                onClick={() => {
                  setVote("down");
                  setSubmitted(false);
                }}
              >
                <ThumbsDown size={14} aria-hidden="true" />
              </Button>
            </div>
          </MessageFooter>
        </MessageContent>
      </Message>

      {vote === "down" && !submitted ? (
        <form
          className="border p-4 d-flex flex-column gap-4"
          style={{ borderRadius: "var(--radius)" }}
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
        >
          <div>
            <h2 className="h6 mb-1">What went wrong?</h2>
            <p className="small fg-3 mb-0">A short reason helps improve future replies.</p>
          </div>

          <RadioGroup value={reason} onValueChange={setReason} aria-label="Feedback reason">
            {reasons.map((item) => (
              <div key={item.id} className="radio-group-item d-flex align-items-center gap-3">
                <RadioGroupItem value={item.id} id={`reason-${item.id}`} />
                <Label htmlFor={`reason-${item.id}`}>{item.label}</Label>
              </div>
            ))}
          </RadioGroup>

          <Field>
            <FieldLabel htmlFor="ai-13-detail">Details (optional)</FieldLabel>
            <Textarea
              id="ai-13-detail"
              rows={3}
              value={detail}
              onChange={(event) => setDetail(event.target.value)}
              placeholder="What should the answer have covered?"
            />
          </Field>

          <div className="d-flex gap-2">
            <Button type="submit" size="sm">
              Submit feedback
            </Button>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => {
                setVote(null);
                setDetail("");
              }}
            >
              Cancel
            </Button>
          </div>
        </form>
      ) : null}

      {vote === "up" && !submitted ? (
        <p className="fg-3 mb-0" role="status">
          Thanks. Marked as helpful.
        </p>
      ) : null}

      {submitted ? (
        <p className="fg-3 mb-0" role="status">
          Feedback recorded{reason ? ` (${reasons.find((item) => item.id === reason)?.label ?? reason})` : ""}.
        </p>
      ) : null}
    </main>
  );
}
