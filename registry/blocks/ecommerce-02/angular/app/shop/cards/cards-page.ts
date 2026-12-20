import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbDialogImports } from "@/components/ui/dialog";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbImage } from "@/components/ui/image";

const cards = [
  {
    id: "simple",
    label: "Simple",
    name: "Cotton tee",
    price: "$32",
    kind: "simple" as const,
  },
  {
    id: "quick",
    label: "Quick view",
    name: "Denim jacket",
    price: "$148",
    kind: "quick" as const,
  },
  {
    id: "hover",
    label: "Hover image",
    name: "Wool scarf",
    price: "$64",
    kind: "hover" as const,
  },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-cards-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbDialogImports, SbRow, SbCol, SbImage],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 64rem">
      <header class="border-bottom pb-4">
        <p class="fg-3 small mb-1">Components</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Product card patterns</h1>
      </header>

      <div sbRow [cols]="{ base: 1, md: 3 }" [gutter]="5">
        @for (card of cards; track card.id) {
          <div sbCol>
            <p class="fg-3 small mb-2">{{ card.label }}</p>
            <article class="d-flex flex-column gap-3">
              @if (card.kind === "hover") {
                <a
                  href="#"
                  class="ratio-1x1 position-relative overflow-hidden d-block border hover-swap"
                  [attr.aria-label]="card.name + ', alternate view on hover'"
                >
                  <img sbImage fluid src="/placeholder.svg" alt="" class="hover-primary" />
                  <img sbImage fluid src="/placeholder.svg" alt="" class="hover-alt" style="filter: invert(0.08)" />
                </a>
              } @else {
                <a href="#" class="ratio-1x1 position-relative overflow-hidden d-block border bg-2 text-decoration-none" [attr.aria-label]="card.name">
                  <img sbImage src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
                </a>
              }
              <div>
                <a href="#" class="fw-medium text-decoration-none d-block" style="color: inherit">{{ card.name }}</a>
                <p class="mb-0 mt-1" style="font-variant-numeric: tabular-nums">{{ card.price }}</p>
              </div>
              @if (card.kind === "quick") {
                <sb-dialog id="quick-view-demo">
                  <button sbButton sbDialogTrigger type="button" variant="outline" size="sm" class="align-self-start">
                    Quick view
                  </button>
                  <dialog sbDialogContent>
                    <sb-dialog-header>
                      <h2 sbDialogTitle>{{ card.name }}</h2>
                      <p sbDialogDescription>A short look at fit and fabric before you open the full page.</p>
                    </sb-dialog-header>
                    <div class="ratio-4x3 position-relative overflow-hidden d-block border mb-3">
                      <img sbImage src="/placeholder.svg" alt="" class="object-fit-cover position-absolute top-0 start-0 w-100 h-100" />
                    </div>
                    <p class="mb-0" style="font-variant-numeric: tabular-nums">{{ card.price }}</p>
                    <sb-dialog-footer>
                      <button sbButton sbDialogClose type="button" variant="outline">Close</button>
                      <button sbButton type="button">Add to cart</button>
                    </sb-dialog-footer>
                  </dialog>
                </sb-dialog>
              } @else {
                <a sbButton variant="outline" size="sm" class="align-self-start" href="#">View</a>
              }
            </article>
          </div>
        }
      </div>
    </main>
  `,
  // The React page's CSS module (page.module.css), with the HTML page's class names.
  styles: `
    @layer custom {
      .hover-swap {
        position: relative;
        overflow: hidden;
      }

      .hover-swap img {
        display: block;
        inline-size: 100%;
        block-size: 100%;
        object-fit: cover;
        transition: opacity 200ms ease;
      }

      .hover-swap .hover-primary,
      .hover-swap .hover-alt {
        position: absolute;
        inset: 0;
      }

      .hover-swap .hover-alt {
        opacity: 0;
      }

      .hover-swap:hover .hover-primary,
      .hover-swap:focus-within .hover-primary {
        opacity: 0;
      }

      .hover-swap:hover .hover-alt,
      .hover-swap:focus-within .hover-alt {
        opacity: 1;
      }

      @media (prefers-reduced-motion: reduce) {
        .hover-swap img {
          transition: none;
        }
      }
    }
  `,
})
export class CardsPage {
  protected readonly cards = cards;
}
