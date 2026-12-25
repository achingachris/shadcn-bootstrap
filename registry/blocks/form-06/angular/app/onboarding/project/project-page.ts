import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbSelectImports } from "@/components/ui/select";
import { SbStepperImports } from "@/components/ui/stepper";
import { SbTextarea } from "@/components/ui/textarea";

type Data = {
  name: string;
  slug: string;
  plan: string;
  summary: string;
};

const empty: Data = { name: "", slug: "", plan: "", summary: "" };

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-project-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbFieldImports, SbInput, SbSelectImports, SbStepperImports, SbTextarea],
  host: { class: "d-contents" },
  template: `
    @if (done()) {
      <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-3" style="max-width: 36rem">
        <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Project created</h1>
        <p class="fg-3 mb-0">{{ data().name }} is ready on the {{ data().plan }} plan.</p>
      </main>
    } @else {
      <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 40rem">
        <header>
          <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Create a project</h1>
          <p class="fg-3 mb-0">Four short steps, then a review.</p>
        </header>

        <ol sbStepper [value]="step()" orientation="horizontal" class="contains-inline">
          <li sbStepperItem [step]="1">
            <sb-stepper-indicator />
            <div>
              <sb-stepper-title>Basics</sb-stepper-title>
              <sb-stepper-description>Name and slug</sb-stepper-description>
            </div>
          </li>
          <li sbStepperItem [step]="2">
            <sb-stepper-indicator />
            <div>
              <sb-stepper-title>Plan</sb-stepper-title>
              <sb-stepper-description>Billing tier</sb-stepper-description>
            </div>
          </li>
          <li sbStepperItem [step]="3">
            <sb-stepper-indicator />
            <div>
              <sb-stepper-title>Details</sb-stepper-title>
              <sb-stepper-description>Short summary</sb-stepper-description>
            </div>
          </li>
          <li sbStepperItem [step]="4">
            <sb-stepper-indicator />
            <div>
              <sb-stepper-title>Review</sb-stepper-title>
              <sb-stepper-description>Confirm</sb-stepper-description>
            </div>
          </li>
        </ol>

        @if (step() === 1) {
          <sb-field-group>
            <sb-field>
              <label sbFieldLabel for="project-name">Project name</label>
              <input
                sbInput
                id="project-name"
                [value]="data().name"
                (input)="update('name', $event)"
                [attr.aria-invalid]="errors().name ? true : null"
              />
              @if (errors().name) {
                <sb-field-error>{{ errors().name }}</sb-field-error>
              }
            </sb-field>
            <sb-field>
              <label sbFieldLabel for="project-slug">Slug</label>
              <input
                sbInput
                id="project-slug"
                [value]="data().slug"
                (input)="updateSlug($event)"
                placeholder="acme-dashboard"
                [attr.aria-invalid]="errors().slug ? true : null"
              />
              @if (errors().slug) {
                <sb-field-error>{{ errors().slug }}</sb-field-error>
              }
            </sb-field>
          </sb-field-group>
        }

        @if (step() === 2) {
          <sb-field>
            <label sbFieldLabel>Plan</label>
            <sb-select [value]="data().plan" (valueChange)="setPlan($event)">
              <button sbSelectTrigger aria-label="Plan" [attr.aria-invalid]="errors().plan ? true : null">
                <span sbSelectValue placeholder="Select a plan"></span>
              </button>
              <div sbSelectContent>
                <button sbSelectItem value="starter">Starter</button>
                <button sbSelectItem value="team">Team</button>
                <button sbSelectItem value="business">Business</button>
              </div>
            </sb-select>
            @if (errors().plan) {
              <sb-field-error>{{ errors().plan }}</sb-field-error>
            }
          </sb-field>
        }

        @if (step() === 3) {
          <sb-field>
            <label sbFieldLabel for="summary">Summary</label>
            <textarea
              sbTextarea
              id="summary"
              rows="4"
              [value]="data().summary"
              (input)="update('summary', $event)"
              [attr.aria-invalid]="errors().summary ? true : null"
            ></textarea>
            @if (errors().summary) {
              <sb-field-error>{{ errors().summary }}</sb-field-error>
            }
          </sb-field>
        }

        @if (step() === 4) {
          <dl class="mb-0 d-flex flex-column gap-3 border-top border-bottom py-4">
            <div>
              <dt class="small fg-3 mb-1">Name</dt>
              <dd class="mb-0 fw-medium">{{ data().name }}</dd>
            </div>
            <div>
              <dt class="small fg-3 mb-1">Slug</dt>
              <dd class="mb-0 font-monospace">{{ data().slug }}</dd>
            </div>
            <div>
              <dt class="small fg-3 mb-1">Plan</dt>
              <dd class="mb-0 text-capitalize">{{ data().plan }}</dd>
            </div>
            <div>
              <dt class="small fg-3 mb-1">Summary</dt>
              <dd class="mb-0">{{ data().summary }}</dd>
            </div>
          </dl>
        }

        <div class="d-flex justify-content-between gap-2">
          <button sbButton type="button" variant="outline" [disabled]="step() === 1" (click)="step.set(step() - 1)">Back</button>
          <button sbButton type="button" (click)="onContinue()">{{ step() === 4 ? "Create project" : "Continue" }}</button>
        </div>
      </main>
    }
  `,
})
export class ProjectPage {
  protected readonly step = signal(1);
  protected readonly data = signal<Data>(empty);
  protected readonly errors = signal<Partial<Record<keyof Data, string>>>({});
  protected readonly done = signal(false);

  protected update(key: "name" | "summary", event: Event) {
    const value = (event.target as HTMLInputElement | HTMLTextAreaElement).value;
    this.data.update((d) => ({ ...d, [key]: value }));
  }

  protected updateSlug(event: Event) {
    const input = event.target as HTMLInputElement;
    const slug = input.value.toLowerCase();
    // Write the lowercased value back, as React's controlled input does.
    input.value = slug;
    this.data.update((d) => ({ ...d, slug }));
  }

  protected setPlan(plan: string | undefined) {
    this.data.update((d) => ({ ...d, plan: plan ?? "" }));
  }

  private validate(current: number) {
    const data = this.data();
    const next: Partial<Record<keyof Data, string>> = {};
    if (current === 1) {
      if (!data.name.trim()) next.name = "Project name is required.";
      if (!/^[a-z0-9-]+$/.test(data.slug)) next.slug = "Use lowercase letters, numbers, and hyphens.";
    }
    if (current === 2 && !data.plan) next.plan = "Pick a plan.";
    if (current === 3 && data.summary.trim().length < 10) next.summary = "Add at least 10 characters.";
    this.errors.set(next);
    return Object.keys(next).length === 0;
  }

  protected onContinue() {
    const step = this.step();
    if (step < 4) {
      if (this.validate(step)) this.step.set(step + 1);
    } else {
      this.done.set(true);
    }
  }
}
