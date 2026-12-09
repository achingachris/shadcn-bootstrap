"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";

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
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

import styles from "./page.module.css";

const sources = [
  {
    id: 1,
    title: "Bootstrap 6 theming guide",
    href: "https://blog.getbootstrap.com/",
    snippet: "Cascade layers and unprefixed Sass tokens in alpha.2.",
  },
  {
    id: 2,
    title: "shadcn-bootstrap bridge notes",
    href: "#",
    snippet: "Map --primary onto --bs-primary after Bootstrap loads.",
  },
  {
    id: 3,
    title: "Release checklist",
    href: "#",
    snippet: "Verify light, dark, and rtl before tagging.",
  },
];

export default function Page() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className={styles.shell}>
      <section className="d-flex flex-column min-vh-100">
        <header className="px-4 py-3 border-bottom d-flex align-items-center justify-content-between gap-3">
          <div>
            <p className="small fg-3 mb-0">Answer</p>
            <h1 className="h5 mb-0" style={{ letterSpacing: "-0.03em" }}>
              Cited reply
            </h1>
          </div>
          <Badge variant="outline">3 sources</Badge>
        </header>

        <MessageScroller className="flex-grow-1" style={{ minHeight: 0 }}>
          <MessageScrollerContent className="px-4 py-5 mx-auto w-100 d-flex flex-column gap-5" style={{ maxWidth: "40rem" }}>
            <Message align="end">
              <MessageAvatar>
                <Avatar size="sm">
                  <AvatarFallback>You</AvatarFallback>
                </Avatar>
              </MessageAvatar>
              <MessageContent>
                <Bubble align="end">
                  <BubbleContent>How should we wire shadcn tokens onto Bootstrap 6?</BubbleContent>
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
                <Bubble variant="secondary">
                  <BubbleContent>
                    Keep the bridge unlayered and load it after Bootstrap
                    <a
                      href="#source-1"
                      className={styles.cite}
                      onClick={() => setActive(1)}
                      aria-label="Source 1"
                    >
                      [1]
                    </a>
                    . Map shadcn color tokens onto `--bs-*` variables, and leave fonts out of the unlayered block
                    <a
                      href="#source-2"
                      className={styles.cite}
                      onClick={() => setActive(2)}
                      aria-label="Source 2"
                    >
                      [2]
                    </a>
                    . Finish with a light, dark, and rtl pass before release
                    <a
                      href="#source-3"
                      className={styles.cite}
                      onClick={() => setActive(3)}
                      aria-label="Source 3"
                    >
                      [3]
                    </a>
                    .
                  </BubbleContent>
                </Bubble>
                <MessageFooter>
                  <span className="fg-3">AI generated · numbered citations</span>
                </MessageFooter>
              </MessageContent>
            </Message>
          </MessageScrollerContent>
        </MessageScroller>
      </section>

      <aside className={`${styles.sources} d-flex flex-column bg-1`}>
        <div className="px-3 py-3">
          <h2 className="h6 mb-0">Sources</h2>
          <p className="small fg-3 mb-0">Jump from a number in the answer</p>
        </div>
        <Separator />
        <ScrollArea className="flex-grow-1" role="region" aria-label="Citation list" style={{ minHeight: 0 }}>
          <ol className="list-unstyled p-3 d-flex flex-column gap-3 mb-0">
            {sources.map((source) => (
              <li
                key={source.id}
                id={`source-${source.id}`}
                className="border p-3"
                style={{
                  borderRadius: "var(--radius)",
                  outline: active === source.id ? "1px solid var(--foreground)" : undefined,
                }}
              >
                <div className="d-flex align-items-start justify-content-between gap-2 mb-2">
                  <p className="mb-0 fw-medium">
                    <span className="fg-3 me-2" style={{ fontVariantNumeric: "tabular-nums" }}>
                      [{source.id}]
                    </span>
                    {source.title}
                  </p>
                  <Button type="button" variant="ghost" size="icon-sm" asChild aria-label={`Open ${source.title}`}>
                    <a href={source.href}>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </Button>
                </div>
                <p className="small fg-3 mb-0">{source.snippet}</p>
              </li>
            ))}
          </ol>
        </ScrollArea>
      </aside>
    </div>
  );
}
