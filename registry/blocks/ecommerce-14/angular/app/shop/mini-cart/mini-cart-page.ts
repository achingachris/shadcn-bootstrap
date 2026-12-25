import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideShoppingBag } from "@lucide/angular";

import { SbButton } from "@/components/ui/button";
import { SbPopoverImports } from "@/components/ui/popover";
import { SbSeparator } from "@/components/ui/separator";
import { SbImage } from "@/components/ui/image";

const lines = [
  { id: "1", name: "Ribbed tank", meta: "White · S", price: "$36" },
  { id: "2", name: "Wool scarf", meta: "Charcoal", price: "$64" },
];

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do
// (on <sb-popover> too, so the trigger is the header's flex item, as in the React and HTML versions).
@Component({
  selector: "app-mini-cart-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideShoppingBag, SbButton, SbPopoverImports, SbSeparator, SbImage],
  host: { class: "d-contents" },
  template: `
    <header class="border-bottom px-4 py-3 md:px-7 d-flex align-items-center justify-content-between">
      <a href="#" class="fw-semibold text-decoration-none" style="color: inherit">Acme</a>
      <nav class="d-none md:d-flex gap-4 small">
        <a href="#" class="text-decoration-none" style="color: inherit">New</a>
        <a href="#" class="text-decoration-none" style="color: inherit">Women</a>
        <a href="#" class="text-decoration-none" style="color: inherit">Men</a>
      </nav>
      <sb-popover id="mini-cart" class="d-contents">
        <button sbButton sbPopoverTrigger type="button" variant="outline" size="sm" aria-label="Open mini cart, 2 items">
          <svg lucideShoppingBag [size]="16" aria-hidden="true"></svg>
          2
        </button>
        <sb-popover-content align="end" class="p-0" style="min-inline-size: 18rem; max-inline-size: 22rem">
          <sb-popover-header class="px-3 pt-3 pb-2">
            <sb-popover-title>Cart</sb-popover-title>
          </sb-popover-header>
          <div class="d-flex flex-column gap-3 px-3 pb-3">
            @for (line of lines; track line.id) {
              <div class="d-flex gap-2">
                <div class="ratio-1x1 position-relative overflow-hidden d-block border flex-shrink-0" style="inline-size: 3.25rem">
                  <img sbImage src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
                </div>
                <div class="min-w-0 flex-grow-1">
                  <p class="mb-0 small fw-medium text-truncate">{{ line.name }}</p>
                  <p class="fg-3 small mb-0">{{ line.meta }}</p>
                </div>
                <p class="small mb-0" style="font-variant-numeric: tabular-nums">{{ line.price }}</p>
              </div>
            }
            <sb-separator />
            <div class="d-flex justify-content-between small" style="font-variant-numeric: tabular-nums">
              <span>Subtotal</span>
              <span class="fw-medium">$100</span>
            </div>
            <div class="d-grid gap-2">
              <a sbButton href="#" size="sm">Checkout</a>
              <a sbButton href="#" variant="outline" size="sm">View cart</a>
            </div>
          </div>
        </sb-popover-content>
      </sb-popover>
    </header>
  `,
})
export class MiniCartPage {
  protected readonly lines = lines;
}
