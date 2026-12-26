"use client";

import { useState } from "react";
import { ArrowUp, Sparkles } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
} from "@/components/ui/message";
import { MessageScroller, MessageScrollerContent } from "@/components/ui/message-scroller";
import { Textarea } from "@/components/ui/textarea";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
};

export default function Page() {
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const send = () => {
    const text = prompt.trim();
    if (!text) return;
    const user: ChatMessage = { id: `u-${Date.now()}`, role: "user", text };
    const assistant: ChatMessage = {
      id: `a-${Date.now()}`,
      role: "assistant",
      text: "I can help with that. Share more context or attach a file when you are ready.",
    };
    setMessages((prev) => [...prev, user, assistant]);
    setPrompt("");
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== "Enter" || event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) return;
    event.preventDefault();
    if (event.nativeEvent.isComposing || event.keyCode === 229) return;
    if (!event.repeat) send();
  };

  return (
    <main className="min-vh-100 d-flex flex-column bg-body">
      <header className="px-4 py-3 border-bottom d-flex align-items-center justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-0">Assistant</p>
          <h1 className="h5 mb-0" style={{ letterSpacing: "-0.03em" }}>
            Northwind Copilot
          </h1>
        </div>
        <span className="small fg-3">AI generated replies</span>
      </header>

      <MessageScroller className="flex-grow-1" style={{ minHeight: 0 }}>
        <MessageScrollerContent className="px-4 py-5 mx-auto w-100 d-flex flex-column gap-5" style={{ maxWidth: "42rem" }}>
          {messages.length === 0 ? (
            <Empty className="my-auto py-11">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <Sparkles size={20} aria-hidden="true" />
                </EmptyMedia>
                <EmptyTitle>Ask anything about your workspace</EmptyTitle>
                <EmptyDescription>
                  Draft briefs, summarize threads, or check release notes. Replies are labeled as AI generated.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setPrompt("Summarize open briefs for this week")}
                >
                  Try a prompt
                </Button>
              </EmptyContent>
            </Empty>
          ) : (
            messages.map((message) =>
              message.role === "user" ? (
                <Message key={message.id} align="end">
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
                <Message key={message.id}>
                  <MessageAvatar>
                    <Avatar size="sm">
                      <AvatarFallback>AI</AvatarFallback>
                    </Avatar>
                  </MessageAvatar>
                  <MessageContent>
                    <MessageHeader>Northwind Copilot</MessageHeader>
                    <Bubble variant="secondary">
                      <BubbleContent>{message.text}</BubbleContent>
                    </Bubble>
                    <MessageFooter>
                      <span className="fg-3">AI generated</span>
                    </MessageFooter>
                  </MessageContent>
                </Message>
              ),
            )
          )}
        </MessageScrollerContent>
      </MessageScroller>

      <div className="border-top px-4 py-3">
        <form
          className="mx-auto w-100 d-flex flex-column gap-2"
          style={{ maxWidth: "42rem" }}
          onSubmit={(event) => {
            event.preventDefault();
            send();
          }}
        >
          <label htmlFor="ai-01-prompt" className="visually-hidden">
            Message
          </label>
          <div className="border bg-1 p-2 d-flex flex-column gap-2" style={{ borderRadius: "var(--radius)" }}>
            <Textarea
              id="ai-01-prompt"
              rows={3}
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Message Northwind Copilot..."
              className="border-0 shadow-none bg-transparent"
            />
            <div className="d-flex justify-content-end">
              <Button type="submit" size="sm" disabled={!prompt.trim()} aria-label="Send message">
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
