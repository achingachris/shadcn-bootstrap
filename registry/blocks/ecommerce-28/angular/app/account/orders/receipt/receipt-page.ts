import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucidePrinter } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbSeparator } from "@/components/ui/separator";
import { SbTableImports } from "@/components/ui/table";

const lines = [
  { id: "1", name: "Linen overshirt", qty: 1, price: "$128.00" },
  { id: "2", name: "Canvas tote", qty: 1, price: "$42.00" },
];

// Route it as { path: "account/orders/:id/receipt", component: ReceiptPage } (Next.js's app/account/orders/[id]/receipt).
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-receipt-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucidePrinter, SbButton, SbSeparator, SbTableImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 40rem">
      <div class="d-flex justify-content-end noPrint">
        <button sbButton type="button" variant="outline" size="sm" (click)="print()">
          <svg lucidePrinter [size]="14" aria-hidden="true"></svg>
          Print
        </button>
      </div>

      <article class="border p-4 md:p-5 d-flex flex-column gap-4 receipt">
        <header class="d-flex flex-wrap justify-content-between gap-3">
          <div>
            <p class="fw-semibold mb-1">Acme</p>
            <p class="fg-3 small mb-0">
              14 Moi Avenue
              <br />
              Nairobi
            </p>
          </div>
          <div class="md:text-end">
            <p class="mb-0 fw-medium">Receipt</p>
            <p class="fg-3 small mb-0">Order ACM-48291</p>
            <p class="fg-3 small mb-0">Mar 9, 2026</p>
          </div>
        </header>

        <sb-separator />

        <sb-table>
          <thead sbTableHeader>
            <tr sbTableRow>
              <th sbTableHead>Item</th>
              <th sbTableHead class="text-end">Qty</th>
              <th sbTableHead class="text-end">Amount</th>
            </tr>
          </thead>
          <tbody sbTableBody>
            @for (line of lines; track line.id) {
              <tr sbTableRow>
                <td sbTableCell>{{ line.name }}</td>
                <td sbTableCell class="text-end" style="font-variant-numeric: tabular-nums">{{ line.qty }}</td>
                <td sbTableCell class="text-end" style="font-variant-numeric: tabular-nums">{{ line.price }}</td>
              </tr>
            }
          </tbody>
        </sb-table>

        <div class="d-flex flex-column gap-2 ms-auto" style="min-inline-size: 12rem; font-variant-numeric: tabular-nums">
          <div class="d-flex justify-content-between">
            <span class="fg-3">Subtotal</span>
            <span>$170.00</span>
          </div>
          <div class="d-flex justify-content-between">
            <span class="fg-3">Shipping</span>
            <span>$12.00</span>
          </div>
          <div class="d-flex justify-content-between">
            <span class="fg-3">Tax</span>
            <span>$12.00</span>
          </div>
          <sb-separator />
          <div class="d-flex justify-content-between fw-medium">
            <span>Total</span>
            <span>$194.00</span>
          </div>
          <p class="fg-3 small mb-0">Paid with Visa ending 4242</p>
        </div>
      </article>
    </main>
  `,
  styles: `
    @layer custom {
      @media print {
        .noPrint {
          display: none !important;
        }

        .receipt {
          border: 0 !important;
          padding: 0 !important;
          max-inline-size: none !important;
        }
      }
    }
  `,
})
export class ReceiptPage {
  protected readonly lines = lines;

  protected print() {
    window.print();
  }
}
