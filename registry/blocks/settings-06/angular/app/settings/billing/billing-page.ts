import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideCreditCard, LucideDownload } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbTableImports } from "@/components/ui/table";

const invoices = [
  { id: "INV-2041", date: "Mar 1, 2026", amount: "$480.00", status: "Paid" },
  { id: "INV-2032", date: "Feb 1, 2026", amount: "$480.00", status: "Paid" },
  { id: "INV-2024", date: "Jan 1, 2026", amount: "$420.00", status: "Paid" },
  { id: "INV-2015", date: "Dec 1, 2025", amount: "$420.00", status: "Paid" },
  { id: "INV-2008", date: "Nov 1, 2025", amount: "$420.00", status: "Failed" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-billing-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCreditCard, LucideDownload, SbBadge, SbButton, SbTableImports],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 48rem">
      <header class="border-bottom pb-4">
        <p class="fg-3 small mb-1">Settings</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Billing</h1>
        <p class="fg-3 mb-0">Payment method on file and recent invoices.</p>
      </header>

      <section
        class="border p-4 d-flex flex-wrap align-items-center justify-content-between gap-3"
        style="border-radius: var(--radius)"
      >
        <div class="d-flex align-items-center gap-3">
          <div
            class="d-flex align-items-center justify-content-center border"
            style="width: 2.75rem; height: 2.75rem; border-radius: var(--radius)"
          >
            <svg lucideCreditCard [size]="18" aria-hidden="true"></svg>
          </div>
          <div>
            <p class="fw-medium mb-0">Visa ending in 4242</p>
            <p class="fg-3 small mb-0">Expires 08/28 · Default for Team plan</p>
          </div>
        </div>
        <div class="d-flex flex-wrap gap-2">
          <button sbButton type="button" variant="outline" size="sm">Update card</button>
          <button sbButton type="button" variant="ghost" size="sm">Remove</button>
        </div>
      </section>

      <section class="d-flex flex-column gap-3">
        <div class="d-flex flex-wrap align-items-end justify-content-between gap-2">
          <div>
            <h2 class="h4 mb-1">Invoice history</h2>
            <p class="fg-3 small mb-0">Download PDFs for your records.</p>
          </div>
          <button sbButton type="button" variant="outline" size="sm">
            <svg lucideDownload [size]="14" aria-hidden="true"></svg>
            Export CSV
          </button>
        </div>
        <div class="border" style="border-radius: var(--radius)">
          <sb-table>
            <thead sbTableHeader>
              <tr sbTableRow>
                <th sbTableHead>Invoice</th>
                <th sbTableHead>Date</th>
                <th sbTableHead>Amount</th>
                <th sbTableHead>Status</th>
                <th sbTableHead class="text-end"> </th>
              </tr>
            </thead>
            <tbody sbTableBody>
              @for (invoice of invoices; track invoice.id) {
                <tr sbTableRow>
                  <td sbTableCell class="font-monospace small fw-medium">{{ invoice.id }}</td>
                  <td sbTableCell class="small">{{ invoice.date }}</td>
                  <td sbTableCell class="small font-monospace">{{ invoice.amount }}</td>
                  <td sbTableCell>
                    <span sbBadge [variant]="invoice.status === 'Failed' ? 'destructive' : 'outline'">{{ invoice.status }}</span>
                  </td>
                  <td sbTableCell class="text-end">
                    <button sbButton type="button" variant="ghost" size="sm">PDF</button>
                  </td>
                </tr>
              }
            </tbody>
          </sb-table>
        </div>
      </section>
    </main>
  `,
})
export class BillingPage {
  protected readonly invoices = invoices;
}
