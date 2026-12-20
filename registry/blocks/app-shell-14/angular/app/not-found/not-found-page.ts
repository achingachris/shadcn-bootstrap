import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideArrowLeft, LucideArrowRight } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";

const links = [
  ["Projects", "Return to your active briefs and reviews."],
  ["Documentation", "Read guides for tokens, layouts, and APIs."],
  ["Service status", "Check real-time availability across regions."],
] as const;

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-not-found-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowLeft, LucideArrowRight, SbButton],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
      <section class="w-100 d-flex flex-column gap-5" style="max-width: 46rem">
        <p
          class="mb-0 fw-semibold"
          style="font-size: clamp(4.5rem, 14vw, 8.5rem); letter-spacing: -0.06em; line-height: 0.88; font-variant-numeric: tabular-nums"
        >
          404
        </p>

        <div style="max-width: 32rem">
          <h1 class="h2 mb-2" style="letter-spacing: -0.04em">This page does not exist.</h1>
          <p class="fg-3 mb-0">
            The link may have moved, expired, or never existed. Pick a destination below or return to the workspace.
          </p>
        </div>

        <div class="d-flex flex-wrap gap-2">
          <a sbButton href="#">
            <svg lucideArrowLeft [size]="15" aria-hidden="true"></svg>
            Back to workspace
          </a>
          <a sbButton variant="outline" href="#">Contact support</a>
        </div>

        <ul class="list-unstyled mb-0">
          @for (link of links; track link[0]) {
            <li class="border-top">
              <a href="#" class="py-3 d-flex align-items-center justify-content-between gap-3 text-decoration-none fg-body">
                <div>
                  <span class="fw-medium d-block">{{ link[0] }}</span>
                  <span class="fg-3 small">{{ link[1] }}</span>
                </div>
                <svg lucideArrowRight [size]="15" class="fg-3 flex-shrink-0" aria-hidden="true"></svg>
              </a>
            </li>
          }
        </ul>
      </section>
    </main>
  `,
})
export class NotFoundPage {
  protected readonly links = links;
}
