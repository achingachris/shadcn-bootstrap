import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbSlider } from "@/components/ui/slider";
import { SbSwitch } from "@/components/ui/switch";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-a11y-settings-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbFieldImports, SbSlider, SbSwitch],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 40rem">
      <header class="border-bottom pb-4">
        <p class="fg-3 small mb-1">Accessibility</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Reading and motion</h1>
        <p class="fg-3 mb-0">Adjust text size, contrast, and animation for this device.</p>
      </header>

      <div class="d-flex flex-column gap-4">
        <sb-field>
          <label sbFieldLabel for="a11y-text">Text size · {{ textSize() }}%</label>
          <sb-slider
            inputId="a11y-text"
            [min]="90"
            [max]="140"
            [step]="5"
            [value]="textSize()"
            (valueChange)="setTextSize($event)"
          />
          <sb-field-description>Applies to body copy in the preview below.</sb-field-description>
        </sb-field>

        <div class="d-flex align-items-center justify-content-between gap-3 border-top pt-4">
          <div>
            <p id="a11y-contrast" class="mb-0 fw-medium">Higher contrast</p>
            <p class="fg-3 small mb-0">Invert the preview surface for stronger type contrast.</p>
          </div>
          <sb-switch aria-labelledby="a11y-contrast" [checked]="contrast()" (checkedChange)="setContrast($event)" />
        </div>

        <div class="d-flex align-items-center justify-content-between gap-3 border-top pt-4">
          <div>
            <p id="a11y-motion" class="mb-0 fw-medium">Reduce motion</p>
            <p class="fg-3 small mb-0">Turn off short transitions in the preview.</p>
          </div>
          <sb-switch aria-labelledby="a11y-motion" [checked]="reduceMotion()" (checkedChange)="setReduceMotion($event)" />
        </div>
      </div>

      <section
        class="preview"
        [class.previewContrast]="contrast()"
        [class.previewMotionOff]="reduceMotion()"
        [style.font-size.%]="textSize()"
        aria-label="Preview"
      >
        <h2 class="h5 mb-2" style="letter-spacing: -0.02em">Sample paragraph</h2>
        <p class="mb-0">
          Reviews, invoices, and status updates should stay readable at every size. Motion stays short when it is on.
        </p>
      </section>

      <div class="d-flex align-items-center gap-3">
        <button sbButton type="button" (click)="saved.set(true)">Save settings</button>
        @if (saved()) {
          <span class="fg-3 small" role="status">Saved for this device.</span>
        }
      </div>
    </main>
  `,
  styles: `
    @layer custom {
      .preview {
        border: 1px solid var(--border);
        border-radius: var(--radius);
        padding: 1.25rem;
        transition: transform 180ms ease, filter 180ms ease;
      }

      .previewMotionOff {
        transition: none;
      }

      .previewContrast {
        background: var(--foreground);
        color: var(--background);
      }

      .previewContrast :is(h2, p) {
        color: inherit;
      }
    }
  `,
})
export class A11ySettingsPage {
  protected readonly textSize = signal(100);
  protected readonly contrast = signal(false);
  protected readonly reduceMotion = signal(false);
  protected readonly saved = signal(false);

  protected setTextSize(value: number | undefined) {
    this.textSize.set(value ?? 100);
    this.saved.set(false);
  }

  protected setContrast(checked: boolean) {
    this.contrast.set(checked);
    this.saved.set(false);
  }

  protected setReduceMotion(checked: boolean) {
    this.reduceMotion.set(checked);
    this.saved.set(false);
  }
}
