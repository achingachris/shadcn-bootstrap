import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideMapPin, LucideNavigation, LucideStar } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";

type Snap = "peek" | "half" | "full";

const places = [
  { id: "p1", name: "Harbor Roasters", meta: "Cafe · 0.2 mi", rating: "4.8" },
  { id: "p2", name: "Pier Market", meta: "Groceries · 0.4 mi", rating: "4.5" },
  { id: "p3", name: "North Lookout", meta: "Park · 0.7 mi", rating: "4.9" },
  { id: "p4", name: "Lantern Books", meta: "Shop · 0.9 mi", rating: "4.6" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-map-sheet-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideMapPin, LucideNavigation, LucideStar, SbBadge, SbButton],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center p-4 bg-1">
      <div class="frame" aria-label="Phone preview">
        <div class="map" aria-hidden="true">
          <div class="pin">
            <svg lucideMapPin [size]="16"></svg>
          </div>
          <div class="position-absolute top-0 start-0 end-0 p-3 d-flex justify-content-between gap-2">
            <span sbBadge variant="secondary">Live map</span>
            <button sbButton type="button" size="icon-sm" variant="secondary" aria-label="Recenter map">
              <svg lucideNavigation [size]="14" aria-hidden="true"></svg>
            </button>
          </div>
        </div>

        <section
          class="sheet"
          [class.sheetPeek]="snap() === 'peek'"
          [class.sheetHalf]="snap() === 'half'"
          [class.sheetFull]="snap() === 'full'"
          aria-label="Nearby places"
          [attr.aria-expanded]="snap() !== 'peek'"
        >
          <div class="handle" aria-hidden="true"></div>
          <div class="px-3 pb-2 d-flex align-items-center justify-content-between gap-2">
            <div>
              <h1 class="h6 mb-0">Nearby</h1>
              <p class="fg-3 small mb-0">4 places within a mile</p>
            </div>
            <div class="d-flex gap-2" role="group" aria-label="Sheet height">
              @for (level of levels; track level) {
                <button
                  sbButton
                  type="button"
                  size="sm"
                  [variant]="snap() === level ? 'default' : 'outline'"
                  [attr.aria-pressed]="snap() === level"
                  (click)="snap.set(level)"
                >
                  {{ level }}
                </button>
              }
            </div>
          </div>

          <div class="sheetBody px-3 pb-4">
            <ul class="list-unstyled mb-0">
              @for (place of places; track place.id; let index = $index) {
                <li class="py-3 d-flex align-items-center justify-content-between gap-3" [class.border-top]="index > 0">
                  <div>
                    <p class="mb-0 fw-medium">{{ place.name }}</p>
                    <p class="fg-3 small mb-0">{{ place.meta }}</p>
                  </div>
                  <span class="d-inline-flex align-items-center gap-1 small">
                    <svg lucideStar [size]="14" aria-hidden="true"></svg>
                    {{ place.rating }}
                  </span>
                </li>
              }
            </ul>
          </div>
        </section>
      </div>
    </main>
  `,
  styles: `
    @layer custom {
      .frame {
        width: 100%;
        max-width: 375px;
        height: 720px;
        margin-inline: auto;
        border: 1px solid var(--border);
        border-radius: 1.75rem;
        overflow: hidden;
        position: relative;
        background: var(--background);
        box-shadow: 0 0 0 1px color-mix(in oklab, var(--foreground) 6%, transparent);
      }

      .map {
        position: absolute;
        inset: 0;
        background:
          linear-gradient(180deg, color-mix(in oklab, var(--primary) 12%, transparent), transparent 42%),
          repeating-linear-gradient(
            0deg,
            transparent,
            transparent 27px,
            color-mix(in oklab, var(--border) 70%, transparent) 28px
          ),
          repeating-linear-gradient(
            90deg,
            transparent,
            transparent 27px,
            color-mix(in oklab, var(--border) 70%, transparent) 28px
          ),
          var(--muted);
      }

      .pin {
        position: absolute;
        top: 38%;
        left: 52%;
        transform: translate(-50%, -100%);
        width: 2.25rem;
        height: 2.25rem;
        border-radius: 999px;
        display: grid;
        place-items: center;
        background: var(--foreground);
        color: var(--background);
      }

      .sheet {
        position: absolute;
        inset-inline: 0;
        bottom: 0;
        display: flex;
        flex-direction: column;
        background: var(--background);
        border-top: 1px solid var(--border);
        border-radius: 1.25rem 1.25rem 0 0;
        transition: height 220ms ease;
        z-index: 2;
      }

      .sheetPeek {
        height: 28%;
      }

      .sheetHalf {
        height: 52%;
      }

      .sheetFull {
        height: 86%;
      }

      .handle {
        width: 2.5rem;
        height: 0.25rem;
        border-radius: 999px;
        background: color-mix(in oklab, var(--foreground) 22%, transparent);
        margin: 0.625rem auto 0.25rem;
      }

      .sheetBody {
        overflow: auto;
        flex: 1;
        min-height: 0;
        overscroll-behavior: contain;
      }

      @media (prefers-reduced-motion: reduce) {
        .sheet {
          transition: none;
        }
      }
    }
  `,
})
export class MapSheetPage {
  protected readonly places = places;
  protected readonly levels: Snap[] = ["peek", "half", "full"];
  protected readonly snap = signal<Snap>("half");
}
