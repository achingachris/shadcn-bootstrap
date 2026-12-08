import { Component, Directive, computed, inject, input, numberAttribute } from "@angular/core";

export type StepperState = "complete" | "active" | "inactive";

/**
 * <ol sbStepper [value]="2" orientation="horizontal">
 *   <li sbStepperItem [step]="1">
 *     <sb-stepper-indicator />
 *     <div>
 *       <sb-stepper-title>Account</sb-stepper-title>
 *       <sb-stepper-description>Create your login</sb-stepper-description>
 *     </div>
 *   </li>
 *   …
 * </ol>
 * value: the current step (1-based). Earlier steps are complete; past the last step, all are.
 * Display only: move `value` yourself. The separators are drawn between items by the CSS.
 * Responsive: orientation="vertical" plus class="md:stepper-horizontal" inside a .contains-inline parent.
 */
@Directive({
  selector: "ol[sbStepper]",
  host: {
    class: "stepper",
    "data-slot": "stepper",
    "[attr.data-orientation]": "orientation()",
    "[class.stepper-horizontal]": "orientation() === 'horizontal'",
  },
})
export class SbStepper {
  readonly orientation = input<"vertical" | "horizontal">("vertical");
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: (v: unknown) => (v == null ? undefined : numberAttribute(v)),
  });
}

@Directive({
  selector: "li[sbStepperItem]",
  host: {
    class: "stepper-item",
    "data-slot": "stepper-item",
    "[attr.data-state]": "state()",
    "[attr.aria-current]": "state() === 'active' ? 'step' : null",
    "[class.active]": "state() !== 'inactive'",
  },
})
export class SbStepperItem {
  readonly step = input.required({ transform: numberAttribute });
  private readonly stepper = inject(SbStepper, { optional: true });
  readonly state = computed<StepperState>(() => {
    const value = this.stepper?.value();
    const step = this.step();
    return value == null || step > value ? "inactive" : step < value ? "complete" : "active";
  });
}

/** The step number, or a check once the step is complete. Content replaces both (an icon). */
@Component({
  selector: "sb-stepper-indicator",
  host: { class: "stepper-indicator", "data-slot": "stepper-indicator", "aria-hidden": "true" },
  template: `<ng-content>
    @if (item?.state() === "complete") {
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      ><path d="M20 6 9 17l-5-5" /></svg>
    } @else {
      {{ item?.step() }}
    }
  </ng-content>`,
})
export class SbStepperIndicator {
  protected readonly item = inject(SbStepperItem, { optional: true });
}

@Component({ selector: "sb-stepper-title", host: { class: "stepper-title", "data-slot": "stepper-title" }, template: "<ng-content />" })
export class SbStepperTitle {}

@Component({
  selector: "sb-stepper-description",
  host: { class: "stepper-description", "data-slot": "stepper-description" },
  template: "<ng-content />",
})
export class SbStepperDescription {}

export const SbStepperImports = [SbStepper, SbStepperItem, SbStepperIndicator, SbStepperTitle, SbStepperDescription] as const;
