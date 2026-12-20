import { ChangeDetectionStrategy, Component, signal } from "@angular/core";

import { SbButton } from "@/components/ui/button";
import { SbCheckbox } from "@/components/ui/checkbox";
import { SbFieldImports } from "@/components/ui/field";
import { SbProgress } from "@/components/ui/progress";
import { SbRadioGroupImports } from "@/components/ui/radio-group";
import { SbSlider } from "@/components/ui/slider";
import { SbTextarea } from "@/components/ui/textarea";

const total = 4;

// The radios are native, so they share a name and follow the role signal through [checked] and (change).
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-survey-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbCheckbox, SbFieldImports, SbProgress, SbRadioGroupImports, SbSlider, SbTextarea],
  host: { class: "d-contents" },
  template: `
    @if (done()) {
      <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-3" style="max-width: 28rem">
        <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Thanks</h1>
        <p class="fg-3 mb-0">Your answers help us shape the next release.</p>
        <button sbButton type="button" variant="outline" class="align-self-start" (click)="retake()">Retake survey</button>
      </main>
    } @else {
      <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
        <header class="d-flex flex-column gap-2">
          <div class="d-flex justify-content-between small fg-3">
            <span>Product feedback</span>
            <span>Step {{ step() }} of {{ total }}</span>
          </div>
          <sb-progress [value]="(step() / total) * 100" aria-label="Survey progress" />
          <h1 class="h3 mb-0" style="letter-spacing: -0.03em">{{ titles[step()] }}</h1>
        </header>

        @if (step() === 1) {
          <div sbRadioGroup class="d-flex flex-column gap-2">
            @for (option of roles; track option) {
              <label class="d-flex align-items-center gap-3 border p-3 mb-0" style="border-radius: var(--radius); cursor: pointer">
                <input
                  type="radio"
                  sbRadioGroupItem
                  name="role"
                  [value]="option"
                  [id]="'role-' + option"
                  [checked]="role() === option"
                  (change)="role.set(option)"
                />
                <span>{{ option }}</span>
              </label>
            }
          </div>
        }

        @if (step() === 2) {
          <sb-field-group>
            @for (topic of topicOptions; track topic) {
              <sb-field orientation="horizontal" class="align-items-center gap-3">
                <input
                  type="checkbox"
                  sbCheckbox
                  [id]="'topic-' + topic"
                  [checked]="topics().includes(topic)"
                  (change)="toggleTopic(topic)"
                />
                <label sbFieldLabel [attr.for]="'topic-' + topic" class="mb-0">{{ topic }}</label>
              </sb-field>
            }
          </sb-field-group>
        }

        @if (step() === 3) {
          <sb-field>
            <label sbFieldLabel for="nps">Likelihood to recommend: {{ score() }}</label>
            <sb-slider inputId="nps" [min]="0" [max]="10" [step]="1" [(value)]="score" />
            <div class="d-flex justify-content-between small fg-3">
              <span>Not likely</span>
              <span>Very likely</span>
            </div>
          </sb-field>
        }

        @if (step() === 4) {
          <sb-field>
            <label sbFieldLabel for="open">Open feedback</label>
            <textarea
              sbTextarea
              id="open"
              rows="5"
              placeholder="What should we improve next?"
              [value]="note()"
              (input)="note.set(valueOf($event))"
            ></textarea>
          </sb-field>
        }

        <div class="d-flex justify-content-between gap-2">
          <button sbButton type="button" variant="outline" [disabled]="step() === 1" (click)="back()">Back</button>
          <button sbButton type="button" [disabled]="step() === 1 && !role()" (click)="next()">
            {{ step() === total ? "Submit" : "Continue" }}
          </button>
        </div>
      </main>
    }
  `,
})
export class SurveyPage {
  protected readonly total = total;
  protected readonly roles = ["Designer", "Engineer", "Founder", "Other"];
  protected readonly topicOptions = ["Dashboard", "Forms", "Charts", "Blocks"];
  protected readonly titles: Record<number, string> = {
    1: "Who are you?",
    2: "What do you use?",
    3: "How would you rate us?",
    4: "Anything else?",
  };

  protected readonly step = signal(1);
  protected readonly role = signal("");
  protected readonly topics = signal<string[]>([]);
  protected readonly score = signal<number | undefined>(7);
  protected readonly note = signal("");
  protected readonly done = signal(false);

  protected toggleTopic(id: string) {
    this.topics.update((prev) => (prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]));
  }

  protected back() {
    this.step.update((s) => Math.max(1, s - 1));
  }

  protected next() {
    if (this.step() === total) this.done.set(true);
    else this.step.update((s) => s + 1);
  }

  protected retake() {
    this.done.set(false);
    this.step.set(1);
  }

  protected valueOf(event: Event) {
    return (event.target as HTMLTextAreaElement).value;
  }
}
