import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";

const swatches = ["#0a0a0a", "#2563eb", "#16a34a", "#dc2626", "#ca8a04", "#7c3aed"];

function luminance(hex: string) {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return 0;
  const rgb = [0, 2, 4].map((i) => {
    const channel = parseInt(clean.slice(i, i + 2), 16) / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

function contrast(hex: string, against: number) {
  const l = luminance(hex);
  const lighter = Math.max(l, against);
  const darker = Math.min(l, against);
  return (lighter + 0.05) / (darker + 0.05);
}

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-color-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbFieldImports, SbInput],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
      <header>
        <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Accent color</h1>
        <p class="fg-3 mb-0">Pick a swatch or enter a hex value.</p>
      </header>

      <div class="d-flex flex-wrap gap-2" role="group" aria-label="Swatches">
        @for (swatch of swatches; track swatch) {
          <button
            type="button"
            class="swatch"
            [style.background]="swatch"
            [attr.aria-label]="swatch"
            [attr.aria-pressed]="color().toLowerCase() === swatch.toLowerCase()"
            (click)="color.set(swatch)"
          ></button>
        }
      </div>

      <sb-field>
        <label sbFieldLabel for="hex">Hex</label>
        <div class="d-flex gap-2">
          <input
            sbInput
            id="hex"
            spellcheck="false"
            [value]="color()"
            [attr.aria-invalid]="valid() ? null : true"
            (input)="color.set(valueOf($event))"
          />
          <input
            type="color"
            aria-label="Color picker"
            [value]="valid() ? color() : '#000000'"
            style="width: 3rem; height: 2.5rem; padding: 0; border: 1px solid var(--border); border-radius: var(--radius); background: transparent"
            (input)="color.set(valueOf($event))"
          />
        </div>
        @if (!valid()) {
          <sb-field-description class="fg-danger">Use a 6-digit hex like #2563eb.</sb-field-description>
        }
      </sb-field>

      <div
        class="preview"
        [style.background]="valid() ? color() : 'var(--bg-1)'"
        [style.color]="ratioOnWhite() >= 4.5 ? '#fff' : '#000'"
      >
        <p class="mb-1 fw-medium" style="color: inherit">Sample label</p>
        <p class="small mb-0" style="color: inherit; opacity: 0.85">
          Contrast vs white: {{ ratioOnWhite().toFixed(2) }} · vs black: {{ ratioOnBlack().toFixed(2) }}
        </p>
      </div>

      <p class="small fg-3 mb-0">
        Aim for 4.5:1 against the surface you place text on.
        {{ ratioOnWhite() >= 4.5 || ratioOnBlack() >= 4.5 ? "This color clears AA on at least one." : "Try a darker or lighter accent." }}
      </p>

      <button sbButton type="button" class="align-self-start" [disabled]="!valid()">Apply accent</button>
    </main>
  `,
  styles: `
    @layer custom {
      .swatch {
        width: 2rem;
        height: 2rem;
        border-radius: 9999px;
        border: 2px solid transparent;
        padding: 0;
        cursor: pointer;
      }

      .swatch[aria-pressed="true"] {
        border-color: var(--foreground);
        outline: 2px solid var(--background);
        outline-offset: -4px;
      }

      .preview {
        border-radius: var(--radius);
        padding: 1.25rem 1.5rem;
        border: 1px solid var(--border);
      }
    }
  `,
})
export class ColorPage {
  protected readonly swatches = swatches;
  protected readonly color = signal("#2563eb");
  protected readonly ratioOnWhite = computed(() => contrast(this.color(), 1));
  protected readonly ratioOnBlack = computed(() => contrast(this.color(), 0));
  protected readonly valid = computed(() => /^#[0-9a-fA-F]{6}$/.test(this.color()));

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement).value;
  }
}
