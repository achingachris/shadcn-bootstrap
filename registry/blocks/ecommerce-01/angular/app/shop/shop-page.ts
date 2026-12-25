import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbImage } from "@/components/ui/image";
import { SbNativeSelectImports } from "@/components/ui/native-select";

type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  badge?: string;
};

const products: Product[] = [
  { id: "p1", name: "Linen overshirt", price: 128, category: "Tops", badge: "New" },
  { id: "p2", name: "Wide canvas pant", price: 98, category: "Bottoms" },
  { id: "p3", name: "Merino crew", price: 86, category: "Tops" },
  { id: "p4", name: "Leather belt", price: 54, category: "Accessories" },
  { id: "p5", name: "Wool overcoat", price: 320, category: "Outerwear", badge: "Sale" },
  { id: "p6", name: "Canvas tote", price: 42, category: "Accessories" },
  { id: "p7", name: "Pleated skirt", price: 110, category: "Bottoms" },
  { id: "p8", name: "Ribbed tank", price: 36, category: "Tops" },
];

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-shop-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbBadge, SbButton, SbFieldImports, SbRow, SbCol, SbImage, SbNativeSelectImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 72rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 border-bottom pb-4">
        <div>
          <p class="fg-3 small mb-1">Shop</p>
          <h1 class="h2 mb-1" style="letter-spacing: -0.04em">All products</h1>
          <p class="fg-3 mb-0" style="font-variant-numeric: tabular-nums">{{ sorted().length }} results</p>
        </div>
        <sb-field class="mb-0 w-auto" style="min-width: 12rem">
          <label sbFieldLabel for="product-sort">Sort by</label>
          <select
            sbNativeSelect
            id="product-sort"
            #sortSelect
            [value]="sort()"
            (change)="sort.set(sortSelect.value)"
            aria-label="Sort products"
          >
            <option sbNativeSelectOption value="featured">Featured</option>
            <option sbNativeSelectOption value="price-asc">Price: low to high</option>
            <option sbNativeSelectOption value="price-desc">Price: high to low</option>
            <option sbNativeSelectOption value="name">Name</option>
          </select>
        </sb-field>
      </header>

      <div sbRow [cols]="{ base: 2, md: 3, lg: 4 }" [gutter]="4">
        @for (product of sorted(); track product.id) {
          <div sbCol>
            <article class="d-flex flex-column gap-3 h-100">
              <a href="#" class="ratio-1x1 position-relative overflow-hidden d-block border bg-2 text-decoration-none position-relative">
                <img sbImage src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
                @if (product.badge) {
                  <span sbBadge class="position-absolute top-0 start-0 m-2">{{ product.badge }}</span>
                }
              </a>
              <div class="d-flex flex-column gap-1">
                <p class="fg-3 small mb-0">{{ product.category }}</p>
                <a href="#" class="fw-medium text-decoration-none" style="color: inherit">{{ product.name }}</a>
                <p class="mb-0" style="font-variant-numeric: tabular-nums">{{ formatPrice(product.price) }}</p>
              </div>
              <button sbButton type="button" variant="outline" size="sm" class="align-self-start">View</button>
            </article>
          </div>
        }
      </div>
    </main>
  `,
})
export class ShopPage {
  protected readonly sort = signal("featured");
  protected readonly formatPrice = formatPrice;

  protected readonly sorted = computed(() => {
    const list = [...products];
    const sort = this.sort();
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  });
}
