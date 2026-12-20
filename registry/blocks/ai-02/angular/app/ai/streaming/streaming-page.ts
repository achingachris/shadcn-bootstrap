import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, signal } from "@angular/core";
import { LucideArrowUp, LucideSquare } from "@lucide/angular";

import { SbAvatarImports } from "@/components/ui/avatar";
import { SbButton } from "@/components/ui/button";
import { SbBubbleImports } from "@/components/ui/bubble";
import { SbMessageImports } from "@/components/ui/message";
import { SbMessageScrollerImports } from "@/components/ui/message-scroller";
import { SbTextarea } from "@/components/ui/textarea";

const FULL_REPLY =
  "Streaming keeps the wait short. Tokens arrive in order so you can read while the model finishes, then stop any time.";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  streaming?: boolean;
};

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-streaming-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideArrowUp,
    LucideSquare,
    SbAvatarImports,
    SbButton,
    SbBubbleImports,
    SbMessageImports,
    SbMessageScrollerImports,
    SbTextarea,
  ],
  host: { class: "d-contents" },
  template: `
    <div class="min-vh-100 d-flex flex-column bg-body">
      <header class="px-4 py-3 border-bottom d-flex align-items-center justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-0">Live reply</p>
          <h1 class="h5 mb-0" style="letter-spacing: -0.03em">Streaming chat</h1>
        </div>
        @if (streaming()) {
          <button sbButton type="button" variant="outline" size="sm" (click)="stop()">
            <svg lucideSquare [size]="12" aria-hidden="true"></svg>
            Stop
          </button>
        } @else {
          <span class="small fg-3">AI generated</span>
        }
      </header>

      <sb-message-scroller class="flex-grow-1" style="min-height: 0" [attr.aria-busy]="streaming() ? 'true' : null">
        <sb-message-scroller-content class="px-4 py-5 mx-auto w-100 d-flex flex-column gap-5" style="max-width: 42rem">
          @for (message of messages(); track message.id) {
            @if (message.role === "user") {
              <sb-message align="end">
                <sb-message-avatar>
                  <sb-avatar size="sm">
                    <sb-avatar-fallback>You</sb-avatar-fallback>
                  </sb-avatar>
                </sb-message-avatar>
                <sb-message-content>
                  <sb-bubble align="end">
                    <sb-bubble-content>{{ message.text }}</sb-bubble-content>
                  </sb-bubble>
                </sb-message-content>
              </sb-message>
            } @else {
              <sb-message>
                <sb-message-avatar>
                  <sb-avatar size="sm">
                    <sb-avatar-fallback>AI</sb-avatar-fallback>
                  </sb-avatar>
                </sb-message-avatar>
                <sb-message-content>
                  <sb-message-header>Assistant</sb-message-header>
                  <sb-bubble variant="secondary">
                    <sb-bubble-content aria-live="polite">{{ message.text }}@if (message.streaming) {<span class="caret" aria-hidden="true"></span>}</sb-bubble-content>
                  </sb-bubble>
                  <sb-message-footer>
                    <span class="fg-3">{{ message.streaming ? "Generating..." : "AI generated" }}</span>
                  </sb-message-footer>
                </sb-message-content>
              </sb-message>
            }
          }
        </sb-message-scroller-content>
      </sb-message-scroller>

      <div class="border-top px-4 py-3">
        <form class="mx-auto w-100" style="max-width: 42rem" (submit)="onSubmit($event)">
          <label for="ai-02-prompt" class="visually-hidden">Message</label>
          <div class="border bg-1 p-2 d-flex flex-column gap-2" style="border-radius: var(--radius)">
            <textarea
              sbTextarea
              id="ai-02-prompt"
              rows="2"
              [value]="prompt()"
              (input)="onInput($event)"
              (keydown)="onKeyDown($event)"
              placeholder="Ask a follow-up..."
              [disabled]="streaming()"
              class="border-0 shadow-none bg-transparent"
            ></textarea>
            <div class="d-flex justify-content-between align-items-center gap-2">
              <span class="small fg-3">{{ streaming() ? "Press Stop to cancel" : "Enter to send" }}</span>
              @if (streaming()) {
                <button sbButton type="button" variant="outline" size="sm" (click)="stop()" aria-label="Stop generating">
                  <svg lucideSquare [size]="12" aria-hidden="true"></svg>
                  Stop
                </button>
              } @else {
                <button sbButton type="submit" size="sm" [disabled]="!prompt().trim()" aria-label="Send message">
                  <svg lucideArrowUp [size]="14" aria-hidden="true"></svg>
                  Send
                </button>
              }
            </div>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: `
    @layer custom {
      .caret {
        display: inline-block;
        width: 0.45ch;
        height: 1.1em;
        margin-inline-start: 0.1ch;
        vertical-align: text-bottom;
        background: currentColor;
        animation: ai02-blink 1s steps(1, end) infinite;
      }

      @media (prefers-reduced-motion: reduce) {
        .caret {
          animation: none;
          opacity: 0.7;
        }
      }
    }

    @keyframes ai02-blink {
      50% {
        opacity: 0;
      }
    }
  `,
})
export class StreamingPage {
  protected readonly prompt = signal("");
  protected readonly messages = signal<ChatMessage[]>([
    {
      id: "seed-user",
      role: "user",
      text: "Why stream replies instead of waiting for the full answer?",
    },
  ]);
  protected readonly streaming = signal(false);
  private timer: number | null = null;
  private index = 0;

  constructor() {
    // Streams the seeded reply once the page is in the browser, as React's effect does.
    afterNextRender(() => {
      const assistantId = "seed-assistant";
      if (!this.messages().some((message) => message.id === assistantId)) {
        this.messages.update((prev) => [...prev, { id: assistantId, role: "assistant", text: "", streaming: true }]);
      }
      this.startStream(assistantId);
    });
    inject(DestroyRef).onDestroy(() => this.clearTimer());
  }

  protected stop() {
    this.clearTimer();
    this.streaming.set(false);
    this.messages.update((prev) =>
      prev.map((message) => (message.streaming ? { ...message, streaming: false } : message)),
    );
  }

  protected onInput(event: Event) {
    this.prompt.set((event.target as HTMLTextAreaElement).value);
  }

  protected onSubmit(event: Event) {
    event.preventDefault();
    this.send();
  }

  protected onKeyDown(event: KeyboardEvent) {
    if (event.key !== "Enter" || event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) return;
    event.preventDefault();
    if (event.isComposing || event.keyCode === 229) return;
    if (!event.repeat) this.send();
  }

  private clearTimer() {
    if (this.timer != null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
  }

  private startStream(assistantId: string) {
    this.clearTimer();
    this.index = 0;
    this.streaming.set(true);
    this.timer = window.setInterval(() => {
      this.index += 1;
      const next = FULL_REPLY.slice(0, this.index);
      this.messages.update((prev) =>
        prev.map((message) => (message.id === assistantId ? { ...message, text: next, streaming: true } : message)),
      );
      if (this.index >= FULL_REPLY.length) {
        this.clearTimer();
        this.streaming.set(false);
        this.messages.update((prev) =>
          prev.map((message) =>
            message.id === assistantId ? { ...message, text: FULL_REPLY, streaming: false } : message,
          ),
        );
      }
    }, 28);
  }

  private send() {
    const text = this.prompt().trim();
    if (!text || this.streaming()) return;
    const assistantId = `a-${Date.now()}`;
    this.messages.update((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text },
      { id: assistantId, role: "assistant", text: "", streaming: true },
    ]);
    this.prompt.set("");
    this.startStream(assistantId);
  }
}
