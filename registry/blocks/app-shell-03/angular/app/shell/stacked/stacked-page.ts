import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideArrowUpRight, LucideDownload } from "@lucide/angular";

import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";

const reports = [
  { period: "May 2026", briefs: "42", approvals: "39", turnaround: "4.2h" },
  { period: "April 2026", briefs: "38", approvals: "36", turnaround: "4.9h" },
  { period: "March 2026", briefs: "31", approvals: "30", turnaround: "5.4h" },
];

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-stacked-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowUpRight, LucideDownload, SbButton, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <div class="min-vh-100 bg-1">
      <div style="background: var(--foreground); color: var(--background)" class="pb-11">
        <header
          class="px-4 md:px-7 py-3 border-bottom"
          style="border-color: color-mix(in oklch, var(--background) 18%, transparent)"
        >
          <div class="mx-auto d-flex flex-wrap align-items-center justify-content-between gap-3" style="max-width: 66rem">
            <div class="d-flex align-items-center gap-4 small">
              <span class="fw-semibold">Acme</span>
              <a href="#" style="color: inherit; opacity: 0.78" class="text-decoration-none">Overview</a>
              <a href="#" style="color: inherit" class="text-decoration-none fw-medium">Reports</a>
              <a href="#" style="color: inherit; opacity: 0.78" class="text-decoration-none">Team</a>
            </div>
            <!-- The button inverted for the dark band: Bootstrap's button tokens, as React's onInverted style sets them. -->
            <button
              sbButton
              type="button"
              size="sm"
              style="--bs-btn-color: var(--foreground); --bs-btn-bg: var(--background); --bs-btn-border-color: var(--background); --bs-btn-hover-color: var(--foreground); --bs-btn-hover-bg: var(--background); --bs-btn-hover-border-color: var(--background)"
            >
              <svg lucideDownload [size]="14" aria-hidden="true"></svg>
              Export CSV
            </button>
          </div>
        </header>

        <div class="px-4 md:px-7 pt-6 pb-4 mx-auto" style="max-width: 66rem">
          <p class="small mb-1" style="opacity: 0.7">Stacked shell · Quarterly review</p>
          <h1 class="h2 mb-0" style="color: inherit; letter-spacing: -0.04em">Review throughput</h1>
        </div>
      </div>

      <main class="px-4 md:px-7 pb-7 mx-auto" style="max-width: 66rem; margin-top: -3rem">
        <div class="bg-body border p-5 md:p-6" style="border-radius: calc(var(--radius) + 6px)">
          <div sbRow [gutter]="4" class="mb-5">
            @for (item of reports; track item.period) {
              <div sbCol [span]="12" [md]="4">
                <article class="border-top pt-3 d-flex flex-column gap-2">
                  <div class="d-flex align-items-center justify-content-between">
                    <span class="fg-3 small">{{ item.period }}</span>
                    <svg lucideArrowUpRight [size]="14" class="fg-3" aria-hidden="true"></svg>
                  </div>
                  <p class="h2 mb-0" style="font-variant-numeric: tabular-nums; letter-spacing: -0.04em">
                    {{ item.approvals }}/{{ item.briefs }}
                  </p>
                  <p class="fg-3 small mb-0">Median sign-off: {{ item.turnaround }}</p>
                </article>
              </div>
            }
          </div>
          <p class="fg-3 small mb-0 border-top pt-3">
            The inverted header band creates clear vertical separation while the overlapping content sheet keeps the focus on metrics.
          </p>
        </div>
      </main>
    </div>
  `,
})
export class StackedPage {
  protected readonly reports = reports;
}
