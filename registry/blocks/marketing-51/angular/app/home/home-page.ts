import { ChangeDetectionStrategy, Component } from "@angular/core";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "d-contents" },
  template: `
    <header class="d-flex flex-column justify-content-between px-7 py-11" style="min-height: 70vh">
      <p class="fg-3 small mb-0">Journal</p>
      <div class="d-flex flex-column gap-4" style="max-width: 46rem">
        <h1 class="mb-0" style="font-size: clamp(3rem, 8vw, 5.5rem); font-weight: 500; letter-spacing: -0.055em; line-height: 0.92">
          How a review should end
        </h1>
        <p class="mb-0" style="max-width: 34rem; font-size: 1.25rem; line-height: 1.45">
          A thread that never closes is a meeting with no agenda. This is the point where someone decides.
        </p>
      </div>
      <p class="mb-0 border-top pt-3">
        Elena Voss
        <span class="fg-3"> · Editorial · May 2, 2026 · 6 min</span>
      </p>
    </header>
  `,
})
export class HomePage {}
