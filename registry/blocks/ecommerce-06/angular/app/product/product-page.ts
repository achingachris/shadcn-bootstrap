import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideHeart } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbDialogImports } from "@/components/ui/dialog";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbImage } from "@/components/ui/image";
import { SbLabel } from "@/components/ui/label";
import { SbSeparator } from "@/components/ui/separator";
import { SbTableImports } from "@/components/ui/table";

const images = ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg"];
const colors = [
  { id: "sand", label: "Sand" },
  { id: "ink", label: "Ink" },
  { id: "clay", label: "Clay" },
];
const sizes = ["XS", "S", "M", "L", "XL"];
const sizeChart = [
  ["XS", "34", "27"],
  ["S", "36", "28"],
  ["M", "38", "29"],
  ["L", "41", "30"],
  ["XL", "44", "31"],
];

// The product route: give it a path with a parameter (path: "product/:slug") in your routes.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-product-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideHeart, SbButton, SbDialogImports, SbRow, SbCol, SbImage, SbLabel, SbSeparator, SbTableImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 72rem">
      <div sbRow [gutter]="6">
        <div sbCol [span]="12" [lg]="7">
          <div class="d-flex flex-column gap-3">
            <div class="ratio-1x1 position-relative overflow-hidden d-block border bg-2">
              <img sbImage [src]="images[activeImage()]" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
            </div>
            <div class="d-flex gap-2" role="list">
              @for (src of images; track $index; let index = $index) {
                <button
                  type="button"
                  role="listitem"
                  class="border p-0 overflow-hidden"
                  style="inline-size: 4.5rem; block-size: 4.5rem; outline-offset: 2px"
                  [style.outline]="activeImage() === index ? '2px solid var(--foreground)' : null"
                  [attr.aria-label]="'Show image ' + (index + 1)"
                  [attr.aria-current]="activeImage() === index"
                  (click)="activeImage.set(index)"
                >
                  <img sbImage fluid [src]="src" alt="" class="w-100 h-100 object-fit-cover" />
                </button>
              }
            </div>
          </div>
        </div>
        <div sbCol [span]="12" [lg]="5">
          <div class="d-flex flex-column gap-4">
            <div>
              <p class="fg-3 small mb-1">Essentials</p>
              <h1 class="h2 mb-2" style="letter-spacing: -0.04em">Boxy linen shirt</h1>
              <p class="mb-0 fs-lg" style="font-variant-numeric: tabular-nums">$128</p>
            </div>

            <p class="mb-0">A relaxed shirt in washed linen with a clean collar and soft structure.</p>

            <div>
              <label sbLabel class="mb-2 d-block">Color: {{ colorLabel() }}</label>
              <div class="d-flex flex-wrap gap-2" role="radiogroup" aria-label="Color">
                @for (item of colors; track item.id) {
                  <button
                    type="button"
                    role="radio"
                    [attr.aria-checked]="color() === item.id"
                    class="btn btn-outline"
                    (click)="color.set(item.id)"
                  >
                    {{ item.label }}
                  </button>
                }
              </div>
            </div>

            <div>
              <div class="d-flex align-items-center justify-content-between mb-2">
                <label sbLabel class="mb-0">Size</label>
                <sb-dialog id="size-guide">
                  <button sbButton sbDialogTrigger type="button" variant="link" size="sm" class="px-0">Size guide</button>
                  <dialog sbDialogContent>
                    <sb-dialog-header>
                      <h2 sbDialogTitle>Size guide</h2>
                      <p sbDialogDescription>Body measurements in inches. Pick the closest chest size.</p>
                    </sb-dialog-header>
                    <sb-table>
                      <thead sbTableHeader>
                        <tr sbTableRow>
                          <th sbTableHead>Size</th>
                          <th sbTableHead>Chest</th>
                          <th sbTableHead>Length</th>
                        </tr>
                      </thead>
                      <tbody sbTableBody>
                        @for (row of sizeChart; track row[0]) {
                          <tr sbTableRow>
                            <td sbTableCell>{{ row[0] }}</td>
                            <td sbTableCell>{{ row[1] }}</td>
                            <td sbTableCell>{{ row[2] }}</td>
                          </tr>
                        }
                      </tbody>
                    </sb-table>
                    <sb-dialog-footer>
                      <button sbButton sbDialogClose type="button" variant="outline">Close</button>
                    </sb-dialog-footer>
                  </dialog>
                </sb-dialog>
              </div>
              <div class="d-flex flex-wrap gap-2" role="radiogroup" aria-label="Size">
                @for (item of sizes; track item) {
                  <button
                    type="button"
                    role="radio"
                    [attr.aria-checked]="size() === item"
                    [class]="'btn ' + (size() === item ? 'btn-solid' : 'btn-outline')"
                    (click)="size.set(item)"
                  >
                    {{ item }}
                  </button>
                }
              </div>
            </div>

            <sb-separator />

            <div class="d-flex flex-wrap gap-2">
              <button sbButton type="button" class="flex-grow-1" (click)="addToCart()">{{ added() ? "Added" : "Add to cart" }}</button>
              <button sbButton type="button" variant="outline" aria-label="Save to wishlist">
                <svg lucideHeart [size]="16" aria-hidden="true"></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  `,
})
export class ProductPage {
  protected readonly images = images;
  protected readonly colors = colors;
  protected readonly sizes = sizes;
  protected readonly sizeChart = sizeChart;

  protected readonly activeImage = signal(0);
  protected readonly color = signal("sand");
  protected readonly size = signal("M");
  protected readonly added = signal(false);

  protected readonly colorLabel = computed(() => colors.find((item) => item.id === this.color())?.label);

  protected addToCart() {
    this.added.set(true);
    window.setTimeout(() => this.added.set(false), 1800);
  }
}
