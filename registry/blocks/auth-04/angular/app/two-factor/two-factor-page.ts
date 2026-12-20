import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideKeyRound, LucideShieldCheck } from "@lucide/angular";

import { SbButton } from "@/components/ui/button";
import { SbCheckbox } from "@/components/ui/checkbox";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbInputOTPImports } from "@/components/ui/input-otp";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-two-factor-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideKeyRound, LucideShieldCheck, SbButton, SbCheckbox, SbFieldImports, SbInput, SbInputOTPImports],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center bg-1 p-7 md:p-11">
      <section
        class="w-100 bg-body border p-5 md:p-7 d-flex flex-column gap-4"
        style="max-width: 28rem; border-radius: calc(var(--radius) + 4px)"
      >
        <div class="d-flex align-items-center justify-content-between">
          <span class="d-inline-flex align-items-center gap-2 small fw-medium">
            <svg lucideShieldCheck [size]="16" aria-hidden="true"></svg>
            Two-factor verification
          </span>
          <span class="fg-3 small">Step 2 of 2</span>
        </div>

        @if (verified()) {
          <div role="status" class="d-flex flex-column gap-3 border-top pt-4">
            <h1 class="h3 mb-0" style="letter-spacing: -0.03em">Device verified</h1>
            <p class="fg-3 mb-0">
              {{
                trustDevice()
                  ? "This browser is trusted for 30 days. Redirecting you to Northwind."
                  : "Signed in for this session only. Redirecting you to Northwind."
              }}
            </p>
            <div>
              <button sbButton type="button" variant="outline" size="sm" (click)="reset()">Try another code</button>
            </div>
          </div>
        } @else {
          <form class="d-flex flex-column gap-4" (submit)="$event.preventDefault(); verified.set(true)">
            <div>
              <h1 class="h3 mb-2" style="letter-spacing: -0.03em">
                {{ mode() === "totp" ? "Enter your 6-digit code" : "Enter a recovery code" }}
              </h1>
              <p class="fg-3 mb-0 small">
                {{
                  mode() === "totp"
                    ? "Open your authenticator app and enter or paste the code for Acme."
                    : "Use one of the backup codes saved when you enabled two-factor authentication."
                }}
              </p>
            </div>

            <sb-field-group>
              @if (mode() === "totp") {
                <sb-field>
                  <label sbFieldLabel for="otp-code">Authentication code</label>
                  <sb-input-otp inputId="otp-code" [maxLength]="6" [(value)]="code" (complete)="verified.set(true)">
                    <sb-input-otp-group>
                      <sb-input-otp-slot index="0" />
                      <sb-input-otp-slot index="1" />
                      <sb-input-otp-slot index="2" />
                    </sb-input-otp-group>
                    <sb-input-otp-separator />
                    <sb-input-otp-group>
                      <sb-input-otp-slot index="3" />
                      <sb-input-otp-slot index="4" />
                      <sb-input-otp-slot index="5" />
                    </sb-input-otp-group>
                  </sb-input-otp>
                  <sb-field-description>Paste from your password manager or authenticator app.</sb-field-description>
                </sb-field>
              } @else {
                <sb-field>
                  <label sbFieldLabel for="recovery-code">Recovery code</label>
                  <input
                    sbInput
                    id="recovery-code"
                    autocomplete="one-time-code"
                    required
                    placeholder="XXXX-XXXX-XX"
                    class="font-monospace"
                    [value]="recovery()"
                    (input)="recovery.set(valueOf($event))"
                  />
                  <sb-field-description>Each recovery code can only be used once.</sb-field-description>
                </sb-field>
              }

              <div class="d-flex align-items-center gap-2">
                <input
                  type="checkbox"
                  sbCheckbox
                  id="trust-device"
                  [checked]="trustDevice()"
                  (change)="trustDevice.set(checkedOf($event))"
                />
                <label for="trust-device" class="small mb-0" style="cursor: pointer">Trust this browser for 30 days</label>
              </div>
            </sb-field-group>

            <button sbButton type="submit" class="w-100" [disabled]="incomplete()">Verify and continue</button>

            <div class="border-top pt-3 d-flex flex-wrap align-items-center justify-content-between gap-2 small">
              <button sbButton type="button" variant="ghost" size="sm" class="px-0" (click)="toggleMode()">
                <svg lucideKeyRound [size]="14" aria-hidden="true"></svg>
                {{ mode() === "totp" ? "Use a recovery code" : "Use authenticator app" }}
              </button>
              <a href="#" class="fg-3">Use a passkey instead</a>
            </div>
          </form>
        }
      </section>
    </main>
  `,
})
export class TwoFactorPage {
  protected readonly mode = signal<"totp" | "recovery">("totp");
  protected readonly code = signal("");
  protected readonly recovery = signal("");
  protected readonly trustDevice = signal(true);
  protected readonly verified = signal(false);

  protected readonly incomplete = computed(() =>
    this.mode() === "totp" ? this.code().length < 6 : this.recovery().trim().length < 6,
  );

  protected reset() {
    this.verified.set(false);
    this.code.set("");
    this.recovery.set("");
  }

  protected toggleMode() {
    this.mode.set(this.mode() === "totp" ? "recovery" : "totp");
  }

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement).value;
  }

  protected checkedOf(event: Event) {
    return (event.target as HTMLInputElement).checked;
  }
}
