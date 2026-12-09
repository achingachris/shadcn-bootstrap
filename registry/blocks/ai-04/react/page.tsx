"use client";

import { useState } from "react";
import { ArrowUp, PanelRightClose, Sparkles } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Chip } from "@/components/ui/chip";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
} from "@/components/ui/message";
import { MessageScroller, MessageScrollerContent } from "@/components/ui/message-scroller";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

import styles from "./page.module.css";

const actions = ["Tighten the lead", "Add risks section", "Rewrite for execs"];

export default function Page() {
  const [open, setOpen] = useState(true);
  const [prompt, setPrompt] = useState("");
  const [body, setBody] = useState(
    "Guest Review Links let external clients comment on a single brief without a full workspace seat. Links expire in 14 days and can be revoked instantly.",
  );
  const [replies, setReplies] = useState<{ role: "user" | "assistant"; text: string }[]>([
    {
      role: "assistant",
      text: "I can refine this brief in place. Select a section or ask for a rewrite.",
    },
  ]);

  const ask = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setReplies((prev) => [
      ...prev,
      { role: "user", text: clean },
      {
        role: "assistant",
        text: "Suggested edit: lead with the revoke path, then expiry, then the seat-free benefit. Want me to apply it to the document?",
      },
    ]);
    setPrompt("");
  };

  return (
    <div className={open ? styles.shell : undefined} style={open ? undefined : { minHeight: "100vh" }}>
      <section className="d-flex flex-column min-vh-100">
        <header className="px-4 py-3 border-bottom d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div>
            <p className="small fg-3 mb-0">Briefs / Q3 Launch</p>
            <h1 className="h4 mb-0" style={{ letterSpacing: "-0.04em" }}>
              Guest Review Links
            </h1>
          </div>
          <div className="d-flex align-items-center gap-2">
            <Badge variant="outline">Draft</Badge>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setOpen((value) => !value)}
              aria-pressed={open}
              aria-label={open ? "Hide copilot" : "Show copilot"}
            >
              <Sparkles size={14} aria-hidden="true" />
              Copilot
            </Button>
          </div>
        </header>

        <ScrollArea className="flex-grow-1" role="region" aria-label="Document" style={{ minHeight: 0 }}>
          <article className="px-4 md:px-7 py-7 mx-auto w-100" style={{ maxWidth: "40rem" }}>
            <label htmlFor="ai-04-doc" className="visually-hidden">
              Document body
            </label>
            <Textarea
              id="ai-04-doc"
              rows={14}
              value={body}
              onChange={(event) => setBody(event.target.value)}
              className="border-0 shadow-none px-0"
              style={{ fontSize: "1.0625rem", lineHeight: 1.7 }}
            />
          </article>
        </ScrollArea>
      </section>

      {open ? (
        <aside className={`${styles.panel} d-flex flex-column bg-1`}>
          <div className="px-3 py-3 d-flex align-items-center justify-content-between gap-2">
            <div>
              <p className="small fg-3 mb-0">AI assistant</p>
              <h2 className="h6 mb-0">Copilot</h2>
            </div>
            <Button type="button" variant="ghost" size="icon" aria-label="Close copilot" onClick={() => setOpen(false)}>
              <PanelRightClose size={16} aria-hidden="true" />
            </Button>
          </div>
          <Separator />
          <div className="px-3 py-3 d-flex flex-wrap gap-2">
            {actions.map((action) => (
              <Chip key={action} variant="outline" asChild>
                <button type="button" onClick={() => ask(action)}>
                  {action}
                </button>
              </Chip>
            ))}
          </div>
          <MessageScroller className="flex-grow-1" style={{ minHeight: 0 }}>
            <MessageScrollerContent className="px-3 pb-3 d-flex flex-column gap-4">
              {replies.map((message, index) =>
                message.role === "user" ? (
                  <Message key={index} align="end">
                    <MessageAvatar>
                      <Avatar size="sm">
                        <AvatarFallback>You</AvatarFallback>
                      </Avatar>
                    </MessageAvatar>
                    <MessageContent>
                      <Bubble align="end">
                        <BubbleContent>{message.text}</BubbleContent>
                      </Bubble>
                    </MessageContent>
                  </Message>
                ) : (
                  <Message key={index}>
                    <MessageAvatar>
                      <Avatar size="sm">
                        <AvatarFallback>AI</AvatarFallback>
                      </Avatar>
                    </MessageAvatar>
                    <MessageContent>
                      <MessageHeader>Copilot</MessageHeader>
                      <Bubble variant="secondary">
                        <BubbleContent>{message.text}</BubbleContent>
                      </Bubble>
                    </MessageContent>
                  </Message>
                ),
              )}
            </MessageScrollerContent>
          </MessageScroller>
          <div className="border-top p-3">
            <form
              className="d-flex flex-column gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                ask(prompt);
              }}
            >
              <label htmlFor="ai-04-prompt" className="visually-hidden">
                Ask copilot
              </label>
              <Textarea
                id="ai-04-prompt"
                rows={2}
                value={prompt}
                onChange={(event) => setPrompt(event.target.value)}
                placeholder="Ask about this document..."
              />
              <div className="d-flex justify-content-end">
                <Button type="submit" size="sm" disabled={!prompt.trim()}>
                  <ArrowUp size={14} aria-hidden="true" />
                  Ask
                </Button>
              </div>
            </form>
          </div>
        </aside>
      ) : null}
    </div>
  );
}
