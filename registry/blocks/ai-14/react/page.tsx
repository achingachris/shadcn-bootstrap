"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Pencil, RefreshCw } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
} from "@/components/ui/message";
import { MessageScroller, MessageScrollerContent } from "@/components/ui/message-scroller";
import { Textarea } from "@/components/ui/textarea";

const VERSIONS = [
  "Lead with the revoke path, then the 14-day expiry, then the seat-free benefit.",
  "External reviewers get a signed link scoped to one brief. Links expire in 14 days and can be revoked instantly.",
  "Issue a time-boxed review link. No workspace seat required. Owners revoke in one click.",
];

export default function Page() {
  const [version, setVersion] = useState(0);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(VERSIONS[0]);
  const [copied, setCopied] = useState(false);
  const [texts, setTexts] = useState(VERSIONS);
  const copyTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (copyTimer.current != null) window.clearTimeout(copyTimer.current);
    },
    [],
  );

  const current = texts[version];

  const regenerate = () => {
    setEditing(false);
    setVersion((value) => (value + 1) % texts.length);
  };

  const saveEdit = () => {
    const next = draft.trim();
    if (!next) return;
    setTexts((prev) => prev.map((item, index) => (index === version ? next : item)));
    setEditing(false);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(current);
      setCopied(true);
      if (copyTimer.current != null) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="min-vh-100 d-flex flex-column bg-body">
      <header className="px-4 py-3 border-bottom d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <p className="small fg-3 mb-0">Response controls</p>
          <h1 className="h5 mb-0" style={{ letterSpacing: "-0.03em" }}>
            Regenerate, edit, copy
          </h1>
        </div>
        <Badge variant="outline">
          Version {version + 1} of {texts.length}
        </Badge>
      </header>

      <MessageScroller className="flex-grow-1" style={{ minHeight: 0 }}>
        <MessageScrollerContent className="px-4 py-5 mx-auto w-100 d-flex flex-column gap-5" style={{ maxWidth: "42rem" }}>
          <Message align="end">
            <MessageAvatar>
              <Avatar size="sm">
                <AvatarFallback>You</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              <Bubble align="end">
                <BubbleContent>Rewrite the guest review links blurb for an exec brief.</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>

          <Message>
            <MessageAvatar>
              <Avatar size="sm">
                <AvatarFallback>AI</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              <MessageHeader>Assistant</MessageHeader>
              {editing ? (
                <div className="d-flex flex-column gap-2">
                  <label htmlFor="ai-14-edit" className="visually-hidden">
                    Edit reply
                  </label>
                  <Textarea
                    id="ai-14-edit"
                    rows={4}
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                  />
                  <div className="d-flex gap-2">
                    <Button type="button" size="sm" onClick={saveEdit}>
                      Save version
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setDraft(current);
                        setEditing(false);
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <Bubble variant="secondary">
                  <BubbleContent>{current}</BubbleContent>
                </Bubble>
              )}
              <MessageFooter>
                <div className="d-flex flex-wrap align-items-center gap-1" role="group" aria-label="Reply actions">
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => setVersion((value) => Math.max(0, value - 1))}
                    disabled={version === 0}
                    aria-label="Previous version"
                  >
                    Previous
                  </Button>
                  <span className="small fg-3 px-1" style={{ fontVariantNumeric: "tabular-nums" }}>
                    {version + 1}/{texts.length}
                  </span>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => setVersion((value) => Math.min(texts.length - 1, value + 1))}
                    disabled={version === texts.length - 1}
                    aria-label="Next version"
                  >
                    Next
                  </Button>
                  <Button type="button" size="sm" variant="ghost" onClick={regenerate}>
                    <RefreshCw size={14} aria-hidden="true" />
                    Regenerate
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setDraft(current);
                      setEditing(true);
                    }}
                  >
                    <Pencil size={14} aria-hidden="true" />
                    Edit
                  </Button>
                  <Button type="button" size="sm" variant="ghost" onClick={copy}>
                    {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                    {copied ? "Copied" : "Copy"}
                  </Button>
                </div>
              </MessageFooter>
            </MessageContent>
          </Message>
        </MessageScrollerContent>
      </MessageScroller>
    </main>
  );
}
