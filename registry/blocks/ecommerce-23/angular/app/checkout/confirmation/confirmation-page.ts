import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideCheck } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbSeparator } from "@/components/ui/separator";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-confirmation-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, SbButton, SbSeparator],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 36rem">
      <div class="d-flex align-items-center gap-3">
        <span
          class="d-inline-flex align-items-center justify-content-center border rounded-circle"
          style="inline-size: 2.5rem; block-size: 2.5rem"
          aria-hidden="true"
        >
          <svg lucideCheck [size]="18"></svg>
        </span>
        <div>
          <p class="fg-3 small mb-0">Order #ACM-48291</p>
          <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Thank you, Amina</h1>
        </div>
      </div>

      <p class="mb-0">Your payment went through. We are preparing the shipment to Nairobi.</p>

      <div class="border p-4 d-flex flex-column gap-3">
        <h2 class="h6 mb-0">What happens next</h2>
        <ol class="mb-0 ps-3 d-flex flex-column gap-2">
          @for (step of nextSteps; track step) {
            <li>{{ step }}</li>
          }
        </ol>
      </div>

      <sb-separator />

      <div class="d-flex flex-wrap gap-2">
        <a sbButton href="#">View order</a>
        <a sbButton href="#" variant="outline">Continue shopping</a>
      </div>
    </main>
  `,
})
export class ConfirmationPage {
  protected readonly nextSteps = [
    "Watch for a confirmation email at amina@example.com",
    "We pack the order within one business day",
    "Tracking appears here once the carrier scans the parcel",
  ];
}
