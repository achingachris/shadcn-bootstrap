import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbBadge } from "@/components/ui/badge";
import { SbProgress } from "@/components/ui/progress";
import { SbSeparator } from "@/components/ui/separator";

const budgets = [
  { name: "Travel", spent: 860, limit: 1200 },
  { name: "Software", spent: 410, limit: 500 },
  { name: "Meals", spent: 290, limit: 400 },
  { name: "Office", spent: 95, limit: 250 },
  { name: "Marketing", spent: 1480, limit: 1500 },
];

const usd = (value: number) =>
  value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-budget-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbBadge, SbProgress, SbSeparator],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 40rem">
      <header>
        <p class="fg-3 small mb-1">March budget</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Overview</h1>
      </header>

      <section class="border-top border-bottom py-4 d-grid grid-cols-2 gap-4" aria-label="Budget summary">
        <div>
          <p class="fg-3 small mb-1">Spent</p>
          <p class="h3 mb-0" style="letter-spacing: -0.03em; font-variant-numeric: tabular-nums">{{ usd(spent) }}</p>
        </div>
        <div>
          <p class="fg-3 small mb-1">Remaining</p>
          <p
            class="h3 mb-0"
            [class.fg-warning]="remaining < 200"
            style="letter-spacing: -0.03em; font-variant-numeric: tabular-nums"
          >{{ usd(remaining) }}</p>
        </div>
      </section>

      <ul class="list-unstyled mb-0 d-flex flex-column gap-4">
        @for (budget of rows; track budget.name; let index = $index) {
          <li>
            @if (index > 0) {
              <sb-separator class="mb-4" />
            }
            <div class="d-flex align-items-center justify-content-between gap-3 mb-2">
              <div class="d-flex align-items-center gap-2">
                <h2 class="h6 mb-0">{{ budget.name }}</h2>
                @if (budget.pct >= 90) {
                  <span sbBadge [variant]="budget.over ? 'destructive' : 'outline'">{{ budget.over ? "Over" : "Near limit" }}</span>
                }
              </div>
              <p class="mb-0 small" style="font-variant-numeric: tabular-nums">
                <span class="fw-medium">{{ usd(budget.spent) }}</span>
                <span class="fg-3"> / {{ usd(budget.limit) }}</span>
              </p>
            </div>
            <sb-progress [value]="budget.pct" [attr.aria-label]="budget.name + ' ' + budget.pct + '% used'" />
            <p class="small mb-0 mt-2" [class.fg-danger]="budget.over" [class.fg-3]="!budget.over">
              {{ budget.over ? usd(-budget.left) + " over limit" : usd(budget.left) + " remaining" }}
            </p>
          </li>
        }
      </ul>
    </main>
  `,
})
export class BudgetPage {
  protected readonly usd = usd;
  protected readonly spent = budgets.reduce((sum, b) => sum + b.spent, 0);
  protected readonly limit = budgets.reduce((sum, b) => sum + b.limit, 0);
  protected readonly remaining = this.limit - this.spent;
  protected readonly rows = budgets.map((budget) => {
    const pct = Math.min(100, Math.round((budget.spent / budget.limit) * 100));
    const left = budget.limit - budget.spent;
    return { ...budget, pct, left, over: left < 0 };
  });
}
