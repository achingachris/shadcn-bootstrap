import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideArrowRight } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowRight, SbBadge, SbButton, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="d-flex min-vh-100 flex-column align-items-center justify-content-center gap-5 px-7 py-11 text-center">
      <div class="d-flex flex-column align-items-center gap-4" style="max-width: 40rem">
        <span sbBadge variant="outline">The product, first</span>
        <h1 class="mb-0" style="font-size: clamp(2.25rem, 5vw, 3.75rem); letter-spacing: -0.04em; line-height: 1.05; font-weight: 600">
          Show the app before you explain it
        </h1>
        <p class="fg-3 mb-0" style="font-size: 1.0625rem; line-height: 1.6">
          A framed screenshot under the claim. Replace the frame with a real capture when you have one.
        </p>
        <div class="d-flex flex-wrap justify-content-center gap-2">
          <button sbButton size="lg" class="gap-2">
            Open the app
            <svg lucideArrowRight></svg>
          </button>
          <button sbButton size="lg" variant="outline">Watch a tour</button>
        </div>
      </div>
      <div class="window" style="width: min(100%, 44rem); text-align: start">
        <div class="chrome">
          <span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="url">app.acme.com/overview</span>
        </div>
        <div class="d-flex flex-column gap-4 p-4">
          <div class="d-flex align-items-center justify-content-between gap-3">
            <div>
              <p class="fw-medium mb-0">Website redesign</p>
              <p class="fg-3 small mb-0">Updated this morning by Amina</p>
            </div>
            <span sbBadge variant="secondary">On track</span>
          </div>
          <div sbRow [gutter]="3">
            @for (stat of stats; track stat.label) {
              <div sbCol [span]="4">
                <div class="rounded-6 border p-3">
                  <p class="fg-3 small mb-1">{{ stat.label }}</p>
                  <p class="h4 mb-0">{{ stat.value }}</p>
                </div>
              </div>
            }
          </div>
          <div class="bg-1 rounded-6" style="height: 7rem"></div>
        </div>
      </div>
    </section>
  `,
  styles: `
    @layer custom {
      .window {
        overflow: hidden;
        background: var(--background);
        border: 1px solid var(--border);
        border-radius: calc(var(--radius) + 6px);
        box-shadow: 0 24px 48px oklch(0 0 0 / 8%);
      }

      .chrome {
        display: flex;
        gap: 0.5rem;
        align-items: center;
        height: 2.5rem;
        padding-inline: 0.875rem;
        background: var(--muted);
        border-bottom: 1px solid var(--border);
      }

      .dots {
        display: flex;
        gap: 0.35rem;
      }

      .dots i {
        width: 0.55rem;
        height: 0.55rem;
        background: var(--border);
        border-radius: 999px;
      }

      .url {
        flex: 1;
        padding: 0.15rem 0.6rem;
        font-size: 0.75rem;
        color: var(--muted-foreground);
        text-align: center;
        background: var(--background);
        border-radius: 999px;
      }
    }
  `,
})
export class HomePage {
  protected readonly stats = [
    { label: "Open", value: "12" },
    { label: "In review", value: "4" },
    { label: "Shipped", value: "28" },
  ];
}
