import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideAlertTriangle, LucideRefreshCw } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-error-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideAlertTriangle, LucideRefreshCw, SbButton],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center p-7">
      <section role="alert" class="w-100 border-top border-bottom py-6 d-flex flex-column gap-4" style="max-width: 36rem">
        <div class="d-flex align-items-center justify-content-between gap-2">
          <span class="d-inline-flex align-items-center gap-2 small fw-medium">
            <svg lucideAlertTriangle [size]="16" aria-hidden="true"></svg>
            Unable to load records
          </span>
          <span class="fg-3 small font-monospace">ERR_UPSTREAM_TIMEOUT</span>
        </div>

        <div>
          <h1 class="h3 mb-2" style="letter-spacing: -0.03em">We could not reach the reporting service.</h1>
          <p class="fg-3 mb-0">
            Your workspace data is safe, but this view timed out after 10 seconds. Retry now or inspect the incident log.
          </p>
        </div>

        <div class="d-flex flex-wrap align-items-center gap-3">
          <button sbButton type="button" (click)="attempts.set(attempts() + 1)">
            <svg lucideRefreshCw [size]="14" aria-hidden="true"></svg>
            Try again
          </button>
          <a href="#" class="small fg-3">Check service status</a>
        </div>

        @if (attempts() > 0) {
          <p role="status" class="fg-3 small mb-0 font-monospace">
            Retry #{{ attempts() }} queued · Request ID req_01j9x7f3k
          </p>
        }
      </section>
    </main>
  `,
})
export class ErrorPage {
  protected readonly attempts = signal(0);
}
