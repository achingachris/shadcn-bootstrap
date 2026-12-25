import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideArrowUp, LucideSparkles } from "@lucide/angular";

import { SbButton } from "@/components/ui/button";
import { SbChipImports } from "@/components/ui/chip";
import { SbEmptyImports } from "@/components/ui/empty";
import { SbTextarea } from "@/components/ui/textarea";

const suggestions = [
  "Summarize yesterday's deploy notes",
  "Draft a polite follow-up email",
  "List open risks in the Q3 brief",
  "Explain the token bridge in plain language",
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-suggestions-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowUp, LucideSparkles, SbButton, SbChipImports, SbEmptyImports, SbTextarea],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex flex-column">
      <div class="flex-grow-1 d-flex align-items-center justify-content-center px-4 py-7">
        <div class="w-100 d-flex flex-column gap-5" style="max-width: 36rem">
          <sb-empty>
            <sb-empty-header>
              <sb-empty-media variant="icon">
                <svg lucideSparkles [size]="20" aria-hidden="true"></svg>
              </sb-empty-media>
              <sb-empty-title>Start with a suggestion</sb-empty-title>
              <sb-empty-description>
                Chips fill the prompt so you can edit before sending. Nothing leaves until you press Send.
              </sb-empty-description>
            </sb-empty-header>
          </sb-empty>

          <div class="d-flex flex-wrap gap-2 justify-content-center" role="group" aria-label="Prompt suggestions">
            @for (item of suggestions; track item) {
              <button sbChip variant="outline" type="button" (click)="fill(item)">{{ item }}</button>
            }
          </div>
        </div>
      </div>

      <div class="border-top px-4 py-3">
        <form
          class="mx-auto w-100 d-flex flex-column gap-2"
          style="max-width: 36rem"
          (submit)="$event.preventDefault(); submit()"
        >
          <label for="ai-07-prompt" class="form-label mb-0">Prompt</label>
          <div class="border bg-1 p-2 d-flex flex-column gap-2" style="border-radius: var(--radius)">
            <textarea
              sbTextarea
              id="ai-07-prompt"
              rows="3"
              placeholder="Or write your own..."
              class="border-0 shadow-none bg-transparent"
              [value]="prompt()"
              (input)="prompt.set(valueOf($event))"
            ></textarea>
            <div class="d-flex justify-content-between align-items-center gap-2">
              <span class="small fg-3" role="status">
                {{ submitted() ? "Sent: " + submitted() : "Select a chip to fill" }}
              </span>
              <button sbButton type="submit" size="sm" [disabled]="!prompt().trim()">
                <svg lucideArrowUp [size]="14" aria-hidden="true"></svg>
                Send
              </button>
            </div>
          </div>
        </form>
      </div>
    </main>
  `,
})
export class SuggestionsPage {
  protected readonly suggestions = suggestions;
  protected readonly prompt = signal("");
  protected readonly submitted = signal<string | null>(null);

  protected valueOf(event: Event) {
    return (event.target as HTMLTextAreaElement).value;
  }

  protected fill(text: string) {
    this.prompt.set(text);
    this.submitted.set(null);
  }

  protected submit() {
    const text = this.prompt().trim();
    if (!text) return;
    this.submitted.set(text);
    this.prompt.set("");
  }
}
