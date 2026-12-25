import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideArrowRight, LucideCheck } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowRight, LucideCheck, SbBadge, SbButton, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="d-flex min-vh-100 align-items-center px-7 py-11">
      <div sbRow [gutter]="7" class="align-items-center w-100">
        <div sbCol [span]="12" [lg]="6">
          <div class="d-flex flex-column align-items-start gap-4">
            <span sbBadge variant="outline">For product teams</span>
            <h1 class="mb-0" style="font-size: clamp(2.25rem, 4vw, 3.5rem); letter-spacing: -0.035em; line-height: 1.08; font-weight: 600">
              A workspace that stays out of the way
            </h1>
            <p class="fg-3 mb-0" style="max-width: 32rem; font-size: 1.0625rem; line-height: 1.6">
              The claim sits on the left. The proof sits beside it, so the page can be scanned in one glance.
            </p>
            <div class="d-flex flex-wrap gap-2">
              <button sbButton size="lg" class="gap-2">
                Start a project
                <svg lucideArrowRight></svg>
              </button>
              <button sbButton size="lg" variant="outline">See a sample</button>
            </div>
          </div>
        </div>
        <div sbCol [span]="12" [lg]="6">
          <ul class="d-flex flex-column gap-3 list-unstyled mb-0">
            @for (point of points; track point.title) {
              <li class="d-flex gap-3 rounded-6 border p-4">
                <span
                  class="d-inline-flex align-items-center justify-content-center rounded-circle border flex-shrink-0"
                  style="width: 2rem; height: 2rem"
                >
                  <svg lucideCheck [size]="16"></svg>
                </span>
                <span>
                  <span class="d-block fw-medium">{{ point.title }}</span>
                  <span class="d-block fg-3 mt-1">{{ point.body }}</span>
                </span>
              </li>
            }
          </ul>
        </div>
      </div>
    </section>
  `,
})
export class HomePage {
  protected readonly points = [
    { title: "Shared projects", body: "One list for the team, without a second tool to keep in step." },
    { title: "Notes on the work", body: "The decision stays attached to the task it belongs to." },
    { title: "A weekly review", body: "Friday writes itself from what actually shipped." },
  ];
}
