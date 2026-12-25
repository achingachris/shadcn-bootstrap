import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LoginForm } from "@/components/login-form";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-login-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LoginForm],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex min-vh-100 w-100 align-items-center justify-content-center p-7 md:p-11">
      <div class="w-100" style="max-width: 24rem">
        <app-login-form />
      </div>
    </div>
  `,
})
export class LoginPage {}
