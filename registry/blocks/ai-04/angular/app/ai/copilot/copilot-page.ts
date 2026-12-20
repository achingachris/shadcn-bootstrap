import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideArrowUp, LucidePanelRightClose, LucideSparkles } from "@lucide/angular";

import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbBubbleImports } from "@/components/ui/bubble";
import { SbChipImports } from "@/components/ui/chip";
import { SbMessageImports } from "@/components/ui/message";
import { SbMessageScrollerImports } from "@/components/ui/message-scroller";
import { SbScrollAreaImports } from "@/components/ui/scroll-area";
import { SbSeparator } from "@/components/ui/separator";
import { SbTextarea } from "@/components/ui/textarea";

type Reply = { role: "user" | "assistant"; text: string };

const actions = ["Tighten the lead", "Add risks section", "Rewrite for execs"];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-copilot-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideArrowUp,
    LucidePanelRightClose,
    LucideSparkles,
    SbAvatarImports,
    SbBadge,
    SbButton,
    SbBubbleImports,
    SbChipImports,
    SbMessageImports,
    SbMessageScrollerImports,
    SbScrollAreaImports,
    SbSeparator,
    SbTextarea,
  ],
  host: { class: "d-contents" },
  template: `
    <div [class.shell]="open()" [style.min-height]="open() ? null : '100vh'">
      <section class="d-flex flex-column min-vh-100">
        <header class="px-4 py-3 border-bottom d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div>
            <p class="small fg-3 mb-0">Briefs / Q3 Launch</p>
            <h1 class="h4 mb-0" style="letter-spacing: -0.04em">Guest Review Links</h1>
          </div>
          <div class="d-flex align-items-center gap-2">
            <span sbBadge variant="outline">Draft</span>
            <button
              sbButton
              type="button"
              variant="outline"
              size="sm"
              [attr.aria-pressed]="open()"
              [attr.aria-label]="open() ? 'Hide copilot' : 'Show copilot'"
              (click)="open.set(!open())"
            >
              <svg lucideSparkles [size]="14" aria-hidden="true"></svg>
              Copilot
            </button>
          </div>
        </header>

        <sb-scroll-area class="flex-grow-1" role="region" aria-label="Document" style="min-height: 0">
          <article class="px-4 md:px-7 py-7 mx-auto w-100" style="max-width: 40rem">
            <label for="ai-04-doc" class="visually-hidden">Document body</label>
            <textarea
              sbTextarea
              id="ai-04-doc"
              rows="14"
              class="border-0 shadow-none px-0"
              style="font-size: 1.0625rem; line-height: 1.7"
              [value]="body()"
              (input)="body.set(valueOf($event))"
            ></textarea>
          </article>
        </sb-scroll-area>
      </section>

      @if (open()) {
        <aside class="panel d-flex flex-column bg-1">
          <div class="px-3 py-3 d-flex align-items-center justify-content-between gap-2">
            <div>
              <p class="small fg-3 mb-0">AI assistant</p>
              <h2 class="h6 mb-0">Copilot</h2>
            </div>
            <button sbButton type="button" variant="ghost" size="icon" aria-label="Close copilot" (click)="open.set(false)">
              <svg lucidePanelRightClose [size]="16" aria-hidden="true"></svg>
            </button>
          </div>
          <sb-separator />
          <div class="px-3 py-3 d-flex flex-wrap gap-2">
            @for (action of actions; track action) {
              <button sbChip variant="outline" type="button" (click)="ask(action)">{{ action }}</button>
            }
          </div>
          <sb-message-scroller class="flex-grow-1" style="min-height: 0">
            <sb-message-scroller-content class="px-3 pb-3 d-flex flex-column gap-4">
              @for (message of replies(); track $index) {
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
                      <sb-message-header>Copilot</sb-message-header>
                      <sb-bubble variant="secondary">
                        <sb-bubble-content>{{ message.text }}</sb-bubble-content>
                      </sb-bubble>
                    </sb-message-content>
                  </sb-message>
                }
              }
            </sb-message-scroller-content>
          </sb-message-scroller>
          <div class="border-top p-3">
            <form class="d-flex flex-column gap-2" (submit)="$event.preventDefault(); ask(prompt())">
              <label for="ai-04-prompt" class="visually-hidden">Ask copilot</label>
              <textarea
                sbTextarea
                id="ai-04-prompt"
                rows="2"
                placeholder="Ask about this document..."
                [value]="prompt()"
                (input)="prompt.set(valueOf($event))"
              ></textarea>
              <div class="d-flex justify-content-end">
                <button sbButton type="submit" size="sm" [disabled]="!prompt().trim()">
                  <svg lucideArrowUp [size]="14" aria-hidden="true"></svg>
                  Ask
                </button>
              </div>
            </form>
          </div>
        </aside>
      }
    </div>
  `,
  styles: `
    @layer custom {
      .shell {
        min-height: 100vh;
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(18rem, 22rem);
      }

      .panel {
        border-inline-start: 1px solid var(--border);
        min-height: 0;
      }

      @media (max-width: 991.98px) {
        .shell {
          grid-template-columns: 1fr;
        }

        .panel {
          border-inline-start: 0;
          border-top: 1px solid var(--border);
          min-height: 22rem;
        }
      }
    }
  `,
})
export class CopilotPage {
  protected readonly actions = actions;
  protected readonly open = signal(true);
  protected readonly prompt = signal("");
  protected readonly body = signal(
    "Guest Review Links let external clients comment on a single brief without a full workspace seat. Links expire in 14 days and can be revoked instantly.",
  );
  protected readonly replies = signal<Reply[]>([
    {
      role: "assistant",
      text: "I can refine this brief in place. Select a section or ask for a rewrite.",
    },
  ]);

  protected valueOf(event: Event) {
    return (event.target as HTMLTextAreaElement).value;
  }

  protected ask(text: string) {
    const clean = text.trim();
    if (!clean) return;
    this.replies.update((prev) => [
      ...prev,
      { role: "user", text: clean },
      {
        role: "assistant",
        text: "Suggested edit: lead with the revoke path, then expiry, then the seat-free benefit. Want me to apply it to the document?",
      },
    ]);
    this.prompt.set("");
  }
}
