import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideMessageSquarePlus } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbPopoverImports } from "@/components/ui/popover";
import { SbTextarea } from "@/components/ui/textarea";

const categories = ["Bug", "Idea", "Question"] as const;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-feedback-widget-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideMessageSquarePlus, SbButton, SbFieldImports, SbPopoverImports, SbTextarea],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-7 py-9">
      <div class="mx-auto" style="max-width: 40rem">
        <p class="fg-3 small mb-2">App · Billing</p>
        <h1 class="h3 mb-2" style="letter-spacing: -0.03em">Invoices</h1>
        <p class="fg-3 mb-5">Page backdrop for the floating feedback widget in the corner.</p>
        <div class="border rounded-3 p-5">
          <p class="mb-1 fw-medium">March 2026</p>
          <p class="fg-3 small mb-0">$420.00 · Paid · Team plan</p>
        </div>
        @if (sent()) {
          <p class="small mt-4 mb-0">Thanks. We read every note within two business days.</p>
        }
      </div>

      <div class="fab">
        <sb-popover id="overlay-19-feedback">
          <button sbButton sbPopoverTrigger aria-label="Send feedback">
            <svg lucideMessageSquarePlus [size]="15" aria-hidden="true"></svg>
            Feedback
          </button>
          <sb-popover-content side="top" align="end" style="width: 18rem">
            <sb-popover-header>
              <sb-popover-title>Send feedback</sb-popover-title>
              <sb-popover-description>Pick a category, then tell us what happened.</sb-popover-description>
            </sb-popover-header>
            <form class="d-flex flex-column gap-3" (submit)="onSubmit($event)">
              <sb-field>
                <label sbFieldLabel>Category</label>
                <div class="d-flex flex-wrap gap-2" role="group" aria-label="Category">
                  @for (item of categories; track item) {
                    <button
                      sbButton
                      type="button"
                      size="sm"
                      [variant]="category() === item ? 'default' : 'outline'"
                      (click)="category.set(item)"
                    >
                      {{ item }}
                    </button>
                  }
                </div>
              </sb-field>
              <sb-field>
                <label sbFieldLabel for="feedback-message">Message</label>
                <textarea
                  #messageField
                  sbTextarea
                  id="feedback-message"
                  rows="4"
                  placeholder="What should we improve?"
                  required
                  [value]="message()"
                  (input)="message.set(messageField.value)"
                ></textarea>
              </sb-field>
              <button sbButton type="submit" size="sm">Send</button>
            </form>
          </sb-popover-content>
        </sb-popover>
      </div>
    </main>
  `,
  styles: `
    @layer custom {
      .fab {
        position: fixed;
        right: 1.25rem;
        bottom: 1.25rem;
        z-index: 1020;
      }
    }
  `,
})
export class FeedbackWidgetPage {
  protected readonly categories = categories;
  protected readonly category = signal<(typeof categories)[number]>("Idea");
  protected readonly message = signal("");
  protected readonly sent = signal(false);

  // No FormsModule here, so the submit handler stops the browser's own submit, as React's preventDefault does.
  protected onSubmit(event: Event) {
    event.preventDefault();
    if (!this.message().trim()) return;
    this.sent.set(true);
    this.message.set("");
    const popover = document.getElementById("overlay-19-feedback");
    if (popover && "hidePopover" in popover) {
      (popover as HTMLElement & { hidePopover: () => void }).hidePopover();
    }
  }
}
