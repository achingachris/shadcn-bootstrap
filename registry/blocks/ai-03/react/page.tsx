"use client";

import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Input } from "@/components/ui/input";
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
import { cn } from "@/lib/utils";

import styles from "./page.module.css";

type Conversation = {
  id: string;
  title: string;
  preview: string;
  dateGroup: "Today" | "Yesterday" | "Last 7 days";
  messages: { role: "user" | "assistant"; text: string }[];
};

const conversations: Conversation[] = [
  {
    id: "c1",
    title: "Release notes draft",
    preview: "Tighten the alpha.2 section",
    dateGroup: "Today",
    messages: [
      { role: "user", text: "Draft release notes for Bootstrap alpha.2 token changes." },
      {
        role: "assistant",
        text: "Lead with the color token rename, then call out the form control class map. Keep each bullet under two lines.",
      },
    ],
  },
  {
    id: "c2",
    title: "Sidebar density",
    preview: "Compact vs comfortable",
    dateGroup: "Today",
    messages: [
      { role: "user", text: "Compare compact and comfortable density for the history list." },
      {
        role: "assistant",
        text: "Compact fits twelve rows above the fold. Comfortable wins when titles wrap past one line.",
      },
    ],
  },
  {
    id: "c3",
    title: "Citation style",
    preview: "Numbered footnotes",
    dateGroup: "Yesterday",
    messages: [
      { role: "user", text: "Should citations be inline or in a side panel?" },
      {
        role: "assistant",
        text: "Use superscript numbers in the answer and keep the source list in a side panel for scanning.",
      },
    ],
  },
  {
    id: "c4",
    title: "Model routing",
    preview: "Fast vs deep agents",
    dateGroup: "Last 7 days",
    messages: [
      { role: "user", text: "When should we route to the deep research agent?" },
      {
        role: "assistant",
        text: "Route when the prompt asks for multi-source synthesis or more than three tool calls.",
      },
    ],
  },
];

export default function Page() {
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState("c1");
  const [draft, setDraft] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return conversations;
    return conversations.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.preview.toLowerCase().includes(q) ||
        item.messages.some((message) => message.text.toLowerCase().includes(q)),
    );
  }, [query]);

  const groups = ["Today", "Yesterday", "Last 7 days"] as const;
  const active = conversations.find((item) => item.id === activeId) ?? conversations[0];

  return (
    <div className={styles.shell}>
      <aside className={`${styles.sidebar} d-flex flex-column bg-1`}>
        <div className="p-3 d-flex flex-column gap-3">
          <div className="d-flex align-items-center justify-content-between gap-2">
            <h1 className="h6 mb-0" style={{ letterSpacing: "-0.03em" }}>
              History
            </h1>
            <Button type="button" size="sm" variant="outline" aria-label="New chat">
              <Plus size={14} aria-hidden="true" />
              New
            </Button>
          </div>
          <div className="position-relative">
            <Search
              size={14}
              aria-hidden="true"
              className="fg-3 position-absolute"
              style={{ insetInlineStart: "0.75rem", top: "50%", transform: "translateY(-50%)" }}
            />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search conversations"
              aria-label="Search conversations"
              className="ps-7"
            />
          </div>
        </div>
        <Separator />
        <ScrollArea className="flex-grow-1" role="region" aria-label="Conversation list" style={{ minHeight: 0 }}>
          <div className="p-2 d-flex flex-column gap-3">
            {groups.map((group) => {
              const items = filtered.filter((item) => item.dateGroup === group);
              if (!items.length) return null;
              return (
                <div key={group} className="d-flex flex-column gap-1">
                  <p className="small fg-3 px-2 mb-1 text-uppercase" style={{ letterSpacing: "0.06em" }}>
                    {group}
                  </p>
                  {items.map((item) => (
                    <Button
                      key={item.id}
                      type="button"
                      variant="ghost"
                      className={cn("text-start w-100 px-2 py-2", activeId === item.id && styles.active)}
                      style={{ borderRadius: "var(--radius)" }}
                      onClick={() => setActiveId(item.id)}
                      aria-current={activeId === item.id ? "true" : undefined}
                    >
                      <span className="d-block fw-medium text-truncate">{item.title}</span>
                      <span className="d-block small fg-3 text-truncate">{item.preview}</span>
                    </Button>
                  ))}
                </div>
              );
            })}
            {!filtered.length ? (
              <p className="small fg-3 px-2 mb-0" role="status">
                No conversations match "{query}".
              </p>
            ) : null}
          </div>
        </ScrollArea>
      </aside>

      <main className="d-flex flex-column min-vh-100" style={{ minHeight: 0 }}>
        <header className="px-4 py-3 border-bottom d-flex align-items-center justify-content-between gap-3">
          <div>
            <h2 className="h5 mb-0" style={{ letterSpacing: "-0.03em" }}>
              {active.title}
            </h2>
            <p className="small fg-3 mb-0">AI chat · {active.dateGroup}</p>
          </div>
          <Badge variant="outline">{filtered.length} shown</Badge>
        </header>

        <MessageScroller className="flex-grow-1" style={{ minHeight: 0 }}>
          <MessageScrollerContent className="px-4 py-5 d-flex flex-column gap-5" style={{ maxWidth: "42rem", marginInline: "auto", width: "100%" }}>
            {active.messages.map((message, index) =>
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
                    <MessageHeader>Assistant</MessageHeader>
                    <Bubble variant="secondary">
                      <BubbleContent>{message.text}</BubbleContent>
                    </Bubble>
                  </MessageContent>
                </Message>
              ),
            )}
          </MessageScrollerContent>
        </MessageScroller>

        <div className="border-top px-4 py-3">
          <label htmlFor="ai-03-prompt" className="visually-hidden">
            Continue conversation
          </label>
          <Textarea
            id="ai-03-prompt"
            rows={2}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Continue this thread..."
          />
        </div>
      </main>
    </div>
  );
}
