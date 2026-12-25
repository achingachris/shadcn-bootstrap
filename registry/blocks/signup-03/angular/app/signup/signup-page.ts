import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideGalleryVerticalEnd } from "@lucide/angular";
import { SignupForm } from "@/components/signup-form";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-signup-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideGalleryVerticalEnd, SignupForm],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex min-vh-100 flex-column align-items-center justify-content-center gap-7 bg-2 p-7 md:p-11">
      <div class="d-flex w-100 flex-column gap-7" style="max-width: 24rem">
        <a href="#" class="d-flex align-items-center gap-3 align-self-center fw-medium fg-body text-decoration-none">
          <div
            class="d-flex align-items-center justify-content-center rounded-5 bg-primary fg-contrast-primary"
            style="width: 1.5rem; height: 1.5rem"
          >
            <svg lucideGalleryVerticalEnd [size]="16"></svg>
          </div>
          Acme Inc.
        </a>
        <app-signup-form />
      </div>
    </div>
  `,
})
export class SignupPage {}
