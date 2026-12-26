"use client";

import { useState } from "react";
import { CheckCircle2, LoaderCircle, Search, Terminal, Wrench } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
} from "@/components/ui/message";
import { MessageScroller, MessageScrollerContent } from "@/components/ui/message-scroller";
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace";

export default function Page() {
  const [expanded, setExpanded] = useState(true);

  return (
    <main className="min-vh-100 d-flex flex-column bg-body">
      <header className="px-4 py-3 border-bottom d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <p className="small fg-3 mb-0">Agent turn</p>
          <h1 className="h5 mb-0" style={{ letterSpacing: "-0.03em" }}>
            Tool call and reasoning trace
          </h1>
        </div>
        <Badge variant="outline">AI generated</Badge>
      </header>

      <MessageScroller className="flex-grow-1" style={{ minHeight: 0 }}>
        <MessageScrollerContent className="px-4 py-5 mx-auto w-100 d-flex flex-column gap-5" style={{ maxWidth: "44rem" }}>
          <Message align="end">
            <MessageAvatar>
              <Avatar size="sm">
                <AvatarFallback>You</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent>
              <Bubble align="end">
                <BubbleContent>Why did last night&apos;s deploy fail the cache step?</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>

          <Message>
            <MessageAvatar>
              <Avatar size="sm">
                <AvatarFallback>AI</AvatarFallback>
              </Avatar>
            </MessageAvatar>
            <MessageContent className="d-flex flex-column gap-3">
              <MessageHeader>Scholar agent</MessageHeader>

              <div className="border p-3" style={{ borderRadius: "var(--radius)" }}>
                <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
                  <p className="small fw-medium mb-0">Reasoning and tools</p>
                  <Button type="button" size="sm" variant="ghost" onClick={() => setExpanded((v) => !v)}>
                    {expanded ? "Collapse" : "Expand"}
                  </Button>
                </div>

                {expanded ? (
                  <Trace>
                    <TraceLine>
                      <TraceIcon>
                        <Search size={14} />
                      </TraceIcon>
                      <TraceTitle>Searched deploy logs for cache miss</TraceTitle>
                      <TraceDescription>12 hits</TraceDescription>
                    </TraceLine>

                    <TraceCollapsible defaultOpen>
                      <TraceCollapsibleTrigger>
                        <TraceLine>
                          <TraceIcon>
                            <Terminal size={14} />
                          </TraceIcon>
                          <TraceTitle>Ran <code>pnpm build --filter docs</code></TraceTitle>
                          <TraceDescription>14s</TraceDescription>
                        </TraceLine>
                      </TraceCollapsibleTrigger>
                      <TraceCollapsibleContent>
                        <pre dir="ltr" className="mb-0 font-monospace small p-2 bg-1 border" style={{ borderRadius: "var(--radius)" }}>
{`$ pnpm build --filter docs
error: cache key mismatch for docs:dist
hint: clear .turbo and retry`}
                        </pre>
                      </TraceCollapsibleContent>
                    </TraceCollapsible>

                    <TraceLine status="running">
                      <TraceIcon>
                        <LoaderCircle size={14} />
                      </TraceIcon>
                      <TraceTitle>Comparing cache keys across the last six deploys</TraceTitle>
                    </TraceLine>

                    <TraceCollapsible>
                      <TraceCollapsibleTrigger>
                        <TraceLine>
                          <TraceIcon>
                            <Wrench size={14} />
                          </TraceIcon>
                          <TraceTitle>Called get_env_diff</TraceTitle>
                          <TraceDescription>pending</TraceDescription>
                        </TraceLine>
                      </TraceCollapsibleTrigger>
                      <TraceCollapsibleContent>
                        <p className="small fg-3 mb-0">Waiting for tool output.</p>
                      </TraceCollapsibleContent>
                    </TraceCollapsible>

                    <TraceLine>
                      <TraceIcon>
                        <CheckCircle2 size={14} />
                      </TraceIcon>
                      <TraceTitle>Drafted root cause summary</TraceTitle>
                    </TraceLine>
                  </Trace>
                ) : (
                  <p className="small fg-3 mb-0">3 completed steps · 1 running</p>
                )}
              </div>

              <Bubble variant="secondary">
                <BubbleContent>
                  The cache key for <code>docs:dist</code> changed after the theme token rename, but the remote cache still served the previous key. Clear <code>.turbo</code> or bump the cache namespace, then redeploy.
                </BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
        </MessageScrollerContent>
      </MessageScroller>
    </main>
  );
}
