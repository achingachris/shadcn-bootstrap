import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideArrowDownLeft, LucideArrowUpRight, LucideSearch } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbInput } from "@/components/ui/input";
import { SbInputGroupImports } from "@/components/ui/input-group";
import { SbChip } from "@/components/ui/chip";

type TxType = "all" | "in" | "out";

interface Tx {
  id: string;
  day: string;
  title: string;
  meta: string;
  amount: number;
  type: "in" | "out";
}

const transactions: Tx[] = [
  { id: "1", day: "Today", title: "Harbor Coffee", meta: "Card ···9021", amount: -6.4, type: "out" },
  { id: "2", day: "Today", title: "Payroll", meta: "Direct deposit", amount: 2480, type: "in" },
  { id: "3", day: "Yesterday", title: "Acme Cloud", meta: "Subscription", amount: -49, type: "out" },
  { id: "4", day: "Yesterday", title: "Refund · Northwind", meta: "Transfer", amount: 120, type: "in" },
  { id: "5", day: "Mon, Mar 3", title: "City Transit", meta: "Wallet", amount: -2.75, type: "out" },
  { id: "6", day: "Mon, Mar 3", title: "Ada Okonkwo", meta: "P2P send", amount: -85, type: "out" },
  { id: "7", day: "Sun, Mar 2", title: "Interest", meta: "Savings", amount: 4.12, type: "in" },
];

const filters: { id: TxType; label: string }[] = [
  { id: "all", label: "All" },
  { id: "in", label: "Money in" },
  { id: "out", label: "Money out" },
];

// Rows are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-transactions-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbChip, LucideArrowDownLeft, LucideArrowUpRight, LucideSearch, SbBadge, SbInput, SbInputGroupImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 36rem">
      <header>
        <p class="fg-3 small mb-1">Activity</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Transactions</h1>
      </header>

      <sb-input-group>
        <sb-input-group-addon>
          <svg lucideSearch [size]="15" aria-hidden="true"></svg>
        </sb-input-group-addon>
        <input
          sbInput
          id="tx-search"
          type="search"
          placeholder="Search merchants or notes"
          aria-label="Search transactions"
          [value]="query()"
          (input)="query.set(valueOf($event))"
        />
      </sb-input-group>

      <div class="d-flex flex-wrap gap-2" role="group" aria-label="Transaction filters">
        @for (f of filters; track f.id) {
          <button sbChip variant="outline" [pressed]="filter() === f.id" (pressedChange)="filter.set(f.id)">
            {{ f.label }}
          </button>
        }
      </div>

      @if (grouped().length === 0) {
        <div class="border-top pt-5">
          <h2 class="h5 mb-2">No matches</h2>
          <p class="fg-3 mb-0">Try another filter or clear the search.</p>
        </div>
      } @else {
        <div class="d-flex flex-column gap-5">
          @for (group of grouped(); track group.day) {
            <section [attr.aria-labelledby]="'day-' + group.day">
              <h2 [id]="'day-' + group.day" class="h6 fg-3 mb-2 text-uppercase" style="letter-spacing: 0.06em">
                {{ group.day }}
              </h2>
              <ul class="list-unstyled mb-0">
                @for (tx of group.items; track tx.id) {
                  <li class="border-top">
                    <a href="#" class="py-3 d-flex align-items-center gap-3 text-decoration-none fg-body">
                      <span
                        class="d-inline-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
                        style="width: 2.25rem; height: 2.25rem; background: color-mix(in oklch, var(--foreground) 6%, transparent)"
                        aria-hidden="true"
                      >
                        @if (tx.type === "in") {
                          <svg lucideArrowDownLeft [size]="15"></svg>
                        } @else {
                          <svg lucideArrowUpRight [size]="15"></svg>
                        }
                      </span>
                      <span class="flex-grow-1 min-w-0">
                        <span class="fw-medium d-block text-truncate">{{ tx.title }}</span>
                        <span class="fg-3 small">{{ tx.meta }}</span>
                      </span>
                      <span
                        class="fw-semibold flex-shrink-0"
                        [class.fg-success]="tx.amount > 0"
                        style="font-variant-numeric: tabular-nums"
                      >
                        {{ tx.amount > 0 ? "+" : "" }}{{ usd(tx.amount) }}
                      </span>
                    </a>
                  </li>
                }
              </ul>
            </section>
          }
        </div>
      }

      <div class="d-flex justify-content-center">
        <span sbBadge variant="outline">Showing last 7 days</span>
      </div>
    </main>
  `,
})
export class TransactionsPage {
  protected readonly filters = filters;
  protected readonly filter = signal<TxType>("all");
  protected readonly query = signal("");

  protected readonly grouped = computed(() => {
    const q = this.query().trim().toLowerCase();
    const filter = this.filter();
    const list = transactions.filter(
      (tx) =>
        (filter === "all" || tx.type === filter) &&
        (!q || tx.title.toLowerCase().includes(q) || tx.meta.toLowerCase().includes(q)),
    );
    const days: { day: string; items: Tx[] }[] = [];
    for (const tx of list) {
      const last = days[days.length - 1];
      if (last?.day === tx.day) last.items.push(tx);
      else days.push({ day: tx.day, items: [tx] });
    }
    return days;
  });

  protected usd(value: number) {
    return value.toLocaleString("en-US", { style: "currency", currency: "USD" });
  }

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement).value;
  }
}
