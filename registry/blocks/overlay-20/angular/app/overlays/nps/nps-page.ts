import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbFieldImports } from "@/components/ui/field";
import { SbTextarea } from "@/components/ui/textarea";

const projects = ["Billing export", "Timezone patch", "Onboarding copy"];
const scores = Array.from({ length: 11 }, (_, value) => value);

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-nps-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbCardImports, SbFieldImports, SbTextarea],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-7 py-9">
      <div class="mx-auto" style="max-width: 44rem">
        <p class="fg-3 small mb-2">Home</p>
        <h1 class="h3 mb-2" style="letter-spacing: -0.03em">Good afternoon, Amina</h1>
        <p class="fg-3 mb-5">Three projects need review. The NPS card docks in the corner.</p>
        <ul class="list-unstyled border-top mb-0">
          @for (item of projects; track item) {
            <li class="border-bottom py-3">{{ item }}</li>
          }
        </ul>
      </div>

      @if (open()) {
        <div class="prompt">
          <sb-card>
            <sb-card-header>
              <sb-card-title>{{ done() ? "Thank you" : "How likely are you to recommend us?" }}</sb-card-title>
              <sb-card-description>
                {{ done() ? "Your score helps us prioritize the next quarter." : "0 is not likely. 10 is extremely likely." }}
              </sb-card-description>
            </sb-card-header>
            <sb-card-content>
              @if (done()) {
                <button sbButton size="sm" variant="outline" (click)="open.set(false)">Close</button>
              } @else {
                <form class="d-flex flex-column gap-4" (submit)="onSubmit($event)">
                  <div class="scoreGrid" role="radiogroup" aria-label="NPS score">
                    @for (value of scores; track value) {
                      <button
                        sbButton
                        type="button"
                        size="sm"
                        [variant]="score() === value ? 'default' : 'outline'"
                        [attr.aria-checked]="score() === value"
                        role="radio"
                        (click)="score.set(value)"
                      >
                        {{ value }}
                      </button>
                    }
                  </div>
                  @if (score() != null) {
                    <sb-field>
                      <label sbFieldLabel for="nps-follow-up">
                        {{ (score() ?? 0) >= 9 ? "What is working well?" : "What should we improve?" }}
                      </label>
                      <textarea
                        #noteField
                        sbTextarea
                        id="nps-follow-up"
                        rows="3"
                        placeholder="One concrete example helps"
                        [value]="note()"
                        (input)="note.set(noteField.value)"
                      ></textarea>
                    </sb-field>
                  }
                  <div class="d-flex flex-wrap gap-2">
                    <button sbButton type="submit" size="sm" [disabled]="score() == null">Submit</button>
                    <button sbButton type="button" size="sm" variant="ghost" (click)="open.set(false)">Not now</button>
                  </div>
                </form>
              }
            </sb-card-content>
          </sb-card>
        </div>
      } @else {
        <div class="position-fixed bottom-0 end-0 m-4">
          <button sbButton size="sm" variant="outline" (click)="reopen()">Show NPS prompt</button>
        </div>
      }
    </main>
  `,
  styles: `
    @layer custom {
      .prompt {
        position: fixed;
        inset-inline: 1rem;
        bottom: 1rem;
        z-index: 1030;
        max-width: 28rem;
        margin-inline: auto;
      }

      @media (width >= 768px) {
        .prompt {
          inset-inline: auto;
          right: 1.5rem;
          margin-inline: 0;
          width: min(100%, 24rem);
        }
      }

      .scoreGrid {
        display: grid;
        grid-template-columns: repeat(11, minmax(0, 1fr));
        gap: 0.25rem;
      }
    }
  `,
})
export class NpsPage {
  protected readonly projects = projects;
  protected readonly scores = scores;
  protected readonly open = signal(true);
  protected readonly score = signal<number | null>(null);
  protected readonly note = signal("");
  protected readonly done = signal(false);

  // No FormsModule here, so the submit handler stops the browser's own submit, as React's preventDefault does.
  protected onSubmit(event: Event) {
    event.preventDefault();
    if (this.score() == null) return;
    this.done.set(true);
  }

  protected reopen() {
    this.open.set(true);
    this.done.set(false);
    this.score.set(null);
    this.note.set("");
  }
}
