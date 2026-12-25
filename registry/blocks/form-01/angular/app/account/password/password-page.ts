import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideCheck, LucideX } from "@lucide/angular";

import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbPasswordStrengthImports } from "@/components/ui/password-strength";

const rules = [
  { id: "length", label: "At least 12 characters", test: (v: string) => v.length >= 12 },
  { id: "upper", label: "One uppercase letter", test: (v: string) => /[A-Z]/.test(v) },
  { id: "lower", label: "One lowercase letter", test: (v: string) => /[a-z]/.test(v) },
  { id: "number", label: "One number", test: (v: string) => /\d/.test(v) },
  { id: "symbol", label: "One symbol", test: (v: string) => /[^A-Za-z0-9]/.test(v) },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-password-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, LucideX, SbButton, SbCardImports, SbFieldImports, SbInput, SbPasswordStrengthImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 28rem">
      <sb-card>
        <sb-card-header>
          <sb-card-title>Change password</sb-card-title>
          <sb-card-description>Pick a new password you do not use anywhere else.</sb-card-description>
        </sb-card-header>
        <sb-card-content>
          @if (saved()) {
            <p class="mb-0" role="status">Password updated. Sign in again on other devices.</p>
          } @else {
            <form class="d-flex flex-column gap-4" (submit)="submit($event)">
              <sb-field-group>
                <sb-field>
                  <label sbFieldLabel for="current-password">Current password</label>
                  <input
                    sbInput
                    id="current-password"
                    type="password"
                    autocomplete="current-password"
                    required
                    [value]="current()"
                    (input)="current.set(valueOf($event))"
                  />
                </sb-field>
                <sb-field>
                  <label sbFieldLabel for="new-password">New password</label>
                  <input
                    sbInput
                    id="new-password"
                    type="password"
                    autocomplete="new-password"
                    required
                    [value]="next()"
                    (input)="next.set(valueOf($event))"
                  />
                  <sb-password-strength [minLength]="12" />
                  <sb-password-strength-text />
                </sb-field>
                <sb-field>
                  <label sbFieldLabel for="confirm-password">Confirm password</label>
                  <input
                    sbInput
                    id="confirm-password"
                    type="password"
                    autocomplete="new-password"
                    required
                    [attr.aria-invalid]="mismatch() ? true : null"
                    [value]="confirm()"
                    (input)="confirm.set(valueOf($event))"
                  />
                  @if (mismatch()) {
                    <sb-field-description class="fg-danger mb-0">Passwords do not match.</sb-field-description>
                  }
                </sb-field>
              </sb-field-group>

              <ul class="list-unstyled d-flex flex-column gap-2 mb-0">
                @for (check of checks(); track check.id) {
                  <li class="d-flex align-items-center gap-2 small">
                    @if (check.ok) {
                      <svg lucideCheck [size]="14" class="fg-success" aria-hidden="true"></svg>
                    } @else {
                      <svg lucideX [size]="14" class="fg-3" aria-hidden="true"></svg>
                    }
                    <span [class.fg-3]="!check.ok">{{ check.label }}</span>
                  </li>
                }
              </ul>

              <button sbButton type="submit" [disabled]="!allOk() || !match() || !current()">Update password</button>
            </form>
          }
        </sb-card-content>
        @if (saved()) {
          <sb-card-footer>
            <button sbButton type="button" variant="outline" (click)="saved.set(false)">Change again</button>
          </sb-card-footer>
        }
      </sb-card>
    </main>
  `,
})
export class PasswordPage {
  protected readonly current = signal("");
  protected readonly next = signal("");
  protected readonly confirm = signal("");
  protected readonly saved = signal(false);

  protected readonly checks = computed(() => rules.map((rule) => ({ ...rule, ok: rule.test(this.next()) })));
  protected readonly allOk = computed(() => this.checks().every((c) => c.ok));
  protected readonly match = computed(() => this.next().length > 0 && this.next() === this.confirm());
  protected readonly mismatch = computed(() => this.confirm().length > 0 && !this.match());

  protected submit(event: Event) {
    event.preventDefault();
    if (this.allOk() && this.match() && this.current()) this.saved.set(true);
  }

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement).value;
  }
}
