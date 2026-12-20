import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideChevronLeft, LucideChevronRight } from "@lucide/angular";

import { SbButton } from "@/components/ui/button";
import { SbImage } from "@/components/ui/image";

const slides = [
  { id: "1", caption: "Entrance hall after the remodel" },
  { id: "2", caption: "Reading nook under the stair" },
  { id: "3", caption: "Kitchen island from the garden door" },
  { id: "4", caption: "Studio loft with north light" },
  { id: "5", caption: "Courtyard at blue hour" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-carousel-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideChevronLeft, LucideChevronRight, SbButton, SbImage],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div class="mx-auto d-flex flex-column gap-4" style="max-width: 48rem">
        <header class="d-flex align-items-end justify-content-between gap-3">
          <div>
            <h1 class="h2 mb-1" style="letter-spacing: -0.03em">Project stills</h1>
            <p class="fg-3 mb-0">{{ current().caption }}</p>
          </div>
          <p class="fg-3 small mb-0 font-tabular-nums" aria-live="polite">{{ index() + 1 }} / {{ total }}</p>
        </header>

        <div class="stage">
          <img sbImage fluid src="/placeholder.svg" [alt]="current().caption" />
        </div>

        <div class="d-flex align-items-center justify-content-between gap-3">
          <button sbButton type="button" variant="outline" size="icon" aria-label="Previous slide" (click)="go(index() - 1)">
            <svg lucideChevronLeft aria-hidden="true"></svg>
          </button>
          <div class="thumbs" role="tablist" aria-label="Slide thumbnails">
            @for (slide of slides; track slide.id; let slideIndex = $index) {
              <button
                type="button"
                class="thumb"
                role="tab"
                [attr.aria-current]="slideIndex === index() ? 'true' : null"
                [attr.aria-label]="'Show slide ' + (slideIndex + 1) + ': ' + slide.caption"
                (click)="index.set(slideIndex)"
              >
                <img sbImage fluid src="/placeholder.svg" alt="" />
              </button>
            }
          </div>
          <button sbButton type="button" variant="outline" size="icon" aria-label="Next slide" (click)="go(index() + 1)">
            <svg lucideChevronRight aria-hidden="true"></svg>
          </button>
        </div>
      </div>
    </section>
  `,
  styles: `
    @layer custom {
      .stage {
        position: relative;
        overflow: hidden;
        border: 1px solid var(--border);
        background: var(--background);
      }

      .stage img {
        display: block;
        width: 100%;
        aspect-ratio: 16 / 10;
        object-fit: cover;
      }

      .thumbs {
        display: grid;
        grid-template-columns: repeat(5, minmax(0, 1fr));
        gap: 0.5rem;
      }

      .thumb {
        padding: 0;
        border: 1px solid var(--border);
        background: transparent;
        cursor: pointer;
      }

      .thumb img {
        display: block;
        width: 100%;
        aspect-ratio: 1;
        object-fit: cover;
        opacity: 0.7;
      }

      .thumb[aria-current="true"] {
        outline: 2px solid var(--foreground);
        outline-offset: 2px;
      }

      .thumb[aria-current="true"] img,
      .thumb:hover img,
      .thumb:focus-visible img {
        opacity: 1;
      }

      @media (prefers-reduced-motion: no-preference) {
        .thumb img {
          transition: opacity 150ms ease;
        }
      }
    }
  `,
})
export class CarouselPage {
  protected readonly slides = slides;
  protected readonly total = slides.length;
  protected readonly index = signal(0);
  protected readonly current = computed(() => slides[this.index()]!);

  protected go(next: number) {
    this.index.set((next + this.total) % this.total);
  }
}
