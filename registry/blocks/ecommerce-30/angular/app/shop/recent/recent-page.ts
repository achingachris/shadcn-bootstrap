import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbImage } from "@/components/ui/image";

const recent = [
  { id: "1", name: "Merino crew", price: "$86" },
  { id: "2", name: "Wide canvas pant", price: "$98" },
  { id: "3", name: "Boxy linen shirt", price: "$128" },
  { id: "4", name: "Wool scarf", price: "$64" },
  { id: "5", name: "Canvas tote", price: "$42" },
  { id: "6", name: "Cap toe oxford", price: "$210" },
];

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// The card class is recent-card, not React's module name card: Angular's component styles keep
// class names as written, and Bootstrap's .card would style the item.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-recent-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbImage],
  host: { class: "d-contents" },
  template: `
    <section class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 72rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-2">
        <div>
          <p class="fg-3 small mb-1">Browsing</p>
          <h1 class="h4 mb-0" style="letter-spacing: -0.03em">Recently viewed</h1>
        </div>
        <a sbButton href="#" variant="link" size="sm" class="px-0">Clear history</a>
      </header>

      <div class="scroller" role="list">
        @for (item of recent; track item.id) {
          <article class="recent-card" role="listitem">
            <a href="#" class="text-decoration-none d-flex flex-column gap-2" style="color: inherit">
              <div class="ratio-1x1 position-relative overflow-hidden d-block border">
                <img sbImage src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
              </div>
              <div>
                <p class="mb-0 small fw-medium text-truncate">{{ item.name }}</p>
                <p class="mb-0 small" style="font-variant-numeric: tabular-nums">{{ item.price }}</p>
              </div>
            </a>
          </article>
        }
      </div>
    </section>
  `,
  styles: `
    @layer custom {
      .scroller {
        display: flex;
        gap: 1rem;
        overflow-x: auto;
        padding-block-end: 0.5rem;
        scroll-snap-type: x mandatory;
        -webkit-overflow-scrolling: touch;
      }

      .recent-card {
        flex: 0 0 10.5rem;
        scroll-snap-align: start;
      }

      @media (prefers-reduced-motion: reduce) {
        .scroller {
          scroll-snap-type: none;
        }
      }
    }
  `,
})
export class RecentPage {
  protected readonly recent = recent;
}
