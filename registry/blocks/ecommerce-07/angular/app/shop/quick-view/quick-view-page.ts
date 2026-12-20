import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbDialogImports } from "@/components/ui/dialog";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbLabel } from "@/components/ui/label";
import { SbImage } from "@/components/ui/image";

const sizes = ["S", "M", "L"];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-quick-view-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbDialogImports, SbRow, SbCol, SbLabel, SbImage],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
      <header>
        <p class="fg-3 small mb-1">Product grid preview</p>
        <h1 class="h4 mb-0" style="letter-spacing: -0.03em">Open quick view from a card</h1>
      </header>

      <article class="d-flex flex-column gap-3">
        <div class="ratio-1x1 position-relative overflow-hidden d-block border">
          <img sbImage src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
        </div>
        <div>
          <p class="fw-medium mb-1">Pleated midi skirt</p>
          <p class="mb-0" style="font-variant-numeric: tabular-nums">$110</p>
        </div>

        <sb-dialog id="product-quick-view">
          <button sbButton sbDialogTrigger type="button" variant="outline">Quick view</button>
          <dialog sbDialogContent class="dialog-lg">
            <sb-dialog-header>
              <h2 sbDialogTitle>Pleated midi skirt</h2>
              <p sbDialogDescription>Pick a size and add it without leaving the grid.</p>
            </sb-dialog-header>
            <div sbRow [gutter]="4" class="mb-3">
              <div sbCol [span]="12" [md]="6">
                <div class="ratio-1x1 position-relative overflow-hidden d-block border">
                  <img sbImage src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
                </div>
              </div>
              <div sbCol [span]="12" [md]="6">
                <p class="fs-lg mb-3" style="font-variant-numeric: tabular-nums">$110</p>
                <label sbLabel class="mb-2 d-block">Size</label>
                <div class="d-flex flex-wrap gap-2 mb-3" role="radiogroup" aria-label="Size">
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
                <p class="fg-3 small mb-0">In stock · ships in 2 days</p>
              </div>
            </div>
            <sb-dialog-footer>
              <button sbButton sbDialogClose type="button" variant="outline">Close</button>
              <button sbButton type="button" (click)="addToCart()">{{ added() ? "Added" : "Add to cart" }}</button>
            </sb-dialog-footer>
          </dialog>
        </sb-dialog>
      </article>
    </main>
  `,
})
export class QuickViewPage {
  protected readonly sizes = sizes;
  protected readonly size = signal("M");
  protected readonly added = signal(false);

  protected addToCart() {
    this.added.set(true);
    window.setTimeout(() => this.added.set(false), 1600);
  }
}
