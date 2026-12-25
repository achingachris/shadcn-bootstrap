import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { SbAlertImports } from "@/components/ui/alert";
import { SbButton } from "@/components/ui/button";
import { SbLabel } from "@/components/ui/label";

const colors = [
  { id: "navy", label: "Navy" },
  { id: "stone", label: "Stone" },
  { id: "rust", label: "Rust" },
] as const;

const sizes = ["28", "30", "32", "34", "36"] as const;

type ColorId = (typeof colors)[number]["id"];
type Size = (typeof sizes)[number];

/** Unavailable combinations for the demo. */
const unavailable = new Set(["navy:36", "stone:28", "rust:30", "rust:36"]);

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-variants-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbAlertImports, SbButton, SbLabel],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
      <header>
        <p class="fg-3 small mb-1">Variants</p>
        <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Straight jean</h1>
      </header>

      <div>
        <label sbLabel class="mb-2 d-block">Color</label>
        <div class="d-flex flex-wrap gap-2" role="radiogroup" aria-label="Color">
          @for (item of colors; track item.id) {
            <button
              type="button"
              role="radio"
              [attr.aria-checked]="color() === item.id"
              [class]="'btn ' + (color() === item.id ? 'btn-solid' : 'btn-outline')"
              (click)="color.set(item.id)"
            >
              {{ item.label }}
            </button>
          }
        </div>
      </div>

      <div>
        <label sbLabel class="mb-2 d-block">Waist</label>
        <div class="d-flex flex-wrap gap-2" role="radiogroup" aria-label="Waist size">
          @for (item of sizeAvailability(); track item.size) {
            <button
              type="button"
              role="radio"
              [attr.aria-checked]="size() === item.size"
              [attr.aria-disabled]="!item.available"
              [disabled]="!item.available"
              [class]="'btn ' + (size() === item.size ? 'btn-solid' : 'btn-outline')"
              [style]="item.available ? null : { textDecoration: 'line-through', opacity: 0.45 }"
              (click)="item.available && size.set(item.size)"
            >
              {{ item.size }}
            </button>
          }
        </div>
      </div>

      @if (isUnavailable()) {
        <sb-alert>
          <sb-alert-title>Unavailable</sb-alert-title>
          <sb-alert-description>That color and waist combination is out of stock. Pick another size.</sb-alert-description>
        </sb-alert>
      } @else {
        <p class="fg-3 small mb-0">In stock for this combination.</p>
      }

      <button sbButton type="button" [disabled]="isUnavailable()">Add to cart</button>
    </main>
  `,
})
export class VariantsPage {
  protected readonly colors = colors;
  protected readonly color = signal<ColorId>("navy");
  protected readonly size = signal<Size>("32");

  protected readonly isUnavailable = computed(() => unavailable.has(`${this.color()}:${this.size()}`));

  protected readonly sizeAvailability = computed(() =>
    sizes.map((item) => ({
      size: item,
      available: !unavailable.has(`${this.color()}:${item}`),
    })),
  );
}
