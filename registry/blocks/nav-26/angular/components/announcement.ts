import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideX } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbNavbarImports } from "@/components/ui/navbar";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-announcement",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideX, SbButton, SbNavbarImports],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex min-vh-100 flex-column">
      @if (open()) {
        <div
          class="d-flex align-items-center justify-content-center gap-3 border-bottom px-4 py-2 fs-sm"
          role="region"
          aria-label="Announcement"
        >
          <p class="mb-0 text-center">Workspace roles are in beta. <a href="#">Read the notes</a></p>
          <button sbButton variant="ghost" size="icon-sm" class="flex-shrink-0" aria-label="Dismiss announcement" (click)="open.set(false)">
            <svg lucideX></svg>
          </button>
        </div>
      }
      <nav sbNavbar expand="always" aria-label="Main">
        <a sbNavbarBrand href="#">Acme</a>
        <dialog sbNavbarContent heading="Acme">
          <ul sbNavbarNav>
            <li sbNavbarItem><a sbNavbarLink href="#" active>Product</a></li>
            <li sbNavbarItem><a sbNavbarLink href="#">Pricing</a></li>
          </ul>
        </dialog>
      </nav>
      <main class="p-7">
        <p class="fg-3 mb-0" style="max-width: 36rem">
          The bar sits above the navbar and leaves when it is dismissed. It is a region, so it has a name.
        </p>
      </main>
    </div>
  `,
})
export class Announcement {
  protected readonly open = signal(true);
}
