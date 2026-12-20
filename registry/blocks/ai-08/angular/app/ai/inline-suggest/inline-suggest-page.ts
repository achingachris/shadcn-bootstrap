import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideCheck, LucideSparkles, LucideX } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbTextarea } from "@/components/ui/textarea";

const SUGGESTION =
  " Links expire after 14 days, and owners can revoke access in one click without affecting other briefs.";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-inline-suggest-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, LucideSparkles, LucideX, SbBadge, SbButton, SbTextarea],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 40rem">
      <header class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-5">
        <div>
          <p class="small fg-3 mb-1">Inline assist</p>
          <h1 class="h3 mb-0" style="letter-spacing: -0.04em">Accept or dismiss</h1>
        </div>
        <span sbBadge variant="outline">AI suggestion</span>
      </header>

      <div class="border p-4 d-flex flex-column gap-3" style="border-radius: var(--radius)">
        <label for="ai-08-doc" class="form-label mb-0">Brief body</label>
        <!-- white-space: pre-wrap shows any space in the markup, so the spans sit on one line. -->
        <div class="border-0" style="font-size: 1.0625rem; line-height: 1.7; white-space: pre-wrap" aria-live="polite"><span>{{ body() }}</span>@if (suggestion()) {<span class="ghost" aria-label="Suggested continuation">{{ suggestion() }}</span>}</div>

        @if (suggestion()) {
          <div class="bar" role="group" aria-label="Suggestion actions">
            <button sbButton type="button" size="sm" (click)="accept()">
              <svg lucideCheck [size]="14" aria-hidden="true"></svg>
              Accept
            </button>
            <button sbButton type="button" size="sm" variant="outline" (click)="dismiss()">
              <svg lucideX [size]="14" aria-hidden="true"></svg>
              Dismiss
            </button>
            <span class="small fg-3 d-inline-flex align-items-center gap-1 ms-1">
              <svg lucideSparkles [size]="12" aria-hidden="true"></svg>
              Tab to accept in the product app
            </span>
          </div>
        } @else {
          <div class="d-flex flex-wrap align-items-center gap-2">
            <button sbButton type="button" size="sm" variant="outline" (click)="suggestAgain()">
              <svg lucideSparkles [size]="14" aria-hidden="true"></svg>
              Suggest again
            </button>
            @if (status()) {
              <span class="small fg-3" role="status">{{ status() }}</span>
            }
          </div>
        }

        <textarea
          sbTextarea
          id="ai-08-doc"
          rows="5"
          aria-describedby="ai-08-help"
          [value]="body()"
          (input)="edit($event)"
        ></textarea>
        <p id="ai-08-help" class="small fg-3 mb-0">Editing the field clears the pending suggestion.</p>
      </div>
    </main>
  `,
  styles: `
    @layer custom {
      .ghost {
        background: color-mix(in oklch, var(--primary) 14%, transparent);
        box-decoration-break: clone;
        border-radius: 0.15em;
      }

      .bar {
        display: inline-flex;
        align-items: center;
        gap: 0.35rem;
        margin-block-start: 0.5rem;
      }
    }
  `,
})
export class InlineSuggestPage {
  protected readonly body = signal(
    "Guest Review Links let external clients comment on a single brief without creating a workspace seat.",
  );
  protected readonly suggestion = signal<string | null>(SUGGESTION);
  protected readonly status = signal<string | null>(null);

  protected accept() {
    const suggestion = this.suggestion();
    if (!suggestion) return;
    this.body.update((prev) => prev + suggestion);
    this.suggestion.set(null);
    this.status.set("Suggestion accepted");
  }

  protected dismiss() {
    this.suggestion.set(null);
    this.status.set("Suggestion dismissed");
  }

  protected suggestAgain() {
    this.suggestion.set(SUGGESTION);
    this.status.set(null);
  }

  protected edit(event: Event) {
    this.body.set((event.target as HTMLTextAreaElement).value);
    this.suggestion.set(null);
  }
}
