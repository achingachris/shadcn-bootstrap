"use client";

import { useState } from "react";
import { MessageSquarePlus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";

import styles from "./page.module.css";

const categories = ["Bug", "Idea", "Question"] as const;

export default function Page() {
  const [category, setCategory] = useState<(typeof categories)[number]>("Idea");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <main className="min-vh-100 px-7 py-9">
      <div className="mx-auto" style={{ maxWidth: "40rem" }}>
        <p className="fg-3 small mb-2">App · Billing</p>
        <h1 className="h3 mb-2" style={{ letterSpacing: "-0.03em" }}>
          Invoices
        </h1>
        <p className="fg-3 mb-5">Page backdrop for the floating feedback widget in the corner.</p>
        <div className="border rounded-3 p-5">
          <p className="mb-1 fw-medium">March 2026</p>
          <p className="fg-3 small mb-0">$420.00 · Paid · Team plan</p>
        </div>
        {sent ? <p className="small mt-4 mb-0">Thanks. We read every note within two business days.</p> : null}
      </div>

      <div className={styles.fab}>
        <Popover id="overlay-19-feedback">
          <PopoverTrigger asChild>
            <Button aria-label="Send feedback">
              <MessageSquarePlus size={15} aria-hidden="true" />
              Feedback
            </Button>
          </PopoverTrigger>
          <PopoverContent side="top" align="end" style={{ width: "18rem" }}>
            <PopoverHeader>
              <PopoverTitle>Send feedback</PopoverTitle>
              <PopoverDescription>Pick a category, then tell us what happened.</PopoverDescription>
            </PopoverHeader>
            <form
              className="d-flex flex-column gap-3"
              onSubmit={(event) => {
                event.preventDefault();
                if (!message.trim()) return;
                setSent(true);
                setMessage("");
                const popover = document.getElementById("overlay-19-feedback");
                if (popover && "hidePopover" in popover) {
                  (popover as HTMLElement & { hidePopover: () => void }).hidePopover();
                }
              }}
            >
              <Field>
                <FieldLabel>Category</FieldLabel>
                <div className="d-flex flex-wrap gap-2" role="group" aria-label="Category">
                  {categories.map((item) => (
                    <Button
                      key={item}
                      type="button"
                      size="sm"
                      variant={category === item ? "default" : "outline"}
                      aria-pressed={category === item}
                      onClick={() => setCategory(item)}
                    >
                      {item}
                    </Button>
                  ))}
                </div>
              </Field>
              <Field>
                <FieldLabel htmlFor="feedback-message">Message</FieldLabel>
                <Textarea
                  id="feedback-message"
                  rows={4}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="What should we improve?"
                  required
                />
              </Field>
              <Button type="submit" size="sm">
                Send
              </Button>
            </form>
          </PopoverContent>
        </Popover>
      </div>
    </main>
  );
}
