import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideCheck, LucideX } from "@lucide/angular";

import { SbAlertImports } from "@/components/ui/alert";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";

type Status = "idle" | "applied" | "invalid" | "expired";

const rules: Record<string, Status> = {
  SPRING20: "applied",
  OLDCODE: "expired",
};

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-coupon-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, LucideX, SbAlertImports, SbButton, SbFieldImports, SbInput],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 28rem">
      <header class="border-bottom pb-4">
        <p class="fg-3 small mb-1">Checkout</p>
        <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Coupon</h1>
      </header>

      <p class="fg-3 small mb-0">Try <code>SPRING20</code>, <code>OLDCODE</code>, or any other value.</p>

      @if (status() === "applied" && appliedCode()) {
        <sb-alert>
          <sb-alert-title class="d-flex align-items-center gap-2">
            <svg lucideCheck [size]="16" aria-hidden="true"></svg>
            Coupon applied
          </sb-alert-title>
          <sb-alert-description>
            <span class="d-flex align-items-center justify-content-between gap-2 flex-wrap">
              <span>
                <strong>{{ appliedCode() }}</strong> saves 20% on this order.
              </span>
              <button sbButton type="button" variant="outline" size="sm" (click)="clear()">
                <svg lucideX [size]="14" aria-hidden="true"></svg>
                Remove
              </button>
            </span>
          </sb-alert-description>
        </sb-alert>
      } @else {
        <sb-field>
          <label sbFieldLabel for="coupon">Discount code</label>
          <div class="d-flex flex-wrap gap-2">
            <input
              sbInput
              id="coupon"
              class="flex-grow-1"
              [value]="value()"
              placeholder="Enter code"
              autocomplete="off"
              [attr.aria-invalid]="status() === 'invalid' || status() === 'expired'"
              (input)="onChange($event)"
              (keydown.enter)="$event.preventDefault(); apply()"
            />
            <button sbButton type="button" (click)="apply()">Apply</button>
          </div>
          @if (status() === "invalid") {
            <sb-field-description class="fg-danger">That code is not valid.</sb-field-description>
          }
          @if (status() === "expired") {
            <sb-field-description class="fg-danger">That code has expired.</sb-field-description>
          }
        </sb-field>
      }
    </main>
  `,
})
export class CouponPage {
  protected readonly value = signal("");
  protected readonly status = signal<Status>("idle");
  protected readonly appliedCode = signal<string | null>(null);

  protected apply() {
    const code = this.value().trim().toUpperCase();
    if (!code) return;
    const next = rules[code] ?? "invalid";
    this.status.set(next);
    this.appliedCode.set(next === "applied" ? code : null);
  }

  protected clear() {
    this.status.set("idle");
    this.appliedCode.set(null);
    this.value.set("");
  }

  protected onChange(event: Event) {
    this.value.set((event.target as HTMLInputElement).value);
    if (this.status() !== "idle") this.status.set("idle");
  }
}
