import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideCheck, LucideFingerprintPattern, LucideLaptop, LucideSmartphone } from "@lucide/angular";

import { SbButton } from "@/components/ui/button";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
// The primary "Continue with passkey" button is inverted to sit on the dark panel through Bootstrap's --bs-btn-* tokens.
// Lucide's Fingerprint icon is LucideFingerprintPattern in @lucide/angular (lucideFingerprint is its alias).
@Component({
  selector: "app-passkey-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, LucideFingerprintPattern, LucideLaptop, LucideSmartphone, SbButton],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
      <section class="w-100 border overflow-hidden" style="max-width: 30rem; border-radius: calc(var(--radius) + 6px)">
        <div class="p-6 md:p-7 d-flex flex-column gap-4" style="background: var(--foreground); color: var(--background)">
          <div class="d-flex align-items-center justify-content-between gap-2">
            <span class="fw-semibold">Acme</span>
            <div role="tablist" aria-label="Passkey flow" class="d-flex gap-1">
              @for (item of flows; track item) {
                <button
                  type="button"
                  role="tab"
                  [attr.aria-selected]="flow() === item"
                  class="btn btn-sm"
                  style="cursor: pointer"
                  [style.background]="flow() === item ? 'var(--background)' : 'transparent'"
                  [style.color]="flow() === item ? 'var(--foreground)' : 'var(--background)'"
                  [style.border-color]="flow() === item ? 'var(--background)' : 'color-mix(in oklch, var(--background) 30%, transparent)'"
                  (click)="choose(item)"
                >
                  {{ item === "signin" ? "Sign in" : "Add key" }}
                </button>
              }
            </div>
          </div>

          <div class="d-flex flex-column gap-2 pt-2">
            <svg lucideFingerprintPattern [size]="28" aria-hidden="true"></svg>
            <h1 class="h2 mb-0" style="color: inherit; letter-spacing: -0.04em; line-height: 1.05">
              {{ flow() === "signin" ? "Use your passkey" : "Save a passkey on this device" }}
            </h1>
            <p class="mb-0 small" style="opacity: 0.78; line-height: 1.55">
              {{
                flow() === "signin"
                  ? "Confirm with Touch ID or your security key. Your biometric never leaves this device."
                  : "Skip passwords and SMS codes next time. Passkeys sync across your signed-in devices."
              }}
            </p>
          </div>

          <div>
            <button
              sbButton
              type="button"
              class="w-100"
              style="--bs-btn-color: var(--foreground); --bs-btn-bg: var(--background); --bs-btn-border-color: var(--background); --bs-btn-hover-color: var(--foreground); --bs-btn-hover-bg: var(--background); --bs-btn-hover-border-color: var(--background)"
              (click)="status.set('done')"
            >
              @if (status() === "done") {
                <svg lucideCheck [size]="16" aria-hidden="true"></svg>
                {{ flow() === "signin" ? "Verified with Touch ID" : "Passkey saved to MacBook Pro" }}
              } @else if (flow() === "signin") {
                Continue with passkey
              } @else {
                Create passkey
              }
            </button>
          </div>
        </div>

        <div class="p-6 md:p-7 bg-body d-flex flex-column gap-4">
          <dl class="d-flex flex-column gap-3 mb-0 small">
            <div class="d-flex align-items-start gap-3">
              <svg lucideLaptop [size]="16" class="mt-1 flex-shrink-0 fg-3" aria-hidden="true"></svg>
              <div>
                <dt class="fw-medium">This device</dt>
                <dd class="fg-3 mb-0">MacBook Pro · Touch ID ready</dd>
              </div>
            </div>
            <div class="d-flex align-items-start gap-3">
              <svg lucideSmartphone [size]="16" class="mt-1 flex-shrink-0 fg-3" aria-hidden="true"></svg>
              <div>
                <dt class="fw-medium">Another device</dt>
                <dd class="fg-3 mb-0">Scan a QR code with your phone or insert a USB security key.</dd>
              </div>
            </div>
          </dl>

          <div class="border-top pt-3 d-flex flex-wrap align-items-center justify-content-between gap-2 small">
            <a href="#">Sign in with email instead</a>
            @if (status() === "done") {
              <button sbButton type="button" variant="ghost" size="sm" (click)="status.set('idle')">Reset</button>
            } @else {
              <span class="fg-3">WebAuthn / FIDO2</span>
            }
          </div>
        </div>
      </section>
    </main>
  `,
})
export class PasskeyPage {
  protected readonly flows = ["signin", "enroll"] as const;
  protected readonly flow = signal<"signin" | "enroll">("signin");
  protected readonly status = signal<"idle" | "done">("idle");

  protected choose(item: "signin" | "enroll") {
    this.flow.set(item);
    this.status.set("idle");
  }
}
