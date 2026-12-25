import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbBadge, type BadgeVariant } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbSeparator } from "@/components/ui/separator";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-orders-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbBadge, SbButton, SbSeparator],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 40rem">
      <header class="border-bottom pb-4">
        <p class="fg-3 small mb-1">Account</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Orders</h1>
      </header>

      <ul class="list-unstyled d-flex flex-column gap-0 mb-0">
        @for (order of orders; track order.id; let index = $index) {
          <li>
            @if (index > 0) {
              <sb-separator class="my-4" />
            }
            <article class="d-flex flex-column gap-2">
              <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
                <div>
                  <p class="mb-0 fw-medium">{{ order.id }}</p>
                  <p class="fg-3 small mb-0">{{ order.date }}</p>
                </div>
                <span sbBadge [variant]="statusVariant(order.status)">{{ order.status }}</span>
              </div>
              <p class="mb-0">{{ order.items }}</p>
              <p class="mb-0" style="font-variant-numeric: tabular-nums">{{ order.total }}</p>
              <div class="d-flex flex-wrap gap-2">
                <a sbButton href="#" variant="outline" size="sm">View detail</a>
                @if (order.status !== "Canceled") {
                  <button sbButton type="button" size="sm" variant="ghost" (click)="reordered.set(order.id)">
                    {{ reordered() === order.id ? "Added to cart" : "Reorder" }}
                  </button>
                }
              </div>
            </article>
          </li>
        }
      </ul>
    </main>
  `,
})
export class OrdersPage {
  protected readonly orders = [
    { id: "ACM-48291", date: "Mar 9, 2026", status: "Shipped", total: "$194.00", items: "Linen overshirt, Canvas tote" },
    { id: "ACM-47102", date: "Feb 2, 2026", status: "Delivered", total: "$86.00", items: "Merino crew" },
    { id: "ACM-46011", date: "Jan 14, 2026", status: "Canceled", total: "$42.00", items: "Canvas tote" },
  ];

  protected readonly reordered = signal<string | null>(null);

  protected statusVariant(status: string): BadgeVariant {
    if (status === "Delivered") return "default";
    if (status === "Shipped") return "secondary";
    return "outline";
  }
}
