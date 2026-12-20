import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";

import { SbBadge } from "@/components/ui/badge";
import { SbPaginationImports } from "@/components/ui/pagination";

const clients = ["Northwind", "Globex", "Initech", "Umbrella", "Hooli"];
const invoices = Array.from({ length: 24 }, (_, index) => ({
  id: `INV-${1040 + index}`,
  client: clients[index % clients.length],
  status: index % 5 === 0 ? "Open" : "Paid",
  total: `$${(840 + index * 75).toLocaleString("en-US")}`,
}));

const pageSize = 4;
const pageCount = Math.ceil(invoices.length / pageSize);

function pages(current: number) {
  const shown = new Set([1, pageCount, current - 1, current, current + 1]);
  return [...shown].filter((page) => page >= 1 && page <= pageCount).sort((a, b) => a - b);
}

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-invoice-list",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbBadge, SbPaginationImports],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex min-vh-100 flex-column gap-4 p-7">
      <div>
        <h1 class="h3 mb-2">Invoices</h1>
        <p class="fg-3 mb-0">Page {{ page() }} of {{ pageCount }}. The current page is in the middle of the list when it can be.</p>
      </div>
      <ul class="list-unstyled d-grid gap-2 mb-0">
        @for (row of rows(); track row.id) {
          <li class="d-flex align-items-center gap-3 rounded-6 border px-4 py-3">
            <span class="fw-medium">{{ row.id }}</span>
            <span class="fg-3">{{ row.client }}</span>
            <span sbBadge [variant]="row.status === 'Open' ? 'secondary' : 'outline'" class="ms-auto">{{ row.status }}</span>
            <span class="fw-medium" style="width: 5rem; text-align: end">{{ row.total }}</span>
          </li>
        }
      </ul>
      <nav sbPagination>
        <ul sbPaginationContent>
          <li sbPaginationItem>
            <a sbPaginationPrevious href="#" [attr.aria-disabled]="page() === 1" (click)="go($event, previous())"></a>
          </li>
          @for (number of sequence(); track number; let index = $index) {
            @if (index > 0 && number - sequence()[index - 1] > 1) {
              <li sbPaginationItem>
                <span sbPaginationEllipsis></span>
              </li>
            }
            <li sbPaginationItem>
              <a sbPaginationLink href="#" [isActive]="number === page()" (click)="go($event, number)">{{ number }}</a>
            </li>
          }
          <li sbPaginationItem>
            <a sbPaginationNext href="#" [attr.aria-disabled]="page() === pageCount" (click)="go($event, next())"></a>
          </li>
        </ul>
      </nav>
    </div>
  `,
})
export class InvoiceList {
  protected readonly pageCount = pageCount;
  protected readonly page = signal(1);
  protected readonly rows = computed(() => {
    const start = (this.page() - 1) * pageSize;
    return invoices.slice(start, start + pageSize);
  });
  protected readonly sequence = computed(() => pages(this.page()));
  protected readonly previous = computed(() => Math.max(1, this.page() - 1));
  protected readonly next = computed(() => Math.min(pageCount, this.page() + 1));

  protected go(event: Event, next: number) {
    event.preventDefault();
    this.page.set(next);
  }
}
