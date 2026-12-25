import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideCheck, LucideCopy, LucideRefreshCw } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";

const traceId = "req_01j9x7f3k9m2p4";

// The link is a plain <a> so the block runs without a router; with the Angular router, give it routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-error-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, LucideCopy, LucideRefreshCw, SbButton],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
      <section role="alert" class="w-100 d-flex flex-column gap-4" style="max-width: 40rem">
        <div class="d-flex align-items-center justify-content-between border-bottom pb-3">
          <span class="font-monospace small fw-medium">HTTP 500</span>
          <span class="fg-3 small">Internal server error</span>
        </div>

        <h1 class="mb-0" style="font-size: clamp(2.25rem, 5vw, 3.5rem); letter-spacing: -0.045em; line-height: 0.98">
          Something broke on our side.
        </h1>

        <p class="fg-3 mb-0" style="line-height: 1.6">
          We logged this failure automatically and notified the on-call engineer. Try reloading the page, or share the
          request ID below if the issue persists.
        </p>

        <div
          class="bg-1 border p-3 d-flex flex-wrap align-items-center justify-content-between gap-2"
          style="border-radius: var(--radius)"
        >
          <div>
            <span class="fg-3 d-block" style="font-size: 0.75rem">Request ID</span>
            <code class="font-monospace small">{{ traceId }}</code>
          </div>
          <button sbButton type="button" variant="outline" size="sm" (click)="copy()">
            @if (copied()) {
              <svg lucideCheck [size]="14" aria-hidden="true"></svg>
            } @else {
              <svg lucideCopy [size]="14" aria-hidden="true"></svg>
            }
            {{ copied() ? "Copied" : "Copy ID" }}
          </button>
        </div>

        <div class="d-flex flex-wrap gap-2 pt-2">
          <button sbButton type="button" (click)="reload()">
            <svg lucideRefreshCw [size]="14" aria-hidden="true"></svg>
            Reload page
          </button>
          <a sbButton variant="outline" href="#">View status page</a>
        </div>
      </section>
    </main>
  `,
})
export class ErrorPage {
  protected readonly traceId = traceId;
  protected readonly copied = signal(false);

  protected copy() {
    navigator.clipboard?.writeText(traceId).catch(() => {});
    this.copied.set(true);
  }

  protected reload() {
    window.location.reload();
  }
}
