import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideArrowRight } from "@lucide/angular";

import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";

const highlights = [
  ["01", "Name your workspace", "Pick a clean URL and default role for people who join."],
  ["02", "Bring one active project", "Start with a single draft instead of migrating everything at once."],
  ["03", "Set your Friday summary", "Choose who receives the weekly wrap-up and when it sends."],
];

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-onboarding-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowRight, SbButton, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex">
      <div sbRow [gutter]="0" class="w-100 flex-grow-1">
        <div sbCol [span]="12" [lg]="6" class="d-flex flex-column justify-content-between p-7 lg:p-11">
          <div class="d-flex align-items-center justify-content-between">
            <span class="fw-semibold">Acme</span>
            <a href="#" class="fg-3 small text-decoration-none">Skip to workspace</a>
          </div>

          <div class="my-5 d-flex flex-column gap-4" style="max-width: 30rem">
            <div>
              <p class="fg-3 small mb-2">Welcome aboard</p>
              <h1 class="mb-3" style="font-size: clamp(2.5rem, 5vw, 3.75rem); letter-spacing: -0.05em; line-height: 0.96">
                Good to have you, Amina.
              </h1>
              <p class="fg-3 mb-0" style="font-size: 1.0625rem; line-height: 1.55">
                Three quick steps will tailor Northwind to how your team writes, reviews, and ships. You can skip any
                step and change it later.
              </p>
            </div>

            <ol class="list-unstyled d-flex flex-column gap-3 mb-0">
              @for (item of highlights; track item[0]) {
                <li class="d-flex gap-3 border-top pt-3">
                  <span class="fg-3 small" style="width: 2rem; font-variant-numeric: tabular-nums">{{ item[0] }}</span>
                  <div>
                    <p class="mb-1 fw-medium">{{ item[1] }}</p>
                    <p class="fg-3 small mb-0">{{ item[2] }}</p>
                  </div>
                </li>
              }
            </ol>

            <div class="d-flex flex-wrap align-items-center gap-3 pt-2">
              <a sbButton href="#">
                Start setup
                <svg lucideArrowRight [size]="15" aria-hidden="true"></svg>
              </a>
              <a sbButton variant="ghost" href="#">Explore an empty workspace</a>
            </div>
          </div>

          <p class="fg-3 small mb-0">Takes about 2 minutes.</p>
        </div>

        <div
          sbCol
          [span]="12"
          [lg]="6"
          class="d-flex flex-column justify-content-between p-7 lg:p-11"
          style="background: var(--foreground); color: var(--background)"
        >
          <p class="small mb-0" style="opacity: 0.72">Preview · Friday summary</p>

          <div
            class="my-5 p-5 d-flex flex-column gap-4"
            style="border: 1px solid color-mix(in oklch, var(--background) 20%, transparent); border-radius: calc(var(--radius) + 6px)"
          >
            <div
              class="d-flex align-items-center justify-content-between border-bottom pb-3"
              style="border-color: color-mix(in oklch, var(--background) 20%, transparent)"
            >
              <span class="fw-medium">Northwind · Week 49</span>
              <span class="small" style="opacity: 0.7; font-variant-numeric: tabular-nums">3 shipped</span>
            </div>
            <div class="d-flex flex-column gap-3 small">
              <div>
                <p class="mb-1 fw-medium">Billing portal refresh</p>
                <p class="mb-0" style="opacity: 0.72">Signed off by Samir Rahman. Live for annual accounts.</p>
              </div>
              <div>
                <p class="mb-1 fw-medium">Guest review links</p>
                <p class="mb-0" style="opacity: 0.72">Scoped to a single brief with automatic 14-day expiry.</p>
              </div>
            </div>
            <dl class="d-flex gap-5 mb-0 pt-2">
              <div>
                <dt class="small fw-normal" style="opacity: 0.65">Open threads</dt>
                <dd class="mb-0 fw-semibold" style="font-size: 1.75rem; font-variant-numeric: tabular-nums">04</dd>
              </div>
              <div>
                <dt class="small fw-normal" style="opacity: 0.65">Decisions logged</dt>
                <dd class="mb-0 fw-semibold" style="font-size: 1.75rem; font-variant-numeric: tabular-nums">19</dd>
              </div>
            </dl>
          </div>

          <p class="small mb-0" style="opacity: 0.65">Every decision stays attached to the work that prompted it.</p>
        </div>
      </div>
    </main>
  `,
})
export class OnboardingPage {
  protected readonly highlights = highlights;
}
