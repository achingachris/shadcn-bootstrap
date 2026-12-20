import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucidePrinter } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbSeparator } from "@/components/ui/separator";

const lines = [
  { item: "Design system license", qty: "1", amount: "$1,200.00" },
  { item: "Workspace seats (annual)", qty: "12", amount: "$3,588.00" },
  { item: "Priority support", qty: "1", amount: "$480.00" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-print-view-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucidePrinter, SbBadge, SbButton, SbSeparator],
  host: { class: "d-contents" },
  template: `
    <main class="page min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 48rem">
      <div class="toolbar">
        <div>
          <p class="fg-3 small mb-0">Document</p>
          <h1 class="h4 mb-0" style="letter-spacing: -0.03em">Print view</h1>
        </div>
        <button sbButton type="button" (click)="print()">
          <svg lucidePrinter [size]="16" aria-hidden="true"></svg>
          Print
        </button>
      </div>

      <article class="sheet">
        <header class="d-flex flex-wrap align-items-start justify-content-between gap-3 mb-4">
          <div>
            <p class="fg-3 small mb-1">Northwind</p>
            <h2 class="h3 mb-1" style="letter-spacing: -0.03em">Invoice INV-2041</h2>
            <p class="fg-3 small mb-0">Issued 9 Dec 2026 · Due 23 Dec 2026</p>
          </div>
          <span sbBadge variant="secondary">Paid</span>
        </header>

        <div class="meta-grid mb-4">
          <div>
            <p class="fg-3 small mb-1">Bill to</p>
            <p class="mb-0">Harbor Labs Ltd</p>
            <p class="fg-3 small mb-0">14 Moi Avenue, Nairobi</p>
          </div>
          <div>
            <p class="fg-3 small mb-1">Bill from</p>
            <p class="mb-0">Northwind Inc</p>
            <p class="fg-3 small mb-0">billing&#64;northwind.example</p>
          </div>
          <div>
            <p class="fg-3 small mb-1">Payment</p>
            <p class="mb-0">Wire · KES</p>
          </div>
          <div>
            <p class="fg-3 small mb-1">Reference</p>
            <p class="mb-0">PO-8891</p>
          </div>
        </div>

        <sb-separator class="mb-4" />

        <table class="w-100 mb-4">
          <caption class="visually-hidden">Invoice line items</caption>
          <thead>
            <tr class="border-bottom">
              <th scope="col" class="py-2 text-start small fw-medium">Item</th>
              <th scope="col" class="py-2 text-end small fw-medium">Qty</th>
              <th scope="col" class="py-2 text-end small fw-medium">Amount</th>
            </tr>
          </thead>
          <tbody>
            @for (line of lines; track line.item) {
              <tr class="border-bottom">
                <td class="py-3">{{ line.item }}</td>
                <td class="py-3 text-end">{{ line.qty }}</td>
                <td class="py-3 text-end">{{ line.amount }}</td>
              </tr>
            }
          </tbody>
        </table>

        <div class="d-flex justify-content-end">
          <div style="min-width: 12rem">
            <div class="d-flex justify-content-between gap-4 small mb-1">
              <span class="fg-3">Subtotal</span>
              <span>$5,268.00</span>
            </div>
            <div class="d-flex justify-content-between gap-4 small mb-2">
              <span class="fg-3">Tax</span>
              <span>$0.00</span>
            </div>
            <div class="d-flex justify-content-between gap-4 fw-medium border-top pt-2">
              <span>Total</span>
              <span>$5,268.00</span>
            </div>
          </div>
        </div>

        <p class="fg-3 small mt-5 mb-0">
          Print styles hide the toolbar and flatten the sheet so the invoice fills the page.
        </p>
      </article>
    </main>
  `,
  styles: `
    @layer custom {
      .toolbar {
        position: sticky;
        top: 0;
        z-index: 2;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        padding: 1rem 0;
        margin-bottom: 1.5rem;
        border-bottom: 1px solid var(--border);
        background: color-mix(in oklab, var(--background) 92%, transparent);
        backdrop-filter: blur(8px);
      }

      .sheet {
        border: 1px solid var(--border);
        border-radius: var(--radius);
        background: var(--background);
        padding: 2rem 1.5rem;
      }

      .meta-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1rem;
      }

      @media (min-width: 768px) {
        .sheet {
          padding: 2.5rem;
        }

        .meta-grid {
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }
      }

      @media print {
        .toolbar {
          display: none !important;
        }

        .sheet {
          border: 0;
          border-radius: 0;
          padding: 0;
          box-shadow: none;
        }

        .page {
          padding: 0 !important;
          max-width: none !important;
        }

        .meta-grid {
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }

        a {
          color: inherit;
          text-decoration: none;
        }
      }
    }
  `,
})
export class PrintViewPage {
  protected readonly lines = lines;

  protected print() {
    window.print();
  }
}
