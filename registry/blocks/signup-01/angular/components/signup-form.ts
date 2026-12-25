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
    <sb-card>
      <sb-card-header>
        <sb-card-title>Create an account</sb-card-title>
        <sb-card-description>Enter your information below to create your account</sb-card-description>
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
              <sb-field-description>
                We'll use this to contact you. We will not share your email with anyone else.
              </sb-field-description>
            </sb-field>
            <sb-field>
              <label sbFieldLabel for="password">Password</label>
              <input sbInput id="password" type="password" required />
              <sb-field-description>Must be at least 8 characters long.</sb-field-description>
            </sb-field>
            <sb-field>
              <label sbFieldLabel for="confirm-password">Confirm Password</label>
              <input sbInput id="confirm-password" type="password" required />
              <sb-field-description>Please confirm your password.</sb-field-description>
            </sb-field>
            <sb-field-group>
              <sb-field>
                <button sbButton type="submit">Create Account</button>
                <button sbButton variant="outline" type="button">Sign up with Google</button>
                <sb-field-description class="px-7 text-center">
                  Already have an account? <a href="#">Sign in</a>
                </sb-field-description>
              </sb-field>
            </sb-field-group>
          </sb-field-group>
        </form>
      </sb-card-content>
    </sb-card>
  `,
})
export class SignupForm {}
