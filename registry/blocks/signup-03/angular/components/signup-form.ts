import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-signup-form",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbCardImports, SbFieldImports, SbInput],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex flex-column gap-7">
      <sb-card>
        <sb-card-header class="text-center">
          <sb-card-title class="text-lg">Create your account</sb-card-title>
          <sb-card-description>Enter your email below to create your account</sb-card-description>
        </sb-card-header>
        <sb-card-content>
          <form>
            <sb-field-group>
              <sb-field>
                <label sbFieldLabel for="name">Full Name</label>
                <input sbInput id="name" type="text" placeholder="John Doe" required />
              </sb-field>
              <sb-field>
                <label sbFieldLabel for="email">Email</label>
                <input sbInput id="email" type="email" placeholder="m@example.com" required />
              </sb-field>
              <sb-field>
                <sb-field class="d-grid grid-cols-2 gap-5">
                  <sb-field>
                    <label sbFieldLabel for="password">Password</label>
                    <input sbInput id="password" type="password" required />
                  </sb-field>
                  <sb-field>
                    <label sbFieldLabel for="confirm-password">Confirm Password</label>
                    <input sbInput id="confirm-password" type="password" required />
                  </sb-field>
                </sb-field>
                <sb-field-description>Must be at least 8 characters long.</sb-field-description>
              </sb-field>
              <sb-field>
                <button sbButton type="submit">Create Account</button>
                <sb-field-description class="text-center">
                  Already have an account? <a href="#">Sign in</a>
                </sb-field-description>
              </sb-field>
            </sb-field-group>
          </form>
        </sb-card-content>
      </sb-card>
      <sb-field-description class="px-7 text-center">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>
        and <a href="#">Privacy Policy</a>.
      </sb-field-description>
    </div>
  `,
})
export class SignupForm {}
