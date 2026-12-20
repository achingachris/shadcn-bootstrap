import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideCheckCircle2, LucideCircleAlert, LucideRefreshCw } from "@lucide/angular";
import { SbAlertImports } from "@/components/ui/alert";
import { SbButton } from "@/components/ui/button";

type Outcome = "success" | "failure";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-payment-result-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheckCircle2, LucideCircleAlert, LucideRefreshCw, SbAlertImports, SbButton],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center p-4 md:p-7">
      <section class="w-100 d-flex flex-column gap-4" style="max-width: 26rem">
        <div class="d-flex flex-wrap gap-2" role="group" aria-label="Preview outcome">
          <button
            sbButton
            type="button"
            size="sm"
            [variant]="outcome() === 'success' ? 'secondary' : 'outline'"
            (click)="outcome.set('success')"
          >
            Success
          </button>
          <button
            sbButton
            type="button"
            size="sm"
            [variant]="outcome() === 'failure' ? 'secondary' : 'outline'"
            (click)="outcome.set('failure')"
          >
            Failure
          </button>
        </div>

        @if (outcome() === "success") {
          <div class="text-center d-flex flex-column align-items-center gap-3 py-4">
            <svg lucideCheckCircle2 [size]="40" class="fg-success" aria-hidden="true"></svg>
            <div>
              <h1 class="h3 mb-2" style="letter-spacing: -0.03em">Payment received</h1>
              <p class="fg-3 mb-0">
                $248.00 charged to Visa ···9021. A receipt is on its way to billing&#64;northwind.test.
              </p>
            </div>
            <p class="fw-semibold mb-0" style="font-variant-numeric: tabular-nums">Ref TX-9910-44</p>
            <div class="d-flex flex-wrap justify-content-center gap-2 pt-2">
              <a sbButton href="#">Back to invoices</a>
              <button sbButton type="button" variant="outline">Download receipt</button>
            </div>
          </div>
        } @else {
          <div class="d-flex flex-column gap-4 py-2">
            <div class="text-center d-flex flex-column align-items-center gap-3">
              <svg lucideCircleAlert [size]="40" class="fg-danger" aria-hidden="true"></svg>
              <div>
                <h1 class="h3 mb-2" style="letter-spacing: -0.03em">Payment failed</h1>
                <p class="fg-3 mb-0">
                  The bank declined this charge. No funds were taken. You can retry with the same card or pick another
                  method.
                </p>
              </div>
            </div>

            <sb-alert variant="destructive">
              <sb-alert-title>Decline code 05</sb-alert-title>
              <sb-alert-description>Do not honor. Ask the cardholder to contact their issuer, or try again.</sb-alert-description>
            </sb-alert>

            <div class="d-flex flex-wrap gap-2">
              <button sbButton type="button" [disabled]="retrying()" (click)="retry()">
                <svg lucideRefreshCw [size]="14" aria-hidden="true"></svg>
                {{ retrying() ? "Retrying…" : "Retry payment" }}
              </button>
              <button sbButton type="button" variant="outline">Change method</button>
            </div>
          </div>
        }
      </section>
    </main>
  `,
})
export class PaymentResultPage {
  protected readonly outcome = signal<Outcome>("success");
  protected readonly retrying = signal(false);

  protected retry() {
    this.retrying.set(true);
    window.setTimeout(() => {
      this.retrying.set(false);
      this.outcome.set("success");
    }, 900);
  }
}
