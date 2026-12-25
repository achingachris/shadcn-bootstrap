import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbCheckbox } from "@/components/ui/checkbox";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbLabel } from "@/components/ui/label";
import { SbSeparator } from "@/components/ui/separator";
import { SbImage } from "@/components/ui/image";

const related = [
  { id: "r1", name: "Merino crew", price: 86 },
  { id: "r2", name: "Wool scarf", price: 64 },
  { id: "r3", name: "Leather belt", price: 54 },
];

const bundle = [
  { id: "b1", name: "Boxy linen shirt", price: 128, locked: true },
  { id: "b2", name: "Wide canvas pant", price: 98, locked: false },
  { id: "b3", name: "Canvas tote", price: 42, locked: false },
];

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-recommendations-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbCheckbox, SbRow, SbCol, SbLabel, SbSeparator, SbImage],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 64rem">
      <section class="d-flex flex-column gap-4">
        <header>
          <p class="fg-3 small mb-1">Complete the look</p>
          <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Bundle and save</h1>
        </header>

        <div class="border p-4 d-flex flex-column gap-3">
          @for (item of bundle; track item.id) {
            <div class="d-flex align-items-center gap-3">
              <input
                type="checkbox"
                sbCheckbox
                [id]="'bundle-' + item.id"
                [checked]="picked().includes(item.id)"
                [disabled]="item.locked"
                (change)="toggle(item.id, item.locked)"
              />
              <div
                class="ratio-1x1 position-relative overflow-hidden d-block border flex-shrink-0"
                style="inline-size: 3.5rem"
              >
                <img sbImage src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
              </div>
              <label sbLabel [attr.for]="'bundle-' + item.id" class="flex-grow-1 mb-0">
                <span class="d-block fw-medium">{{ item.name }}</span>
                <span class="fg-3 small" style="font-variant-numeric: tabular-nums">
                  {{ formatPrice(item.price) }}{{ item.locked ? " · In your cart" : "" }}
                </span>
              </label>
            </div>
          }
          <sb-separator />
          <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div>
              <p class="mb-0 fw-medium" style="font-variant-numeric: tabular-nums">{{ formatPrice(displayTotal()) }}</p>
              @if (picked().length === 3) {
                <p class="fg-3 small mb-0">Save $26 versus buying separately.</p>
              } @else {
                <p class="fg-3 small mb-0">Select all three for the bundle price.</p>
              }
            </div>
            <button sbButton type="button" [disabled]="picked().length === 0">Add selected</button>
          </div>
        </div>
      </section>

      <section class="d-flex flex-column gap-4">
        <header>
          <p class="fg-3 small mb-1">You may also like</p>
          <h2 class="h4 mb-0" style="letter-spacing: -0.03em">Recommendations</h2>
        </header>
        <div sbRow [cols]="{ base: 1, md: 3 }" [gutter]="4">
          @for (item of related; track item.id) {
            <div sbCol>
              <article class="d-flex flex-column gap-2 h-100">
                <a href="#" class="ratio-1x1 position-relative overflow-hidden d-block border text-decoration-none">
                  <img sbImage src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
                </a>
                <a href="#" class="fw-medium text-decoration-none" style="color: inherit">{{ item.name }}</a>
                <p class="mb-0" style="font-variant-numeric: tabular-nums">{{ formatPrice(item.price) }}</p>
                <button sbButton type="button" variant="outline" size="sm" class="align-self-start">Add to cart</button>
              </article>
            </div>
          }
        </div>
      </section>
    </main>
  `,
})
export class RecommendationsPage {
  protected readonly related = related;
  protected readonly bundle = bundle;
  protected readonly formatPrice = formatPrice;
  protected readonly picked = signal<string[]>(["b1", "b2", "b3"]);

  protected readonly bundleTotal = computed(() =>
    bundle.filter((item) => this.picked().includes(item.id)).reduce((sum, item) => sum + item.price, 0),
  );
  protected readonly displayTotal = computed(() => (this.picked().length === 3 ? 242 : this.bundleTotal()));

  protected toggle(id: string, locked: boolean) {
    if (locked) return;
    this.picked.update((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }
}
