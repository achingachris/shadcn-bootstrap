import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideShoppingBag, LucideTrash2 } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbImage } from "@/components/ui/image";

type Item = { id: string; name: string; price: string; meta: string };

const seed: Item[] = [
  { id: "1", name: "Wool overcoat", price: "$320", meta: "Charcoal" },
  { id: "2", name: "Pleated skirt", price: "$110", meta: "Ink" },
  { id: "3", name: "Leather belt", price: "$54", meta: "Black" },
  { id: "4", name: "Ribbed tank", price: "$36", meta: "White" },
];

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-wishlist-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideShoppingBag, LucideTrash2, SbButton, SbRow, SbCol, SbImage],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 64rem">
      <header class="border-bottom pb-4">
        <p class="fg-3 small mb-1">Saved</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Wishlist</h1>
        <p class="fg-3 mb-0" style="font-variant-numeric: tabular-nums">
          {{ items().length }} item{{ items().length === 1 ? "" : "s" }}
        </p>
      </header>

      @if (items().length === 0) {
        <div class="d-flex flex-column gap-3">
          <p class="mb-0">Nothing saved yet.</p>
          <a sbButton href="#" class="align-self-start">Browse products</a>
        </div>
      } @else {
        <div sbRow [cols]="{ base: 1, md: 2 }" [gutter]="4">
          @for (item of items(); track item.id) {
            <div sbCol>
              <article class="d-flex gap-3 border p-3 h-100">
                <div
                  class="ratio-1x1 position-relative overflow-hidden d-block border flex-shrink-0"
                  style="inline-size: 6rem"
                >
                  <img sbImage src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
                </div>
                <div class="d-flex flex-column gap-2 flex-grow-1 min-w-0">
                  <div>
                    <p class="mb-0 fw-medium text-truncate">{{ item.name }}</p>
                    <p class="fg-3 small mb-0">{{ item.meta }}</p>
                    <p class="mb-0 mt-1" style="font-variant-numeric: tabular-nums">{{ item.price }}</p>
                  </div>
                  <div class="d-flex flex-wrap gap-2 mt-auto">
                    <button sbButton type="button" size="sm" (click)="moveToCart(item.id)">
                      <svg lucideShoppingBag [size]="14" aria-hidden="true"></svg>
                      {{ moved() === item.id ? "Moved" : "Move to cart" }}
                    </button>
                    <button
                      sbButton
                      type="button"
                      size="sm"
                      variant="ghost"
                      [attr.aria-label]="'Remove ' + item.name"
                      (click)="remove(item.id)"
                    >
                      <svg lucideTrash2 [size]="14" aria-hidden="true"></svg>
                    </button>
                  </div>
                </div>
              </article>
            </div>
          }
        </div>
      }
    </main>
  `,
})
export class WishlistPage {
  protected readonly items = signal<Item[]>(seed);
  protected readonly moved = signal<string | null>(null);

  protected remove(id: string) {
    this.items.update((prev) => prev.filter((row) => row.id !== id));
  }

  protected moveToCart(id: string) {
    this.moved.set(id);
    this.remove(id);
  }
}
