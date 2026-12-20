import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbCheckbox } from "@/components/ui/checkbox";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbImage } from "@/components/ui/image";
import { SbLabel } from "@/components/ui/label";
import { SbSeparator } from "@/components/ui/separator";

type Product = {
  id: string;
  name: string;
  price: number;
  color: string;
  size: string;
};

const catalog: Product[] = [
  { id: "1", name: "Canvas chore coat", price: 168, color: "Olive", size: "M" },
  { id: "2", name: "Soft shell jacket", price: 210, color: "Black", size: "L" },
  { id: "3", name: "Field jacket", price: 195, color: "Sand", size: "S" },
  { id: "4", name: "Quilted liner", price: 140, color: "Black", size: "M" },
  { id: "5", name: "Rain shell", price: 220, color: "Olive", size: "L" },
  { id: "6", name: "Utility blazer", price: 248, color: "Sand", size: "M" },
];

const colors = ["Black", "Olive", "Sand"] as const;
const sizes = ["S", "M", "L"] as const;

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

function toggle(list: string[], value: string) {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-category-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbCheckbox, SbRow, SbCol, SbImage, SbLabel, SbSeparator],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 74rem">
      <header class="mb-5 border-bottom pb-4">
        <p class="fg-3 small mb-1">Outerwear</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Jackets</h1>
        <p class="fg-3 mb-0" style="font-variant-numeric: tabular-nums">{{ filtered().length }} products</p>
      </header>

      <div sbRow [gutter]="6">
        <div sbCol [span]="12" [lg]="3">
          <aside class="d-flex flex-column gap-4 lg:sticky-top" style="top: 1.5rem">
            <div>
              <h2 class="h6 mb-3">Color</h2>
              <div class="d-flex flex-column gap-2">
                @for (color of colors; track color) {
                  <div class="d-flex align-items-center gap-2">
                    <input
                      type="checkbox"
                      sbCheckbox
                      [id]="'color-' + color"
                      [checked]="selectedColors().includes(color)"
                      (change)="selectedColors.set(toggle(selectedColors(), color))"
                    />
                    <label sbLabel [attr.for]="'color-' + color">{{ color }}</label>
                  </div>
                }
              </div>
            </div>
            <sb-separator />
            <div>
              <h2 class="h6 mb-3">Size</h2>
              <div class="d-flex flex-column gap-2">
                @for (size of sizes; track size) {
                  <div class="d-flex align-items-center gap-2">
                    <input
                      type="checkbox"
                      sbCheckbox
                      [id]="'size-' + size"
                      [checked]="selectedSizes().includes(size)"
                      (change)="selectedSizes.set(toggle(selectedSizes(), size))"
                    />
                    <label sbLabel [attr.for]="'size-' + size">{{ size }}</label>
                  </div>
                }
              </div>
            </div>
            @if (selectedColors().length > 0 || selectedSizes().length > 0) {
              <button sbButton type="button" variant="outline" size="sm" (click)="clearFilters()">Clear filters</button>
            }
          </aside>
        </div>
        <div sbCol [span]="12" [lg]="9">
          @if (filtered().length === 0) {
            <div class="border-top pt-4">
              <h2 class="h5 mb-2">No matches</h2>
              <p class="fg-3 mb-3">Try clearing a filter to see more jackets.</p>
              <button sbButton type="button" variant="outline" (click)="clearFilters()">Clear filters</button>
            </div>
          } @else {
            <div sbRow [cols]="{ base: 2, md: 3 }" [gutter]="4">
              @for (product of filtered(); track product.id) {
                <div sbCol>
                  <article class="d-flex flex-column gap-2 h-100">
                    <a href="#" class="position-relative overflow-hidden d-block border bg-2 text-decoration-none" style="aspect-ratio: 3 / 4" [attr.aria-label]="product.name">
                      <img sbImage src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
                    </a>
                    <a href="#" class="fw-medium text-decoration-none" style="color: inherit">{{ product.name }}</a>
                    <p class="fg-3 small mb-0">{{ product.color }} · {{ product.size }}</p>
                    <p class="mb-0" style="font-variant-numeric: tabular-nums">{{ formatPrice(product.price) }}</p>
                  </article>
                </div>
              }
            </div>
          }
        </div>
      </div>
    </main>
  `,
})
export class CategoryPage {
  protected readonly colors = colors;
  protected readonly sizes = sizes;
  protected readonly formatPrice = formatPrice;
  protected readonly toggle = toggle;

  protected readonly selectedColors = signal<string[]>([]);
  protected readonly selectedSizes = signal<string[]>([]);

  protected readonly filtered = computed(() => {
    const selectedColors = this.selectedColors();
    const selectedSizes = this.selectedSizes();
    return catalog.filter(
      (product) =>
        (selectedColors.length === 0 || selectedColors.includes(product.color)) &&
        (selectedSizes.length === 0 || selectedSizes.includes(product.size)),
    );
  });

  protected clearFilters() {
    this.selectedColors.set([]);
    this.selectedSizes.set([]);
  }
}
