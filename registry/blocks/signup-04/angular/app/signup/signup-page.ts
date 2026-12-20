import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SignupForm } from "@/components/signup-form";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-signup-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SignupForm],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex min-vh-100 flex-column align-items-center justify-content-center bg-2 p-7 md:p-11">
      <app-signup-form />
    </div>
  `,
})
export class SignupPage {}
