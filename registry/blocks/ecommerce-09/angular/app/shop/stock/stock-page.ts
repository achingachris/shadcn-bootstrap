import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbImage } from "@/components/ui/image";

const items = [
  {
    id: "in",
    name: "Crew socks",
    price: "$14",
    status: "In stock",
    detail: "Ships today",
    badge: "default" as const,
    cta: "Add to cart",
  },
  {
    id: "low",
    name: "Cap toe oxford",
    price: "$210",
    status: "Only 3 left",
    detail: "Low stock",
    badge: "secondary" as const,
    cta: "Add to cart",
  },
  {
    id: "back",
    name: "Structured tote",
    price: "$96",
    status: "Back-order",
    detail: "Ships in 3 weeks",
    badge: "outline" as const,
    cta: "Pre-order",
  },
  {
    id: "out",
    name: "Waxed field coat",
    price: "$340",
    status: "Sold out",
    detail: "Notify when available",
    badge: "destructive" as const,
    cta: "Notify me",
  },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-stock-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbBadge, SbButton, SbRow, SbCol, SbImage],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 64rem">
      <header class="border-bottom pb-4">
        <p class="fg-3 small mb-1">Inventory</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Stock indicators</h1>
      </header>

      <div sbRow [cols]="{ base: 1, md: 2 }" [gutter]="4">
        @for (item of items; track item.id) {
          <div sbCol>
            <article class="border p-4 h-100 d-flex gap-3">
              <div class="ratio-1x1 position-relative overflow-hidden d-block border flex-shrink-0" style="inline-size: 6rem">
                <img sbImage src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
              </div>
              <div class="d-flex flex-column gap-2 flex-grow-1 min-w-0">
                <div class="d-flex flex-wrap align-items-center gap-2">
                  <h2 class="h6 mb-0 text-truncate">{{ item.name }}</h2>
                  <span sbBadge [variant]="item.badge">{{ item.status }}</span>
                </div>
                <p class="fg-3 small mb-0">{{ item.detail }}</p>
                <p class="mb-0" style="font-variant-numeric: tabular-nums">{{ item.price }}</p>
                <button
                  sbButton
                  type="button"
                  size="sm"
                  [variant]="item.id === 'out' ? 'outline' : 'default'"
                  class="align-self-start mt-auto"
                >
                  {{ item.cta }}
                </button>
              </div>
            </article>
          </div>
        }
      </div>
    </main>
  `,
})
export class StockPage {
  protected readonly items = items;
}
