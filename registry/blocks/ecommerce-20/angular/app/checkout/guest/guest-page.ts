import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbSeparator } from "@/components/ui/separator";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-guest-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbFieldImports, SbInput, SbSeparator],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
      <header class="border-bottom pb-4">
        <h1 class="h3 mb-1" style="letter-spacing: -0.03em">Checkout</h1>
        <p class="fg-3 mb-0">No account required.</p>
      </header>

      <div class="d-flex flex-column gap-2">
        <p class="small fg-3 mb-0 text-uppercase" style="letter-spacing: 0.06em">Express pay</p>
        <div class="d-grid gap-2">
          <button
            sbButton
            type="button"
            variant="outline"
            [style.outline]="mode() === 'express' ? '2px solid var(--foreground)' : null"
            [style.outline-offset]="mode() === 'express' ? '2px' : null"
            (click)="mode.set('express')"
          >
            Pay with Apple Pay
          </button>
          <button
            sbButton
            type="button"
            variant="outline"
            [style.outline]="mode() === 'express' ? '2px solid var(--foreground)' : null"
            [style.outline-offset]="mode() === 'express' ? '2px' : null"
            (click)="mode.set('express')"
          >
            Pay with Google Pay
          </button>
        </div>
        @if (mode() === "express") {
          <p class="fg-3 small mb-0" role="status">Express pay sheet would open here in a live storefront.</p>
        }
      </div>

      <div class="d-flex align-items-center gap-3">
        <sb-separator class="w-auto flex-grow-1" />
        <span class="fg-3 small text-nowrap">or continue as guest</span>
        <sb-separator class="w-auto flex-grow-1" />
      </div>

      <form class="d-flex flex-column gap-3" (submit)="$event.preventDefault(); mode.set('guest')">
        <sb-field>
          <label sbFieldLabel for="guest-email">Email</label>
          <input sbInput id="guest-email" type="email" required autocomplete="email" />
          <sb-field-description>Order updates go here. You can create an account later.</sb-field-description>
        </sb-field>
        <button sbButton type="submit">Continue as guest</button>
      </form>

      @if (mode() === "guest") {
        <p class="fg-3 small mb-0" role="status">Guest checkout continues to shipping.</p>
      }

      <p class="small mb-0">
        Already shopping with us?
        <a href="#">Sign in</a>
      </p>
    </main>
  `,
})
export class GuestPage {
  protected readonly mode = signal<"guest" | "express" | null>(null);
}
