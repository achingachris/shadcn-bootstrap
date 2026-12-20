import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideArrowUp, LucideSparkles } from "@lucide/angular";

import { SbAvatarImports } from "@/components/ui/avatar";
import { SbButton } from "@/components/ui/button";
import { SbBubbleImports } from "@/components/ui/bubble";
import { SbEmptyImports } from "@/components/ui/empty";
import { SbMessageImports } from "@/components/ui/message";
import { SbMessageScrollerImports } from "@/components/ui/message-scroller";
import { SbTextarea } from "@/components/ui/textarea";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
};

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-chat-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideArrowUp,
    LucideSparkles,
    SbAvatarImports,
    SbButton,
    SbBubbleImports,
    SbEmptyImports,
    SbMessageImports,
    SbMessageScrollerImports,
    SbTextarea,
  ],
  host: { class: "d-contents" },
  template: `
    <div class="min-vh-100 d-flex flex-column bg-body">
      <header class="px-4 py-3 border-bottom d-flex align-items-center justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-0">Assistant</p>
          <h1 class="h5 mb-0" style="letter-spacing: -0.03em">Northwind Copilot</h1>
        </div>
        <span class="small fg-3">AI generated replies</span>
      </header>

      <sb-message-scroller class="flex-grow-1" style="min-height: 0">
        <sb-message-scroller-content class="px-4 py-5 mx-auto w-100 d-flex flex-column gap-5" style="max-width: 42rem">
          @if (messages().length === 0) {
            <sb-empty class="my-auto py-11">
              <sb-empty-header>
                <sb-empty-media variant="icon">
                  <svg lucideSparkles [size]="20" aria-hidden="true"></svg>
                </sb-empty-media>
                <sb-empty-title>Ask anything about your workspace</sb-empty-title>
                <sb-empty-description>
                  Draft briefs, summarize threads, or check release notes. Replies are labeled as AI generated.
                </sb-empty-description>
              </sb-empty-header>
              <sb-empty-content>
                <button sbButton type="button" variant="outline" size="sm" (click)="prompt.set('Summarize open briefs for this week')">
                  Try a prompt
                </button>
              </sb-empty-content>
            </sb-empty>
          } @else {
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
                    <sb-message-header>Northwind Copilot</sb-message-header>
                    <sb-bubble variant="secondary">
                      <sb-bubble-content>{{ message.text }}</sb-bubble-content>
                    </sb-bubble>
                    <sb-message-footer>
                      <span class="fg-3">AI generated</span>
                    </sb-message-footer>
                  </sb-message-content>
                </sb-message>
              }
            }
          }
        </sb-message-scroller-content>
      </sb-message-scroller>

      <div class="border-top px-4 py-3">
        <form class="mx-auto w-100 d-flex flex-column gap-2" style="max-width: 42rem" (submit)="onSubmit($event)">
          <label for="ai-01-prompt" class="visually-hidden">Message</label>
          <div class="border bg-1 p-2 d-flex flex-column gap-2" style="border-radius: var(--radius)">
            <textarea
              sbTextarea
              id="ai-01-prompt"
              rows="3"
              [value]="prompt()"
              (input)="onInput($event)"
              (keydown)="onKeyDown($event)"
              placeholder="Message Northwind Copilot..."
              class="border-0 shadow-none bg-transparent"
            ></textarea>
            <div class="d-flex justify-content-end">
              <button sbButton type="submit" size="sm" [disabled]="!prompt().trim()" aria-label="Send message">
                <svg lucideArrowUp [size]="14" aria-hidden="true"></svg>
                Send
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  `,
})
export class ChatPage {
  protected readonly prompt = signal("");
  protected readonly messages = signal<ChatMessage[]>([]);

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

  private send() {
    const text = this.prompt().trim();
    if (!text) return;
    const user: ChatMessage = { id: `u-${Date.now()}`, role: "user", text };
    const assistant: ChatMessage = {
      id: `a-${Date.now()}`,
      role: "assistant",
      text: "I can help with that. Share more context or attach a file when you are ready.",
    };
    this.messages.update((prev) => [...prev, user, assistant]);
    this.prompt.set("");
  }
}
