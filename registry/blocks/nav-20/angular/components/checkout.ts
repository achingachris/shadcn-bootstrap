import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbInput } from "@/components/ui/input";
import { SbStepperImports } from "@/components/ui/stepper";

const steps = [
  { title: "Account", field: "Email", id: "checkout-email", type: "email", placeholder: "amina@acme.com" },
  { title: "Shipping", field: "Address", id: "checkout-address", type: "text", placeholder: "12 Harambee Avenue" },
  { title: "Payment", field: "Card", id: "checkout-card", type: "text", placeholder: "4242 4242 4242 4242" },
  { title: "Review", field: "Order note", id: "checkout-note", type: "text", placeholder: "Leave at reception" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-checkout",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbInput, SbStepperImports],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex min-vh-100 flex-column gap-5 p-7">
      <div style="max-width: 40rem">
        <h1 class="h3 mb-4">Checkout</h1>
        <ol sbStepper [value]="step()" orientation="horizontal" class="w-100">
          @for (item of steps; track item.title; let index = $index) {
            <li sbStepperItem [step]="index + 1">
              <sb-stepper-indicator />
              <sb-stepper-title>{{ item.title }}</sb-stepper-title>
            </li>
          }
        </ol>
      </div>
      <form class="d-grid gap-3" style="max-width: 24rem" (submit)="$event.preventDefault(); next()">
        <div class="d-grid gap-2">
          <label class="form-label mb-0" [attr.for]="current().id">{{ current().field }}</label>
          <input sbInput [id]="current().id" [type]="current().type" [placeholder]="current().placeholder" />
        </div>
        <div class="d-flex gap-2">
          <button sbButton type="button" variant="outline" [disabled]="step() === 1" (click)="back()">Back</button>
          <button sbButton type="submit">{{ step() === steps.length ? "Place order" : "Continue" }}</button>
        </div>
      </form>
    </div>
  `,
})
export class Checkout {
  protected readonly steps = steps;
  protected readonly step = signal(1);
  protected readonly current = computed(() => steps[this.step() - 1]);

  protected next() {
    this.step.update((value) => Math.min(steps.length, value + 1));
  }

  protected back() {
    this.step.update((value) => Math.max(1, value - 1));
  }
}
