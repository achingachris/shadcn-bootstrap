import { Component, booleanAttribute, computed, input, model, numberAttribute } from "@angular/core";

/** <sb-slider inputId="volume" [(value)]="volume" [max]="100" [step]="1" />. Single thumb. */
@Component({
  selector: "sb-slider",
  host: {
    class: "form-range",
    "data-slot": "slider",
    "[style.--bs-range-fill]": "fill()",
  },
  template: `<input
    type="range"
    class="form-range-input"
    [attr.id]="inputId()"
    [attr.name]="name()"
    [attr.aria-label]="ariaLabel()"
    [min]="min()"
    [max]="max()"
    [step]="step()"
    [value]="value()"
    [disabled]="disabled()"
    (input)="value.set($any($event.target).valueAsNumber)"
  />`,
})
export class SbSlider {
  readonly value = model(0);
  readonly min = input(0, { transform: numberAttribute });
  readonly max = input(100, { transform: numberAttribute });
  readonly step = input(1, { transform: numberAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  /** id for the inner <input>, so <label for> can point at it. */
  readonly inputId = input<string>();
  readonly name = input<string>();
  readonly ariaLabel = input<string>();
  protected readonly fill = computed(() => {
    const span = this.max() - this.min();
    return span > 0 ? (this.value() - this.min()) / span : 0;
  });
}
