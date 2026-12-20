import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideArrowRight, LucideCheck } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbSwitch } from "@/components/ui/switch";

const plans: { id: string; name: string; monthly: number; summary: string; badge?: string; items: string[] }[] = [
  {
    id: "starter",
    name: "Starter",
    monthly: 0,
    summary: "For solo work or testing a first project.",
    items: ["Up to 3 members", "2 active projects", "Weekly summary email"],
  },
  {
    id: "team",
    name: "Team",
    monthly: 12,
    summary: "For product and engineering teams shipping weekly.",
    badge: "Most popular",
    items: ["Unlimited projects", "Guest review links", "SSO & passkey policy", "Audit log (1 year)"],
  },
  {
    id: "company",
    name: "Company",
    monthly: 29,
    summary: "For multiple teams with residency and compliance needs.",
    items: ["Data residency choice", "SCIM provisioning", "Dedicated support", "Custom invoicing"],
  },
];

const onInvertedBadge = {
  background: "var(--background)",
  color: "var(--foreground)",
  "border-color": "var(--background)",
};

const selectedCard = {
  background: "var(--foreground)",
  color: "var(--background)",
  border: "1px solid var(--foreground)",
  "border-radius": "calc(var(--radius) + 6px)",
  cursor: "pointer",
};

const card = {
  background: "var(--background)",
  color: "var(--foreground)",
  border: "1px solid var(--border)",
  "border-radius": "calc(var(--radius) + 6px)",
  cursor: "pointer",
};

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-plan-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowRight, LucideCheck, SbBadge, SbButton, SbRow, SbCol, SbSwitch],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
      <div class="w-100 d-flex flex-column gap-5" style="max-width: 62rem">
        <header class="d-flex flex-wrap align-items-end justify-content-between gap-4 border-bottom pb-4">
          <div>
            <p class="fg-3 small mb-1">Step 3 of 3 · Plan</p>
            <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Choose how Northwind starts</h1>
          </div>
          <div class="d-flex align-items-center gap-2">
            <span id="onboarding-billing-toggle" class="small">Bill yearly (2 months free)</span>
            <sb-switch aria-labelledby="onboarding-billing-toggle" [(checked)]="yearly" />
          </div>
        </header>

        <div role="radiogroup" aria-label="Workspace plan">
          <div sbRow [gutter]="4">
            @for (plan of plans; track plan.id) {
              <div sbCol [span]="12" [lg]="4">
                <button
                  type="button"
                  role="radio"
                  [attr.aria-checked]="selected() === plan.id"
                  class="w-100 h-100 text-start p-5 d-flex flex-column gap-4"
                  [style]="selected() === plan.id ? selectedCard : card"
                  (click)="choose(plan.id)"
                >
                  <div class="d-flex align-items-center justify-content-between gap-2 w-100">
                    <span class="fw-semibold">{{ plan.name }}</span>
                    @if (plan.badge) {
                      <span sbBadge variant="outline" [style]="selected() === plan.id ? onInvertedBadge : null">
                        {{ plan.badge }}
                      </span>
                    }
                  </div>

                  <div>
                    <p class="mb-1">
                      @if (yearly() && plan.monthly > 0) {
                        <span
                          class="text-decoration-line-through me-2 small"
                          style="opacity: 0.6; font-variant-numeric: tabular-nums"
                        >
                          \${{ plan.monthly * 12 }}
                        </span>
                      }
                      <span
                        class="fw-semibold"
                        style="font-size: 2.25rem; letter-spacing: -0.05em; line-height: 1; font-variant-numeric: tabular-nums"
                      >
                        \${{ yearly() ? plan.monthly * 10 : plan.monthly }}
                      </span>
                    </p>
                    <p class="small mb-0" style="opacity: 0.72">
                      {{ plan.monthly === 0 ? "Free forever" : yearly() ? "per seat, per year" : "per seat, per month" }}
                    </p>
                  </div>

                  <p class="small mb-0" style="opacity: 0.8">{{ plan.summary }}</p>

                  <ul class="list-unstyled d-flex flex-column gap-2 mb-0 small mt-auto">
                    @for (item of plan.items; track item) {
                      <li class="d-flex align-items-center gap-2">
                        <svg lucideCheck [size]="14" aria-hidden="true"></svg>
                        <span>{{ item }}</span>
                      </li>
                    }
                  </ul>
                </button>
              </div>
            }
          </div>
        </div>

        <footer class="border-top pt-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
          @if (confirmed()) {
            <p role="status" class="mb-0 fw-medium">
              Selected {{ activePlan().name }} (\${{ activePrice() }} {{ yearly() ? "yearly" : "monthly" }}). No card
              charged during the 14-day trial.
            </p>
          } @else {
            <p class="fg-3 small mb-0">
              Selected: <strong class="fg-body">{{ activePlan().name }}</strong> ·
              {{
                activePlan().monthly === 0
                  ? "Free"
                  : "$" + activePrice() + " per seat " + (yearly() ? "per year" : "per month") + " after 14-day trial"
              }}
            </p>
          }

          <div class="d-flex flex-wrap align-items-center gap-2">
            <button sbButton type="button" variant="ghost" (click)="startOnFree()">Start on Free</button>
            <button sbButton type="button" (click)="confirmed.set(true)">
              {{ activePlan().monthly === 0 ? "Continue on Starter" : "Start 14-day " + activePlan().name + " trial" }}
              <svg lucideArrowRight [size]="15" aria-hidden="true"></svg>
            </button>
          </div>
        </footer>
      </div>
    </main>
  `,
})
export class PlanPage {
  protected readonly plans = plans;
  protected readonly onInvertedBadge = onInvertedBadge;
  protected readonly selectedCard = selectedCard;
  protected readonly card = card;
  protected readonly yearly = signal(true);
  protected readonly selected = signal("team");
  protected readonly confirmed = signal(false);

  protected readonly activePlan = computed(() => plans.find((plan) => plan.id === this.selected()) ?? plans[1]);
  protected readonly activePrice = computed(() =>
    this.yearly() ? this.activePlan().monthly * 10 : this.activePlan().monthly,
  );

  protected choose(id: string) {
    this.selected.set(id);
    this.confirmed.set(false);
  }

  protected startOnFree() {
    this.selected.set("starter");
    this.confirmed.set(true);
  }
}
