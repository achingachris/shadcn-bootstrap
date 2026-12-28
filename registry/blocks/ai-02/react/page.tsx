"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, Square } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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

import styles from "./page.module.css";

const FULL_REPLY =
  "Streaming keeps the wait short. Tokens arrive in order so you can read while the model finishes, then stop any time.";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  streaming?: boolean;
};

export default function Page() {
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "seed-user",
      role: "user",
      text: "Why stream replies instead of waiting for the full answer?",
    },
  ]);
  const [streaming, setStreaming] = useState(false);
  const timerRef = useRef<number | null>(null);
  const indexRef = useRef(0);

  const clearTimer = () => {
    if (timerRef.current != null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => () => clearTimer(), []);

  const stop = () => {
    clearTimer();
    setStreaming(false);
    setMessages((prev) =>
      prev.map((message) => (message.streaming ? { ...message, streaming: false } : message)),
    );
  };

  const startStream = (assistantId: string) => {
    clearTimer();
    indexRef.current = 0;
    setStreaming(true);
    timerRef.current = window.setInterval(() => {
      indexRef.current += 1;
      const next = FULL_REPLY.slice(0, indexRef.current);
      setMessages((prev) =>
        prev.map((message) =>
          message.id === assistantId ? { ...message, text: next, streaming: true } : message,
        ),
      );
      if (indexRef.current >= FULL_REPLY.length) {
        clearTimer();
        setStreaming(false);
        setMessages((prev) =>
          prev.map((message) =>
            message.id === assistantId ? { ...message, text: FULL_REPLY, streaming: false } : message,
          ),
        );
      }
    }, 28);
  };

  const send = () => {
    const text = prompt.trim();
    if (!text || streaming) return;
    const assistantId = `a-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text },
      { id: assistantId, role: "assistant", text: "", streaming: true },
    ]);
    setPrompt("");
    startStream(assistantId);
  };

  useEffect(() => {
    const assistantId = "seed-assistant";
    setMessages((prev) => {
      if (prev.some((message) => message.id === assistantId)) return prev;
      return [...prev, { id: assistantId, role: "assistant", text: "", streaming: true }];
    });
    startStream(assistantId);
    return () => clearTimer();
  }, []);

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
          <p className="fg-3 small mb-0">Live reply</p>
          <h1 className="h5 mb-0" style={{ letterSpacing: "-0.03em" }}>
            Streaming chat
          </h1>
        </div>
        {streaming ? (
          <Button type="button" variant="outline" size="sm" onClick={stop}>
            <Square size={12} aria-hidden="true" />
            Stop
          </Button>
        ) : (
          <span className="small fg-3">AI generated</span>
        )}
      </header>

      <MessageScroller className="flex-grow-1" style={{ minHeight: 0 }} aria-busy={streaming || undefined}>
        <MessageScrollerContent className="px-4 py-5 mx-auto w-100 d-flex flex-column gap-5" style={{ maxWidth: "42rem" }}>
          {messages.map((message) =>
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
                  <MessageHeader>Assistant</MessageHeader>
                  <Bubble variant="secondary">
                    <BubbleContent aria-live="polite">
                      {message.text}
                      {message.streaming ? <span className={styles.caret} aria-hidden="true" /> : null}
                    </BubbleContent>
                  </Bubble>
                  <MessageFooter>
                    <span className="fg-3">{message.streaming ? "Generating..." : "AI generated"}</span>
                  </MessageFooter>
                </MessageContent>
              </Message>
            ),
          )}
        </MessageScrollerContent>
      </MessageScroller>

      <div className="border-top px-4 py-3">
        <form
          className="mx-auto w-100"
          style={{ maxWidth: "42rem" }}
          onSubmit={(event) => {
            event.preventDefault();
            send();
          }}
        >
          <label htmlFor="ai-02-prompt" className="visually-hidden">
            Message
          </label>
          <div className="border bg-1 p-2 d-flex flex-column gap-2" style={{ borderRadius: "var(--radius)" }}>
            <Textarea
              id="ai-02-prompt"
              rows={2}
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Ask a follow-up..."
              disabled={streaming}
              className="border-0 shadow-none bg-transparent"
            />
            <div className="d-flex justify-content-between align-items-center gap-2">
              <span className="small fg-3">{streaming ? "Press Stop to cancel" : "Enter to send"}</span>
              {streaming ? (
                <Button type="button" variant="outline" size="sm" onClick={stop} aria-label="Stop generating">
                  <Square size={12} aria-hidden="true" />
                  Stop
                </Button>
              ) : (
                <Button type="submit" size="sm" disabled={!prompt.trim()} aria-label="Send message">
                  <ArrowUp size={14} aria-hidden="true" />
                  Send
                </Button>
              )}
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
