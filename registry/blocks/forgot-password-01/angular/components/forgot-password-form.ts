import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-forgot-password-form",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbCardImports, SbFieldImports, SbInput],
  host: { class: "d-contents" },
  template: `
    <sb-card>
      <sb-card-header>
        <sb-card-title>Forgot your password</sb-card-title>
        <sb-card-description>Enter your email and we will send you a link to reset it.</sb-card-description>
      </sb-card-header>
      <sb-card-content>
        <form>
          <sb-field-group>
            <sb-field>
              <label sbFieldLabel for="email">Email</label>
              <input sbInput id="email" type="email" placeholder="m@example.com" required />
            </sb-field>
            <sb-field>
              <button sbButton type="submit">Send reset link</button>
              <sb-field-description class="text-center">
                Remembered it? <a href="#">Log in</a>
              </sb-field-description>
            </sb-field>
          </sb-field-group>
        </form>
      </sb-card-content>
    </sb-card>
  `,
})
export class ForgotPasswordForm {}
