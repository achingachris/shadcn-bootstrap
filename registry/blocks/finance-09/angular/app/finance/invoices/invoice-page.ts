import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideDownload, LucidePrinter } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbSeparator } from "@/components/ui/separator";
import { SbTableImports } from "@/components/ui/table";

const lines = [
  { description: "Brand workshop (half day)", qty: 1, rate: 1200 },
  { description: "UI kit deliverable", qty: 1, rate: 800 },
  { description: "Rush revision hours", qty: 4, rate: 95 },
];

// The invoice route takes an id (app/finance/invoices/[id] in Next.js): route it as
// { path: "finance/invoices/:id", component: InvoicePage }.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-invoice-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideDownload, LucidePrinter, SbBadge, SbButton, SbSeparator, SbTableImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 48rem">
      <div
        class="border rounded-3 p-4 md:p-7 bg-body"
        style="box-shadow: 0 1px 0 color-mix(in oklch, var(--foreground) 6%, transparent)"
      >
        <header class="d-flex flex-wrap align-items-start justify-content-between gap-4 mb-5">
          <div>
            <p class="fw-semibold mb-1" style="letter-spacing: -0.03em">Acme Studio</p>
            <p class="fg-3 small mb-0">14 Moi Avenue · Nairobi</p>
          </div>
          <div class="text-end">
            <span
              sbBadge
              [variant]="status() === 'Paid' ? 'secondary' : 'outline'"
              [class.theme-success]="status() === 'Paid'"
            >{{ status() }}</span>
            <p class="h4 mb-0 mt-2" style="letter-spacing: -0.03em">INV-2048</p>
            <p class="fg-3 small mb-0">Issued Mar 1 · Due Mar 15</p>
          </div>
        </header>

        <div class="d-flex flex-wrap justify-content-between gap-4 mb-5">
          <div>
            <p class="fg-3 small mb-1">Bill to</p>
            <p class="fw-medium mb-0">Northwind Health</p>
            <p class="fg-3 small mb-0">Accounts Payable</p>
            <p class="fg-3 small mb-0">billing&#64;northwind.test</p>
          </div>
          <div class="text-end">
            <p class="fg-3 small mb-1">Amount due</p>
            <p class="mb-0 fw-semibold" style="font-size: 1.75rem; letter-spacing: -0.04em; font-variant-numeric: tabular-nums">
              {{ currency(total) }}
            </p>
          </div>
        </div>

        <div class="border rounded-3 overflow-hidden mb-4">
          <sb-table>
            <thead sbTableHeader>
              <tr sbTableRow>
                <th sbTableHead>Description</th>
                <th sbTableHead class="text-end">Qty</th>
                <th sbTableHead class="text-end">Rate</th>
                <th sbTableHead class="text-end">Amount</th>
              </tr>
            </thead>
            <tbody sbTableBody>
              @for (line of lines; track line.description) {
                <tr sbTableRow>
                  <td sbTableCell>{{ line.description }}</td>
                  <td sbTableCell class="text-end" style="font-variant-numeric: tabular-nums">{{ line.qty }}</td>
                  <td sbTableCell class="text-end" style="font-variant-numeric: tabular-nums">{{ currency(line.rate) }}</td>
                  <td sbTableCell class="text-end" style="font-variant-numeric: tabular-nums">{{ currency(line.qty * line.rate) }}</td>
                </tr>
              }
            </tbody>
          </sb-table>
        </div>

        <div class="ms-auto d-flex flex-column gap-2" style="max-width: 16rem">
          <div class="d-flex justify-content-between gap-3">
            <span class="fg-3">Subtotal</span>
            <span style="font-variant-numeric: tabular-nums">{{ currency(subtotal) }}</span>
          </div>
          <div class="d-flex justify-content-between gap-3">
            <span class="fg-3">Tax (8%)</span>
            <span style="font-variant-numeric: tabular-nums">{{ currency(tax) }}</span>
          </div>
          <sb-separator />
          <div class="d-flex justify-content-between gap-3 fw-semibold">
            <span>Total</span>
            <span style="font-variant-numeric: tabular-nums">{{ currency(total) }}</span>
          </div>
        </div>

        <sb-separator class="my-5" />

        <div class="d-flex flex-wrap gap-2">
          <button sbButton type="button" [disabled]="status() === 'Paid'" (click)="status.set('Paid')">
            {{ status() === "Paid" ? "Paid in full" : "Pay invoice" }}
          </button>
          <button sbButton type="button" variant="outline">
            <svg lucideDownload [size]="14" aria-hidden="true"></svg>
            Download PDF
          </button>
          <button sbButton type="button" variant="ghost">
            <svg lucidePrinter [size]="14" aria-hidden="true"></svg>
            Print
          </button>
        </div>
      </div>
    </main>
  `,
})
export class InvoicePage {
  protected readonly lines = lines;
  protected readonly status = signal<"Due" | "Paid">("Due");
  protected readonly subtotal = lines.reduce((sum, line) => sum + line.qty * line.rate, 0);
  protected readonly tax = this.subtotal * 0.08;
  protected readonly total = this.subtotal + this.tax;

  protected currency(value: number) {
    return value.toLocaleString("en-US", { style: "currency", currency: "USD" });
  }
}
