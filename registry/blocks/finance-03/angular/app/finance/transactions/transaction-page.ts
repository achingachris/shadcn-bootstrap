import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideArrowLeft, LucideDownload, LucideShare2 } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbGridImports } from "@/components/ui/grid";
import { SbSeparator } from "@/components/ui/separator";

const timeline = [
  { label: "Initiated", detail: "Mar 4 · 09:12", done: true },
  { label: "Authorized", detail: "Mar 4 · 09:12", done: true },
  { label: "Settled", detail: "Mar 4 · 09:14", done: true },
  { label: "Receipt ready", detail: "Mar 4 · 09:14", done: true },
];

const receipt = [
  ["Merchant", "Harbor Coffee"],
  ["Category", "Food and drink"],
  ["Method", "Visa ···9021"],
  ["Reference", "TX-8842-19"],
  ["Location", "Nairobi, KE"],
];

// The detail page of one transaction: route it at finance/transactions/:id.
// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-transaction-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowLeft, LucideDownload, LucideShare2, SbBadge, SbButton, SbCardImports, SbGridImports, SbSeparator],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 52rem">
      <div class="mb-4">
        <a sbButton variant="ghost" size="sm" href="#">
          <svg lucideArrowLeft [size]="14" aria-hidden="true"></svg>
          Back to activity
        </a>
      </div>

      <div sbRow [gutter]="5">
        <div sbCol [span]="12" [lg]="5">
          <div class="d-flex flex-column gap-3 mb-4">
            <span sbBadge class="align-self-start theme-success">Settled</span>
            <div>
              <p class="fg-3 small mb-1">Payment</p>
              <h1
                class="mb-0 fw-semibold"
                style="
                  font-size: clamp(2rem, 5vw, 2.75rem);
                  letter-spacing: -0.05em;
                  font-variant-numeric: tabular-nums;
                  line-height: 1;
                "
              >
                -$6.40
              </h1>
            </div>
            <p class="mb-0">Harbor Coffee · Card ending 9021</p>
          </div>

          <div class="d-flex flex-wrap gap-2 mb-5">
            <button sbButton type="button" size="sm">
              <svg lucideDownload [size]="14" aria-hidden="true"></svg>
              Download receipt
            </button>
            <button sbButton type="button" size="sm" variant="outline">
              <svg lucideShare2 [size]="14" aria-hidden="true"></svg>
              Share
            </button>
          </div>

          <h2 class="h6 mb-3">Status</h2>
          <ol class="list-unstyled mb-0">
            @for (step of timeline; track step.label; let index = $index, last = $last) {
              <li class="d-flex gap-3">
                <div class="d-flex flex-column align-items-center">
                  <span
                    class="rounded-3 flex-shrink-0"
                    style="width: 0.65rem; height: 0.65rem; margin-top: 0.35rem"
                    [style.background]="step.done ? 'var(--foreground)' : 'var(--border)'"
                    aria-hidden="true"
                  ></span>
                  @if (!last) {
                    <span
                      class="flex-grow-1"
                      style="width: 1px; min-height: 1.5rem; background: var(--border)"
                      aria-hidden="true"
                    ></span>
                  }
                </div>
                <div [class.pb-3]="!last">
                  <p class="mb-0 fw-medium">{{ step.label }}</p>
                  <p class="fg-3 small mb-0">{{ step.detail }}</p>
                </div>
              </li>
            }
          </ol>
        </div>

        <div sbCol [span]="12" [lg]="7">
          <sb-card>
            <sb-card-header>
              <sb-card-title>Receipt</sb-card-title>
            </sb-card-header>
            <sb-card-content>
              <dl class="mb-0">
                @for (row of receipt; track row[0]; let first = $first) {
                  <div>
                    @if (!first) {
                      <sb-separator class="my-3" />
                    }
                    <div class="d-flex justify-content-between gap-3">
                      <dt class="fg-3 mb-0">{{ row[0] }}</dt>
                      <dd class="mb-0 text-end fw-medium">{{ row[1] }}</dd>
                    </div>
                  </div>
                }
              </dl>
            </sb-card-content>
          </sb-card>
        </div>
      </div>
    </main>
  `,
})
export class TransactionPage {
  protected readonly timeline = timeline;
  protected readonly receipt = receipt;
}
