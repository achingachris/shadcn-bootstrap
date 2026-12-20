import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideSearch } from "@lucide/angular";

import { SbButton } from "@/components/ui/button";
import { SbInput } from "@/components/ui/input";
import { SbNavbarImports } from "@/components/ui/navbar";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-site-header",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideSearch, SbButton, SbInput, SbNavbarImports],
  host: { class: "d-contents" },
  template: `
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
          <li sbNavbarItem><a sbNavbarLink href="#" active>Docs</a></li>
          <li sbNavbarItem><a sbNavbarLink href="#">Components</a></li>
          <li sbNavbarItem><a sbNavbarLink href="#">Blocks</a></li>
        </ul>
        <form class="search" role="search" action="#">
          <svg lucideSearch aria-hidden="true"></svg>
          <input sbInput type="search" placeholder="Search docs" aria-label="Search docs" />
        </form>
      </dialog>
      <sb-navbar-actions>
        <a sbButton size="sm" href="#">Sign up</a>
      </sb-navbar-actions>
    </nav>
  `,
  styles: `
    @layer custom {
      .search {
        position: relative;
        display: flex;
        align-items: center;
        width: 100%;
      }

      .search svg {
        position: absolute;
        inset-inline-start: 0.75rem;
        top: 50%;
        width: 1rem;
        height: 1rem;
        color: var(--muted-foreground);
        pointer-events: none;
        translate: 0 -50%;
      }

      .search .form-control {
        padding-inline-start: 2.25rem;
      }

      @container (width >= 768px) {
        .search {
          width: 18rem;
          margin-inline-start: auto;
        }
      }
    }
  `,
})
export class SiteHeader {}
