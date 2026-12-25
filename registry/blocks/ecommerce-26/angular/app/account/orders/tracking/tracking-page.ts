import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbBadge } from "@/components/ui/badge";
import { SbStepperImports } from "@/components/ui/stepper";

// The tracking page: route it as { path: "account/orders/:id/tracking", component: TrackingPage }
// (Next.js's app/account/orders/[id]/tracking).
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-tracking-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbBadge, SbStepperImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 36rem">
      <header class="border-bottom pb-4 d-flex flex-wrap align-items-start justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Tracking DHL 1Z999AA10123456784</p>
          <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Shipment ACM-48291</h1>
        </div>
        <span sbBadge variant="secondary">In transit</span>
      </header>

      <p class="mb-0">Estimated delivery Wednesday, Mar 12.</p>

      <ol sbStepper [value]="3" orientation="vertical">
        @for (event of events; track event.step) {
          <li sbStepperItem [step]="event.step">
            <sb-stepper-indicator />
            <div>
              <sb-stepper-title>{{ event.title }}</sb-stepper-title>
              <sb-stepper-description>{{ event.description }}</sb-stepper-description>
            </div>
          </li>
        }
      </ol>
    </main>
  `,
})
export class TrackingPage {
  protected readonly events = [
    { step: 1, title: "Order placed", description: "Mar 9 · 10:14am" },
    { step: 2, title: "Packed", description: "Mar 9 · 4:02pm" },
    { step: 3, title: "In transit", description: "Mar 10 · Left the Nairobi hub" },
    { step: 4, title: "Out for delivery", description: "Expected Mar 12" },
    { step: 5, title: "Delivered", description: "Pending" },
  ];
}
