import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideShoppingBag, LucideTrash } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbSeparator } from "@/components/ui/separator";
import { SbImage } from "@/components/ui/image";
import { SbSheetImports } from "@/components/ui/sheet";

type Line = { id: string; name: string; meta: string; price: number; qty: number };

const seed: Line[] = [
  { id: "1", name: "Linen overshirt", meta: "Sand · M", price: 128, qty: 1 },
  { id: "2", name: "Canvas tote", meta: "Natural", price: 42, qty: 2 },
];

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

// The checkout link is a plain <a> so the block runs without a router; with the Angular router, give it routerLink.
// LucideTrash is lucide-react's Trash2 (@lucide/angular renamed it; lucideTrash2 is its deprecated alias).
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-cart-drawer-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideShoppingBag, LucideTrash, SbButton, SbSeparator, SbImage, SbSheetImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 40rem">
      <header class="d-flex align-items-center justify-content-between border-bottom pb-3 mb-4">
        <span class="fw-semibold">Acme</span>
        <sb-sheet id="cart-drawer">
          <button
            sbButton
            sbSheetTrigger
            type="button"
            variant="outline"
            size="sm"
            [attr.aria-label]="'Open cart, ' + count() + ' items'"
          >
            <svg lucideShoppingBag [size]="16" aria-hidden="true"></svg>
            Cart ({{ count() }})
          </button>
          <dialog sbSheetContent side="right" class="d-flex flex-column">
            <sb-sheet-header>
              <h2 sbSheetTitle>Your cart</h2>
              <p sbSheetDescription>
                {{ count() === 0 ? "No items yet." : count() + (count() === 1 ? " item" : " items") }}
              </p>
            </sb-sheet-header>

            <div class="flex-grow-1 overflow-y-auto d-flex flex-column gap-3 py-3">
              @if (lines().length === 0) {
                <p class="fg-3 mb-0">Your cart is empty.</p>
              } @else {
                @for (line of lines(); track line.id) {
                  <div class="d-flex gap-3">
                    <div class="ratio-1x1 position-relative overflow-hidden d-block border flex-shrink-0" style="inline-size: 4.5rem">
                      <img sbImage src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
                    </div>
                    <div class="flex-grow-1 min-w-0">
                      <p class="mb-0 fw-medium text-truncate">{{ line.name }}</p>
                      <p class="fg-3 small mb-1">{{ line.meta }}</p>
                      <p class="small mb-0" style="font-variant-numeric: tabular-nums">
                        {{ formatPrice(line.price) }} · Qty {{ line.qty }}
                      </p>
                    </div>
                    <button
                      sbButton
                      type="button"
                      variant="ghost"
                      size="sm"
                      [attr.aria-label]="'Remove ' + line.name"
                      (click)="remove(line.id)"
                    >
                      <svg lucideTrash [size]="14" aria-hidden="true"></svg>
                    </button>
                  </div>
                }
              }
            </div>

            <sb-separator />
            <div class="d-flex justify-content-between py-3" style="font-variant-numeric: tabular-nums">
              <span>Subtotal</span>
              <span class="fw-medium">{{ formatPrice(subtotal()) }}</span>
            </div>
            <sb-sheet-footer class="d-flex flex-column gap-2">
              @if (lines().length > 0) {
                <a sbButton href="#">Checkout</a>
              } @else {
                <button sbButton type="button" disabled>Checkout</button>
              }
              <button sbButton sbSheetClose type="button" variant="outline">Continue shopping</button>
            </sb-sheet-footer>
          </dialog>
        </sb-sheet>
      </header>
      <p class="fg-3 mb-0">Open the cart from the header to review line items and the subtotal.</p>
    </main>
  `,
})
export class CartDrawerPage {
  protected readonly formatPrice = formatPrice;
  protected readonly lines = signal<Line[]>(seed);
  protected readonly subtotal = computed(() => this.lines().reduce((sum, line) => sum + line.price * line.qty, 0));
  protected readonly count = computed(() => this.lines().reduce((sum, line) => sum + line.qty, 0));

  protected remove(id: string) {
    this.lines.update((prev) => prev.filter((item) => item.id !== id));
  }
}
