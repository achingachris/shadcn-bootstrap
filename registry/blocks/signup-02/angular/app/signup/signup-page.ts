import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideGalleryVerticalEnd } from "@lucide/angular";
import { SignupForm } from "@/components/signup-form";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbImage } from "@/components/ui/image";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-signup-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideGalleryVerticalEnd, SignupForm, SbRow, SbCol, SbImage],
  host: { class: "d-contents" },
  template: `
    <div sbRow [gutter]="0" class="min-vh-100">
      <div sbCol [span]="12" [lg]="6" class="d-flex flex-column gap-5 p-7 md:p-11">
        <div class="d-flex justify-content-center gap-3 md:justify-content-start">
          <a href="#" class="d-flex align-items-center gap-3 fw-medium fg-body text-decoration-none">
            <div
              class="d-flex align-items-center justify-content-center rounded-5 bg-primary fg-contrast-primary"
              style="width: 1.5rem; height: 1.5rem"
            >
              <svg lucideGalleryVerticalEnd [size]="16"></svg>
            </div>
            Acme Inc.
          </a>
        </div>
        <div class="d-flex flex-grow-1 align-items-center justify-content-center">
          <div class="w-100" style="max-width: 20rem">
            <app-signup-form />
          </div>
        </div>
      </div>
      <div sbCol [lg]="6" class="position-relative d-none lg:d-block bg-2">
        <img sbImage src="/placeholder.svg" alt="Image" class="position-absolute top-0 start-0 w-100 h-100 object-fit-cover cover" />
      </div>
    </div>
  `,
  styles: `
    /* The cover image is dimmed and grayed in dark mode, like shadcn's dark:brightness-[0.2] dark:grayscale. */
    @layer custom {
      :host-context([data-bs-theme="dark"]) .cover {
        filter: brightness(0.2) grayscale(1);
      }

      @media (prefers-color-scheme: dark) {
        :host-context(:root:not([data-bs-theme="light"])) .cover {
          filter: brightness(0.2) grayscale(1);
        }
      }
    }
  `,
})
export class SignupPage {}
