import { ChangeDetectionStrategy, Component } from "@angular/core";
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
    <div class="centered">
      <nav sbNavbar expand="md" aria-label="Main">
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
          Acme
        </a>
        <dialog sbNavbarContent heading="Acme">
          <ul sbNavbarNav>
            <li sbNavbarItem><a sbNavbarLink href="#" active>Product</a></li>
            <li sbNavbarItem><a sbNavbarLink href="#">Pricing</a></li>
            <li sbNavbarItem><a sbNavbarLink href="#">Docs</a></li>
          </ul>
        </dialog>
        <sb-navbar-actions>
          <a sbButton variant="ghost" size="sm" href="#">Log in</a>
          <a sbButton size="sm" href="#">Sign up</a>
        </sb-navbar-actions>
      </nav>
    </div>
  `,
  styles: `
    /* Center the brand once the navbar is wide enough to show its links. Below that, Bootstrap's drawer layout stays as it is.
       ::ng-deep reaches .container-fluid, which <nav sbNavbar> renders. */
    @layer custom {
      @container (width >= 768px) {
        .centered ::ng-deep .container-fluid {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
        }

        .centered .navbar-content {
          grid-column: 1;
          grid-row: 1;
          justify-self: start;
        }

        .centered .navbar-brand {
          grid-column: 2;
          grid-row: 1;
          margin: 0;
        }

        .centered .navbar-actions {
          grid-column: 3;
          grid-row: 1;
          justify-self: end;
          margin: 0;
        }
      }
    }
  `,
})
export class SiteHeader {}
