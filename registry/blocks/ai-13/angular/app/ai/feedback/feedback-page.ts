import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideThumbsDown, LucideThumbsUp } from "@lucide/angular";

import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbBubbleImports } from "@/components/ui/bubble";
import { SbFieldImports } from "@/components/ui/field";
import { SbLabel } from "@/components/ui/label";
import { SbMessageImports } from "@/components/ui/message";
import { SbRadioGroupImports } from "@/components/ui/radio-group";
import { SbTextarea } from "@/components/ui/textarea";

const reasons = [
  { id: "wrong", label: "Incorrect or outdated" },
  { id: "vague", label: "Too vague" },
  { id: "tone", label: "Wrong tone" },
  { id: "other", label: "Something else" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-feedback-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideThumbsDown,
    LucideThumbsUp,
    SbAvatarImports,
    SbBadge,
    SbButton,
    SbBubbleImports,
    SbFieldImports,
    SbLabel,
    SbMessageImports,
    SbRadioGroupImports,
    SbTextarea,
  ],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 40rem">
      <header class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-5">
        <div>
          <p class="small fg-3 mb-1">Quality loop</p>
          <h1 class="h3 mb-0" style="letter-spacing: -0.04em">Rate this reply</h1>
        </div>
        <span sbBadge variant="outline">AI generated</span>
      </header>

      <sb-message class="mb-5">
        <sb-message-avatar>
          <sb-avatar size="sm">
            <sb-avatar-fallback>AI</sb-avatar-fallback>
          </sb-avatar>
        </sb-message-avatar>
        <sb-message-content>
          <sb-message-header>Assistant</sb-message-header>
          <sb-bubble variant="secondary">
            <sb-bubble-content>
              Use an unlayered bridge after Bootstrap, map colors onto \`--bs-*\`, and keep font tokens inside theme files so scoped themes can override them.
            </sb-bubble-content>
          </sb-bubble>
          <sb-message-footer>
            <div class="d-flex align-items-center gap-1" role="group" aria-label="Message feedback">
              <button
                sbButton
                type="button"
                size="icon-sm"
                [variant]="vote() === 'up' ? 'default' : 'ghost'"
                [attr.aria-pressed]="vote() === 'up'"
                aria-label="Thumbs up"
                (click)="choose('up')"
              >
                <svg lucideThumbsUp [size]="14" aria-hidden="true"></svg>
              </button>
              <button
                sbButton
                type="button"
                size="icon-sm"
                [variant]="vote() === 'down' ? 'default' : 'ghost'"
                [attr.aria-pressed]="vote() === 'down'"
                aria-label="Thumbs down"
                (click)="choose('down')"
              >
                <svg lucideThumbsDown [size]="14" aria-hidden="true"></svg>
              </button>
            </div>
          </sb-message-footer>
        </sb-message-content>
      </sb-message>

      @if (vote() === 'down' && !submitted()) {
        <form
          class="border p-4 d-flex flex-column gap-4"
          style="border-radius: var(--radius)"
          (submit)="$event.preventDefault(); submitted.set(true)"
        >
          <div>
            <h2 class="h6 mb-1">What went wrong?</h2>
            <p class="small fg-3 mb-0">A short reason helps improve future replies.</p>
          </div>

          <!-- Native radios sharing one name; [checked] and (change) keep them in step with reason. -->
          <div sbRadioGroup aria-label="Feedback reason">
            @for (item of reasons; track item.id) {
              <div class="radio-group-item d-flex align-items-center gap-3">
                <input
                  type="radio"
                  sbRadioGroupItem
                  name="reason"
                  [value]="item.id"
                  [id]="'reason-' + item.id"
                  [checked]="reason() === item.id"
                  (change)="reason.set(item.id)"
                />
                <label sbLabel [attr.for]="'reason-' + item.id">{{ item.label }}</label>
              </div>
            }
          </div>

          <sb-field>
            <label sbFieldLabel for="ai-13-detail">Details (optional)</label>
            <textarea
              sbTextarea
              id="ai-13-detail"
              rows="3"
              [value]="detail()"
              (input)="detail.set(valueOf($event))"
              placeholder="What should the answer have covered?"
            ></textarea>
          </sb-field>

          <div class="d-flex gap-2">
            <button sbButton type="submit" size="sm">Submit feedback</button>
            <button sbButton type="button" size="sm" variant="ghost" (click)="cancel()">Cancel</button>
          </div>
        </form>
      }

      @if (vote() === 'up' && !submitted()) {
        <p class="fg-3 mb-0" role="status">Thanks. Marked as helpful.</p>
      }

      @if (submitted()) {
        <p class="fg-3 mb-0" role="status">Feedback recorded{{ reasonLabel() }}.</p>
      }
    </main>
  `,
})
export class FeedbackPage {
  protected readonly reasons = reasons;
  protected readonly vote = signal<"up" | "down" | null>(null);
  protected readonly reason = signal("wrong");
  protected readonly detail = signal("");
  protected readonly submitted = signal(false);

  protected readonly reasonLabel = computed(() => {
    const reason = this.reason();
    return reason ? ` (${reasons.find((item) => item.id === reason)?.label ?? reason})` : "";
  });

  protected valueOf(event: Event) {
    return (event.target as HTMLTextAreaElement).value;
  }

  protected choose(next: "up" | "down") {
    this.vote.set(next);
    this.submitted.set(false);
  }

  protected cancel() {
    this.vote.set(null);
    this.detail.set("");
  }
}
