import { ChangeDetectionStrategy, Component } from "@angular/core";

import { SbButton } from "@/components/ui/button";
import { SbSeparator } from "@/components/ui/separator";
import { SbImage } from "@/components/ui/image";

const lines = [
  { id: "1", name: "Linen overshirt", meta: "Sand · M", price: 128 },
  { id: "2", name: "Canvas tote", meta: "Natural", price: 42 },
];

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

const subtotal = lines.reduce((sum, line) => sum + line.price, 0);
const shipping = 12;
const tax = Math.round(subtotal * 0.08 * 100) / 100;
const total = subtotal + shipping + tax;

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-summary-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbSeparator, SbImage],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 26rem">
      <aside class="border p-4 d-flex flex-column gap-3">
        <h1 class="h5 mb-0">Order summary</h1>
        <ul class="list-unstyled d-flex flex-column gap-3 mb-0">
          @for (line of lines; track line.id) {
            <li class="d-flex gap-3">
              <div class="ratio-1x1 position-relative overflow-hidden d-block border flex-shrink-0" style="inline-size: 3.5rem">
                <img sbImage src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
              </div>
              <div class="flex-grow-1 min-w-0">
                <p class="mb-0 small fw-medium text-truncate">{{ line.name }}</p>
                <p class="fg-3 small mb-0">{{ line.meta }}</p>
              </div>
              <p class="small mb-0" style="font-variant-numeric: tabular-nums">{{ formatPrice(line.price) }}</p>
            </li>
          }
        </ul>
        <sb-separator />
        <div class="d-flex flex-column gap-2" style="font-variant-numeric: tabular-nums">
          <div class="d-flex justify-content-between">
            <span class="fg-3">Subtotal</span>
            <span>{{ formatPrice(subtotal) }}</span>
          </div>
          <div class="d-flex justify-content-between">
            <span class="fg-3">Shipping</span>
            <span>{{ formatPrice(shipping) }}</span>
          </div>
          <div class="d-flex justify-content-between">
            <span class="fg-3">Tax</span>
            <span>{{ formatPrice(tax) }}</span>
          </div>
        </div>
        <sb-separator />
        <div class="d-flex justify-content-between fw-medium" style="font-variant-numeric: tabular-nums">
          <span>Total</span>
          <span>{{ formatPrice(total) }}</span>
        </div>
        <a sbButton href="#">Place order</a>
      </aside>
    </main>
  `,
})
export class SummaryPage {
  protected readonly lines = lines;
  protected readonly subtotal = subtotal;
  protected readonly shipping = shipping;
  protected readonly tax = tax;
  protected readonly total = total;
  protected readonly formatPrice = formatPrice;
}
