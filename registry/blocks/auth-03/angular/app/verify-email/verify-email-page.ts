import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideCircleCheck, LucideMailCheck } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-verify-email-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCircleCheck, LucideMailCheck, SbBadge, SbButton, SbFieldImports, SbRow, SbCol, SbInput],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
      <div class="w-100" style="max-width: 52rem">
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3 mb-5">
          <div class="d-flex align-items-center gap-2">
            <span class="fw-semibold">Acme</span>
            <span class="fg-3">/</span>
            <span class="fg-3 small">Email verification</span>
          </div>
          <span sbBadge [variant]="verified() ? 'default' : 'outline'">{{ verified() ? "Verified" : "Pending confirmation" }}</span>
        </div>

        <div sbRow [gutter]="6" class="align-items-start">
          <div sbCol [span]="12" [lg]="6">
            <div class="d-flex flex-column gap-3">
              @if (verified()) {
                <svg lucideCircleCheck [size]="24" aria-hidden="true"></svg>
              } @else {
                <svg lucideMailCheck [size]="24" aria-hidden="true"></svg>
              }
              <h1 class="mb-0" style="font-size: clamp(2rem, 4vw, 2.75rem); letter-spacing: -0.04em; line-height: 1.05">
                {{ verified() ? "Your address is confirmed." : "Confirm your email address." }}
              </h1>
              <p class="fg-3 mb-0" style="line-height: 1.55">
                @if (verified()) {
                  {{ email() }} is now verified. You can invite teammates, receive review alerts, and manage billing.
                } @else {
                  We sent a confirmation link to {{ email() }}. Confirming your address keeps account recovery and workspace invites secure.
                }
              </p>
              <ul class="d-flex flex-column gap-2 list-unstyled border-top pt-3 mb-0 small fg-3">
                <li>01 · Receive notifications when reviews need sign-off</li>
                <li>02 · Invite collaborators to shared projects</li>
                <li>03 · Recover access if you lose a device</li>
              </ul>
            </div>
          </div>

          <div sbCol [span]="12" [lg]="6">
            <div class="border-top pt-4 d-flex flex-column gap-4">
              @if (verified()) {
                <div class="d-flex flex-column gap-3">
                  <p class="mb-0 fw-medium">Everything is ready.</p>
                  <div class="d-flex flex-wrap gap-2">
                    <a sbButton href="#">Go to workspace</a>
                    <button sbButton type="button" variant="ghost" (click)="verified.set(false)">Reset preview</button>
                  </div>
                </div>
              } @else if (editing()) {
                <form (submit)="onSubmit($event)">
                  <sb-field-group>
                    <sb-field>
                      <label sbFieldLabel for="verify-email-input">New email address</label>
                      <input
                        sbInput
                        id="verify-email-input"
                        type="email"
                        autocomplete="email"
                        required
                        [value]="draft()"
                        (input)="draft.set(valueOf($event))"
                      />
                    </sb-field>
                    <div class="d-flex flex-wrap gap-2">
                      <button sbButton type="submit">Update and resend</button>
                      <button sbButton type="button" variant="outline" (click)="editing.set(false)">Cancel</button>
                    </div>
                  </sb-field-group>
                </form>
              } @else {
                <div class="d-flex flex-column gap-1">
                  <span class="fg-3 small">Sent to</span>
                  <span class="font-monospace fw-medium">{{ email() }}</span>
                </div>
                <div class="d-flex flex-wrap gap-2">
                  <button sbButton type="button" (click)="resend()">Resend verification email</button>
                  <button sbButton type="button" variant="outline" (click)="startEditing()">Change email</button>
                </div>
                @if (notice()) {
                  <p role="status" class="fg-3 small mb-0">{{ notice() }}</p>
                }
                <div class="border-top pt-3 d-flex align-items-center justify-content-between gap-2">
                  <span class="fg-3 small">Already clicked the link?</span>
                  <button sbButton type="button" variant="ghost" size="sm" (click)="verified.set(true)">Check status</button>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </main>
  `,
})
export class VerifyEmailPage {
  protected readonly email = signal("amina@northwind.com");
  protected readonly draft = signal("amina@northwind.com");
  protected readonly editing = signal(false);
  protected readonly verified = signal(false);
  protected readonly notice = signal<string | null>(null);

  protected onSubmit(event: Event) {
    event.preventDefault();
    this.email.set(this.draft());
    this.editing.set(false);
    this.notice.set(`Updated address and sent a new confirmation to ${this.draft()}.`);
  }

  protected resend() {
    this.notice.set(`Sent another verification link to ${this.email()}.`);
  }

  protected startEditing() {
    this.draft.set(this.email());
    this.editing.set(true);
  }

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement).value;
  }
}
