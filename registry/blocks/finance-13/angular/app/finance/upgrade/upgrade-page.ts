import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideCheck, LucideX } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbSeparator } from "@/components/ui/separator";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-upgrade-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, LucideX, SbBadge, SbButton, SbSeparator],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 position-relative p-4 md:p-7">
      <div class="mx-auto" style="max-width: 40rem" [attr.aria-hidden]="open() || null">
        <p class="fg-3 small mb-1">Billing</p>
        <h1 class="h2 mb-3" style="letter-spacing: -0.04em">Your plan</h1>
        <p class="mb-4">You are on Starter. Upgrade when you need more seats or advanced reports.</p>
        <button sbButton type="button" (click)="open.set(true)">Compare upgrade</button>
      </div>

      @if (open()) {
        <div
          class="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-4 backdrop"
          role="presentation"
        >
          <div role="dialog" aria-modal="true" aria-labelledby="upgrade-title" class="p-4 md:p-5 panel">
            <div class="d-flex align-items-start justify-content-between gap-3 mb-4">
              <div>
                <span sbBadge variant="outline" class="mb-2">Upgrade</span>
                <h2 id="upgrade-title" class="h4 mb-1" style="letter-spacing: -0.03em">Move to Pro</h2>
                <p class="fg-3 small mb-0">Keep your data. Unlock the next tier today.</p>
              </div>
              <button
                sbButton
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Close upgrade dialog"
                (click)="open.set(false)"
              >
                <svg lucideX [size]="16" aria-hidden="true"></svg>
              </button>
            </div>

            <div class="d-grid grid-cols-2 gap-3 mb-4">
              <div class="border rounded-3 p-3">
                <p class="fg-3 small mb-1">Current</p>
                <p class="fw-semibold mb-1">{{ current.name }}</p>
                <p class="mb-3">
                  <span class="h4 mb-0" style="letter-spacing: -0.03em">{{ current.price }}</span>
                  <span class="fg-3 small">/mo</span>
                </p>
                <ul class="list-unstyled mb-0 d-flex flex-column gap-2">
                  @for (feature of current.features; track feature) {
                    <li class="d-flex align-items-start gap-2 small">
                      <svg lucideCheck [size]="14" class="flex-shrink-0 mt-1" aria-hidden="true"></svg>
                      {{ feature }}
                    </li>
                  }
                </ul>
              </div>
              <div class="rounded-3 p-3" style="background: var(--foreground); color: var(--background)">
                <p class="small mb-1" style="opacity: 0.78">Next</p>
                <p class="fw-semibold mb-1" style="color: inherit">{{ next.name }}</p>
                <p class="mb-3" style="color: inherit">
                  <span class="h4 mb-0" style="color: inherit; letter-spacing: -0.03em">{{ next.price }}</span>
                  <span class="small" style="opacity: 0.78">/mo</span>
                </p>
                <ul class="list-unstyled mb-0 d-flex flex-column gap-2">
                  @for (feature of next.features; track feature) {
                    <li class="d-flex align-items-start gap-2 small">
                      <svg lucideCheck [size]="14" class="flex-shrink-0 mt-1" aria-hidden="true"></svg>
                      {{ feature }}
                    </li>
                  }
                </ul>
              </div>
            </div>

            <sb-separator class="mb-4" />

            <div class="d-flex flex-wrap gap-2">
              <button sbButton type="button" class="flex-grow-1">Upgrade to Pro</button>
              <button sbButton type="button" variant="outline" class="flex-grow-1" (click)="open.set(false)">
                Stay on Starter
              </button>
            </div>
          </div>
        </div>
      }
    </main>
  `,
  styles: `
    @layer custom {
      .backdrop {
        background: color-mix(in oklch, var(--foreground) 42%, transparent);
      }

      .panel {
        max-width: 34rem;
        width: 100%;
        background: var(--background);
        color: var(--foreground);
        border-radius: calc(var(--radius) + 4px);
        box-shadow: 0 18px 48px color-mix(in oklch, var(--foreground) 18%, transparent);
      }

      @media (prefers-reduced-motion: reduce) {
        .panel {
          box-shadow: none;
        }
      }
    }
  `,
})
export class UpgradePage {
  protected readonly current = {
    name: "Starter",
    price: "$12",
    features: ["1 workspace", "3 seats", "Basic reports"],
  };

  protected readonly next = {
    name: "Pro",
    price: "$29",
    features: ["Unlimited workspaces", "10 seats", "Advanced reports", "Priority support"],
  };

  protected readonly open = signal(true);
}
