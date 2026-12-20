import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideChevronDown, LucideChevronRight, LucideSearch } from "@lucide/angular";
import { SbBadge, type BadgeVariant } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbInput } from "@/components/ui/input";
import { SbInputGroup, SbInputGroupAddon } from "@/components/ui/input-group";
import { SbTableImports } from "@/components/ui/table";

const orders = [
  { id: "ORD-8841", customer: "Northwind Health", email: "billing@northwind.io", plan: "Enterprise Annual", amount: "$4,800.00", status: "Paid", date: "May 2, 2026", method: "ACH ending 4102" },
  { id: "ORD-8840", customer: "Kestrel Labs", email: "ap@kestrel.dev", plan: "Team Monthly", amount: "$420.00", status: "Paid", date: "May 2, 2026", method: "Visa ending 8821" },
  { id: "ORD-8839", customer: "Solstice Freight", email: "finance@solstice.co", plan: "Team Annual", amount: "$2,880.00", status: "Pending", date: "May 1, 2026", method: "Wire transfer" },
  { id: "ORD-8838", customer: "Veridian Media", email: "ops@veridian.tv", plan: "Pro Monthly", amount: "$96.00", status: "Refunded", date: "Apr 30, 2026", method: "Mastercard ending 0194" },
  { id: "ORD-8837", customer: "Alder & Pine", email: "accounts@alderpine.com", plan: "Enterprise Monthly", amount: "$1,250.00", status: "Paid", date: "Apr 29, 2026", method: "ACH ending 9903" },
];

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-orders-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideChevronDown, LucideChevronRight, LucideSearch, SbBadge, SbButton, SbInput, SbInputGroup, SbInputGroupAddon, SbTableImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 70rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Billing</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Recent transactions</h1>
        </div>
        <sb-input-group style="max-width: 18rem">
          <sb-input-group-addon>
            <svg lucideSearch [size]="14" aria-hidden="true"></svg>
          </sb-input-group-addon>
          <input
            #queryField
            sbInput
            type="search"
            [value]="query()"
            (input)="query.set(queryField.value)"
            placeholder="Filter by ID or customer..."
            aria-label="Filter transactions"
          />
        </sb-input-group>
      </header>

      <div class="border" style="border-radius: var(--radius)">
        <sb-table>
          <thead sbTableHeader>
            <tr sbTableRow>
              <th sbTableHead style="width: 2.5rem"></th>
              <th sbTableHead>Order</th>
              <th sbTableHead>Customer</th>
              <th sbTableHead>Plan</th>
              <th sbTableHead>Status</th>
              <th sbTableHead class="text-end">Amount</th>
            </tr>
          </thead>
          <tbody sbTableBody>
            @for (order of filtered(); track order.id) {
              <tr sbTableRow>
                <td sbTableCell>
                  <button
                    sbButton
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    [attr.aria-expanded]="expanded() === order.id"
                    [attr.aria-label]="'Toggle details for ' + order.id"
                    (click)="toggle(order.id)"
                  >
                    @if (expanded() === order.id) {
                      <svg lucideChevronDown [size]="14" aria-hidden="true"></svg>
                    } @else {
                      <svg lucideChevronRight [size]="14" aria-hidden="true"></svg>
                    }
                  </button>
                </td>
                <td sbTableCell class="font-monospace small fw-medium">{{ order.id }}</td>
                <td sbTableCell>
                  <span class="fw-medium d-block">{{ order.customer }}</span>
                  <span class="fg-3 small">{{ order.email }}</span>
                </td>
                <td sbTableCell class="fg-3 small">{{ order.plan }}</td>
                <td sbTableCell>
                  <span sbBadge [variant]="statusVariant(order.status)">{{ order.status }}</span>
                </td>
                <td sbTableCell class="text-end font-monospace fw-medium">{{ order.amount }}</td>
              </tr>
              @if (expanded() === order.id) {
                <tr sbTableRow class="bg-1">
                  <td sbTableCell colspan="6">
                    <div class="d-flex flex-wrap justify-content-between gap-3 py-1 px-2 small">
                      <span><span class="fg-3">Date:</span> {{ order.date }}</span>
                      <span><span class="fg-3">Payment method:</span> {{ order.method }}</span>
                      <a href="#" class="fw-medium text-decoration-underline fg-body">Download receipt PDF</a>
                    </div>
                  </td>
                </tr>
              }
            }
          </tbody>
        </sb-table>
      </div>
    </main>
  `,
})
export class OrdersPage {
  protected readonly query = signal("");
  protected readonly expanded = signal<string | null>("ORD-8841");
  protected readonly filtered = computed(() => {
    const q = this.query().toLowerCase();
    return orders.filter(
      (order) => order.id.toLowerCase().includes(q) || order.customer.toLowerCase().includes(q) || order.status.toLowerCase().includes(q),
    );
  });

  protected toggle(id: string) {
    this.expanded.set(this.expanded() === id ? null : id);
  }

  protected statusVariant(status: string): BadgeVariant {
    return status === "Paid" ? "secondary" : status === "Pending" ? "default" : "outline";
  }
}
