import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideCheck } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbSwitch } from "@/components/ui/switch";

const plans = [
  { name: "Starter", monthly: 0, items: ["3 people", "1 project"], cta: "Start free" },
  { name: "Team", monthly: 12, items: ["Unlimited projects", "Guests", "SSO"], cta: "Start a team" },
  { name: "Company", monthly: 29, items: ["Region choice", "A security review", "Invoicing"], cta: "Contact sales" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, SbButton, SbRow, SbCol, SbSwitch],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-5">
        <h2 class="mb-0" style="letter-spacing: -0.03em">Monthly, or the year</h2>
        <div class="d-flex align-items-center gap-2">
          <span id="bill-yearly">Bill yearly, two months free</span>
          <sb-switch aria-labelledby="bill-yearly" [(checked)]="yearly" />
        </div>
      </div>
      <div sbRow [gutter]="3">
        @for (plan of plans; track plan.name) {
          <div sbCol [span]="12" [lg]="4">
            <article class="d-flex flex-column gap-4 h-100 border-top pt-4">
              <div>
                <p class="fw-medium mb-2">{{ plan.name }}</p>
                <p class="mb-1">
                  @if (yearly() && plan.monthly > 0) {
                    <span class="fg-3 text-decoration-line-through me-2">\${{ plan.monthly * 12 }}</span>
                  }
                  <span class="fw-semibold" style="font-size: 2.25rem; letter-spacing: -0.04em">
                    \${{ yearly() ? plan.monthly * 10 : plan.monthly }}
                  </span>
                </p>
                <p class="fg-3 small mb-0">{{ yearly() ? "per person, for the year" : "per person, each month" }}</p>
              </div>
              <ul class="d-flex flex-column gap-2 list-unstyled mb-0 flex-grow-1">
                @for (item of plan.items; track item) {
                  <li class="d-flex align-items-center gap-2">
                    <svg lucideCheck [size]="16" aria-hidden="true"></svg>
                    {{ item }}
                  </li>
                }
              </ul>
              <button sbButton [variant]="plan.name === 'Team' ? 'default' : 'outline'">{{ plan.cta }}</button>
            </article>
          </div>
        }
      </div>
    </section>
  `,
})
export class HomePage {
  protected readonly plans = plans;
  protected readonly yearly = signal(true);
}
