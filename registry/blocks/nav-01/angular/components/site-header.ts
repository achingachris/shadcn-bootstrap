import { ChangeDetectionStrategy, Component, booleanAttribute, input } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbNavbarImports } from "@/components/ui/navbar";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-site-header",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbNavbarImports],
  host: { class: "d-contents" },
  template: `
    <nav sbNavbar expand="md" aria-label="Main" [class.navbar-floating]="floating()">
      <button sbNavbarToggle></button>
      <a sbNavbarBrand href="#">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M7 2h10" />
          <path d="M5 6h14" />
          <rect width="18" height="12" x="3" y="10" rx="2" />
        </svg>
        Acme Inc
      </a>
      <dialog sbNavbarContent heading="Acme Inc">
        <ul sbNavbarNav>
          <li sbNavbarItem><a sbNavbarLink href="#" active>Product</a></li>
          <li sbNavbarItem><a sbNavbarLink href="#">Pricing</a></li>
          <li sbNavbarItem><a sbNavbarLink href="#">Docs</a></li>
          <li sbNavbarItem><a sbNavbarLink href="#">Blog</a></li>
        </ul>
      </dialog>
      <sb-navbar-actions>
        <a sbButton variant="outline" size="sm" href="#">Log in</a>
        <a sbButton size="sm" href="#">Sign up</a>
      </sb-navbar-actions>
    </nav>
  `,
})
export class SiteHeader {
  /** Inset from the page edges, like nav-02. */
  readonly floating = input(false, { transform: booleanAttribute });
}
