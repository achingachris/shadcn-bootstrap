import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-login-form",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbCardImports, SbFieldImports, SbInput],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex flex-column gap-7">
      <sb-card>
        <sb-card-header>
          <sb-card-title>Login to your account</sb-card-title>
          <sb-card-description>Enter your email below to login to your account</sb-card-description>
        </sb-card-header>
        <sb-card-content>
          <form>
            <sb-field-group>
              <sb-field>
                <label sbFieldLabel for="email">Email</label>
                <input sbInput id="email" type="email" placeholder="m@example.com" required />
              </sb-field>
              <sb-field>
                <div class="d-flex align-items-center">
                  <label sbFieldLabel for="password">Password</label>
                  <a href="#" class="ms-auto small">Forgot your password?</a>
                </div>
                <input sbInput id="password" type="password" required />
              </sb-field>
              <sb-field>
                <button sbButton type="submit">Login</button>
                <button sbButton variant="outline" type="button">Login with Google</button>
                <sb-field-description class="text-center">
                  Don't have an account? <a href="#">Sign up</a>
                </sb-field-description>
              </sb-field>
            </sb-field-group>
          </form>
        </sb-card-content>
      </sb-card>
    </div>
  `,
})
export class LoginForm {}
