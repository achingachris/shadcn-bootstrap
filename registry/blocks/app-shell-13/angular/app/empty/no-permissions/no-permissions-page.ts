import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideCheck, LucideLock } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";

// The link is a plain <a> so the block runs without a router; with the Angular router, give it routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-no-permissions-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, LucideLock, SbBadge, SbButton],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center p-7">
      <section class="w-100 d-flex flex-column gap-4" style="max-width: 36rem">
        <div class="d-flex align-items-center justify-content-between border-bottom pb-3">
          <span class="d-inline-flex align-items-center gap-2 small fw-medium">
            <svg lucideLock [size]="15" aria-hidden="true"></svg>
            Restricted section
          </span>
          <span sbBadge variant="outline">Current role: Editor</span>
        </div>

        <div>
          <h1 class="h2 mb-2" style="letter-spacing: -0.04em">Billing &amp; Invoices requires Admin access.</h1>
          <p class="fg-3 mb-0">
            Signed in as <span class="font-monospace">amina&#64;northwind.com</span>. Workspace admins manage payment
            methods, tax records, and seat upgrades.
          </p>
        </div>

        @if (requested()) {
          <div role="status" class="bg-1 p-3 d-flex align-items-center gap-2 small" style="border-radius: var(--radius)">
            <svg lucideCheck [size]="15" aria-hidden="true"></svg>
            <span>Access request sent to Jordan Kim and Samir Rahman.</span>
          </div>
        } @else {
          <div class="d-flex flex-wrap gap-2">
            <button sbButton type="button" (click)="requested.set(true)">Request admin access</button>
            <a sbButton variant="outline" href="#">Back to overview</a>
          </div>
        }
      </section>
    </main>
  `,
})
export class NoPermissionsPage {
  protected readonly requested = signal(false);
}
