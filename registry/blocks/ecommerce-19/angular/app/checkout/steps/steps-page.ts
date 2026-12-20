import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideArrowLeft, LucideArrowRight, LucideCheck } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbGridImports } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";
import { SbNativeSelectImports } from "@/components/ui/native-select";
import { SbStepperImports } from "@/components/ui/stepper";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-steps-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideArrowLeft,
    LucideArrowRight,
    LucideCheck,
    SbButton,
    SbFieldImports,
    SbGridImports,
    SbInput,
    SbNativeSelectImports,
    SbStepperImports,
  ],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 52rem">
      <header class="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3 mb-5">
        <span class="fw-semibold">Acme</span>
        <span class="fg-3 small" style="font-variant-numeric: tabular-nums">
          {{ done() ? "Complete" : "Step " + step() + " of " + steps.length }}
        </span>
      </header>

      <div sbRow [gutter]="6">
        <div sbCol [span]="12" [md]="4">
          <ol sbStepper [value]="done() ? steps.length + 1 : step()" orientation="vertical">
            @for (item of steps; track item.step) {
              <li sbStepperItem [step]="item.step">
                <sb-stepper-indicator />
                <div>
                  <sb-stepper-title>{{ item.title }}</sb-stepper-title>
                  <sb-stepper-description>{{ item.description }}</sb-stepper-description>
                </div>
              </li>
            }
          </ol>
        </div>
        <div sbCol [span]="12" [md]="8">
          @if (done()) {
            <section role="status" class="border-top pt-4 d-flex flex-column gap-3">
              <svg lucideCheck [size]="24" aria-hidden="true"></svg>
              <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Order confirmed</h1>
              <p class="fg-3 mb-0">Reference #ACM-48291. A receipt is on its way.</p>
              <button sbButton type="button" variant="outline" class="align-self-start" (click)="startAgain()">Start again</button>
            </section>
          } @else {
            <form class="border-top pt-4 d-flex flex-column gap-4" (submit)="onSubmit($event)">
              <div>
                <p class="fg-3 small mb-1">{{ steps[step() - 1].title }}</p>
                <h1 class="h3 mb-0" style="letter-spacing: -0.03em">
                  {{ step() === 1 ? "Where should we send it?" : step() === 2 ? "How fast?" : "How will you pay?" }}
                </h1>
              </div>

              @if (step() === 1) {
                <sb-field-group>
                  <sb-field>
                    <label sbFieldLabel for="ms-email">Email</label>
                    <input sbInput id="ms-email" type="email" required autocomplete="email" />
                  </sb-field>
                  <sb-field>
                    <label sbFieldLabel for="ms-address">Address</label>
                    <input sbInput id="ms-address" required autocomplete="street-address" />
                  </sb-field>
                  <sb-field>
                    <label sbFieldLabel for="ms-city">City</label>
                    <input sbInput id="ms-city" required autocomplete="address-level2" />
                  </sb-field>
                </sb-field-group>
              }

              @if (step() === 2) {
                <sb-field>
                  <label sbFieldLabel for="ms-ship">Shipping method</label>
                  <select sbNativeSelect id="ms-ship" required>
                    <option sbNativeSelectOption value="standard" selected>Standard · 5 to 7 days · $12</option>
                    <option sbNativeSelectOption value="express">Express · 2 days · $24</option>
                    <option sbNativeSelectOption value="overnight">Overnight · $42</option>
                  </select>
                </sb-field>
              }

              @if (step() === 3) {
                <sb-field-group>
                  <sb-field>
                    <label sbFieldLabel for="ms-card">Card number</label>
                    <input sbInput id="ms-card" inputmode="numeric" autocomplete="cc-number" required />
                  </sb-field>
                  <div sbRow [cols]="2" [gutter]="3">
                    <div sbCol>
                      <sb-field>
                        <label sbFieldLabel for="ms-exp">Expiry</label>
                        <input sbInput id="ms-exp" autocomplete="cc-exp" required />
                      </sb-field>
                    </div>
                    <div sbCol>
                      <sb-field>
                        <label sbFieldLabel for="ms-cvc">CVC</label>
                        <input sbInput id="ms-cvc" autocomplete="cc-csc" required />
                      </sb-field>
                    </div>
                  </div>
                </sb-field-group>
              }

              <div class="d-flex flex-wrap gap-2">
                @if (step() > 1) {
                  <button sbButton type="button" variant="outline" (click)="step.set(step() - 1)">
                    <svg lucideArrowLeft [size]="16" aria-hidden="true"></svg>
                    Back
                  </button>
                }
                <button sbButton type="submit">
                  {{ step() === steps.length ? "Place order" : "Continue" }}
                  @if (step() < steps.length) {
                    <svg lucideArrowRight [size]="16" aria-hidden="true"></svg>
                  }
                </button>
              </div>
            </form>
          }
        </div>
      </div>
    </main>
  `,
})
export class StepsPage {
  protected readonly steps = [
    { step: 1, title: "Information", description: "Contact and shipping" },
    { step: 2, title: "Shipping", description: "Delivery method" },
    { step: 3, title: "Payment", description: "Card details" },
  ];

  protected readonly step = signal(1);
  protected readonly done = signal(false);

  protected onSubmit(event: Event) {
    event.preventDefault();
    if (this.step() < this.steps.length) this.step.update((value) => value + 1);
    else this.done.set(true);
  }

  protected startAgain() {
    this.done.set(false);
    this.step.set(1);
  }
}
