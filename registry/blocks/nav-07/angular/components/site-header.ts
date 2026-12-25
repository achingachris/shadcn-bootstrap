import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, signal } from "@angular/core";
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
    <nav sbNavbar expand="md" aria-label="Main" class="bar" [class.solid]="solid()">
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
          <li sbNavbarItem><a sbNavbarLink href="#">Stories</a></li>
          <li sbNavbarItem><a sbNavbarLink href="#">Pricing</a></li>
        </ul>
      </dialog>
      <sb-navbar-actions>
        <a sbButton variant="ghost" size="sm" class="ghost" href="#">Log in</a>
        <a sbButton size="sm" href="#">Start free</a>
      </sb-navbar-actions>
    </nav>
  `,
  styles: `
    @layer custom {
      .bar {
        position: fixed;
        inset-inline: 0;
        inset-block-start: 0;
        z-index: 20;
        background-color: transparent;
        border-block-end-color: transparent;
        color: white;
        transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease;
      }

      .bar .navbar-brand,
      .bar .navbar-nav .nav-link,
      .bar .navbar-toggler {
        color: white;
      }

      .bar .navbar-nav .nav-link:hover {
        color: white;
        background-color: rgb(255 255 255 / 14%);
      }

      .bar .btn.ghost {
        color: white;
      }

      .bar .btn.ghost:hover {
        background-color: rgb(255 255 255 / 14%);
      }

      .solid {
        background-color: color-mix(in oklch, var(--background) 92%, transparent);
        border-block-end-color: var(--border);
        color: var(--foreground);
      }

      .solid .navbar-brand,
      .solid .navbar-nav .nav-link,
      .solid .navbar-toggler,
      .solid .btn.ghost {
        color: var(--foreground);
      }

      .solid .navbar-nav .nav-link:hover,
      .solid .btn.ghost:hover {
        color: var(--foreground);
        background-color: var(--accent);
      }

      @media (prefers-reduced-motion: reduce) {
        .bar {
          transition: none;
        }
      }
    }
  `,
})
export class SiteHeader {
  /** Clear over the hero; solid once the page has scrolled past the first 24px. */
  protected readonly solid = signal(false);

  constructor() {
    const onScroll = () => this.solid.set(window.scrollY > 24);
    // In the browser only (window), after the first render, as React's effect runs.
    afterNextRender(() => {
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    });
    inject(DestroyRef).onDestroy(() => {
      if (typeof window !== "undefined") window.removeEventListener("scroll", onScroll);
    });
  }
}
