import { ChangeDetectionStrategy, Component, signal } from "@angular/core";

import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";
import { SbSlider } from "@/components/ui/slider";

const MIN = 0;
const MAX = 1000;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-price-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbFieldImports, SbRow, SbCol, SbInput, SbSlider],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
      <header>
        <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Price range</h1>
        <p class="fg-3 mb-0">Sliders and number fields stay in sync.</p>
      </header>

      <sb-field>
        <label sbFieldLabel for="price-min-slider">Minimum · \${{ min() }}</label>
        <sb-slider
          #minSlider
          inputId="price-min-slider"
          [min]="MIN"
          [max]="MAX"
          [step]="10"
          [value]="min()"
          (input)="onMinSlider($event, minSlider)"
        />
      </sb-field>

      <sb-field>
        <label sbFieldLabel for="price-max-slider">Maximum · \${{ max() }}</label>
        <sb-slider
          #maxSlider
          inputId="price-max-slider"
          [min]="MIN"
          [max]="MAX"
          [step]="10"
          [value]="max()"
          (input)="onMaxSlider($event, maxSlider)"
        />
      </sb-field>

      <div sbRow [gutter]="3">
        <div sbCol [span]="6">
          <sb-field>
            <label sbFieldLabel for="price-min">Min</label>
            <input sbInput id="price-min" type="number" [min]="MIN" [max]="max()" [value]="min()" (input)="onMinInput($event)" />
          </sb-field>
        </div>
        <div sbCol [span]="6">
          <sb-field>
            <label sbFieldLabel for="price-max">Max</label>
            <input sbInput id="price-max" type="number" [min]="min()" [max]="MAX" [value]="max()" (input)="onMaxInput($event)" />
          </sb-field>
        </div>
      </div>

      <div class="d-flex gap-2">
        <button sbButton type="button">Apply range</button>
        <button sbButton type="button" variant="outline" (click)="reset()">Reset</button>
      </div>
    </main>
  `,
})
export class PricePage {
  protected readonly MIN = MIN;
  protected readonly MAX = MAX;
  protected readonly min = signal(120);
  protected readonly max = signal(640);

  private clampMin(value: number) {
    return Math.min(Math.max(MIN, value), this.max());
  }

  private clampMax(value: number) {
    return Math.max(Math.min(MAX, value), this.min());
  }

  // The controls are controlled, as in React: each one shows the clamped value. When clamping leaves
  // the value as it was, no binding changes, so put the control (and the slider's own value, which
  // draws its fill) back on it here.
  private pin(event: Event, value: number, slider?: SbSlider) {
    slider?.value.set(value);
    const el = event.target as HTMLInputElement;
    if (el.value !== String(value)) el.value = String(value);
  }

  protected onMinSlider(event: Event, slider: SbSlider) {
    this.min.set(this.clampMin((event.target as HTMLInputElement).valueAsNumber));
    this.pin(event, this.min(), slider);
  }

  protected onMaxSlider(event: Event, slider: SbSlider) {
    this.max.set(this.clampMax((event.target as HTMLInputElement).valueAsNumber));
    this.pin(event, this.max(), slider);
  }

  protected onMinInput(event: Event) {
    this.min.set(this.clampMin(Number((event.target as HTMLInputElement).value) || MIN));
    this.pin(event, this.min());
  }

  protected onMaxInput(event: Event) {
    this.max.set(this.clampMax(Number((event.target as HTMLInputElement).value) || MAX));
    this.pin(event, this.max());
  }

  protected reset() {
    this.min.set(0);
    this.max.set(1000);
  }
}
