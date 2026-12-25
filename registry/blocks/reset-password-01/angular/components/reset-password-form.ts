import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-reset-password-form",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbCardImports, SbFieldImports, SbInput],
  host: { class: "d-contents" },
  template: `
    <sb-card>
      <sb-card-header>
        <sb-card-title>Reset your password</sb-card-title>
        <sb-card-description>Choose a new password for your account.</sb-card-description>
      </sb-card-header>
      <sb-card-content>
        <form>
          <sb-field-group>
            <sb-field>
              <label sbFieldLabel for="password">New password</label>
              <input sbInput id="password" type="password" required />
              <sb-field-description>Must be at least 8 characters long.</sb-field-description>
            </sb-field>
            <sb-field>
              <label sbFieldLabel for="confirm-password">Confirm password</label>
              <input sbInput id="confirm-password" type="password" required />
            </sb-field>
            <sb-field>
              <button sbButton type="submit">Reset password</button>
              <sb-field-description class="text-center">
                <a href="#">Back to log in</a>
              </sb-field-description>
            </sb-field>
          </sb-field-group>
        </form>
      </sb-card-content>
    </sb-card>
  `,
})
export class ResetPasswordForm {}
