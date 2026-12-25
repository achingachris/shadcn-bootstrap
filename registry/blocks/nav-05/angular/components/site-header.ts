import { ChangeDetectionStrategy, Component } from "@angular/core";
import {
  LucideBlocks,
  LucideBookOpen,
  LucideBuilding,
  LucideChartColumn,
  LucideDynamicIcon,
  LucideLock,
  LucideRocket,
  LucideWorkflow,
  type LucideIcon,
} from "@lucide/angular";

import { SbButton } from "@/components/ui/button";
import { SbNavbarImports } from "@/components/ui/navbar";
import { SbNavigationMenuImports } from "@/components/ui/navigation-menu";

type Item = { href: string; icon: LucideIcon; title: string; description: string };

// Each panel link: an icon, a title and a line of description. Its icon comes from the data, so it
// renders through Lucide's dynamic icon (svg[lucideIcon]). LucideChartColumn is lucide-react's BarChart3.
const product: Item[] = [
  { href: "#", icon: LucideRocket, title: "Launch", description: "Ship a project without a setup guide." },
  { href: "#", icon: LucideChartColumn, title: "Analytics", description: "See who uses what, without a second tool." },
  { href: "#", icon: LucideWorkflow, title: "Automations", description: "Hand the next step to a teammate." },
];

const solutions: Item[] = [
  { href: "#", icon: LucideBuilding, title: "Enterprise", description: "Roles, SSO, and an audit log." },
  { href: "#", icon: LucideBlocks, title: "Agencies", description: "One login, a workspace per client." },
  { href: "#", icon: LucideLock, title: "Security", description: "Encryption, sessions, and export." },
  { href: "#", icon: LucideBookOpen, title: "Docs", description: "Guides written for the person shipping it." },
];

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-site-header",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideDynamicIcon, SbButton, SbNavbarImports, SbNavigationMenuImports],
  host: { class: "d-contents" },
  template: `
    <nav sbNavbar expand="lg" aria-label="Main">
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
        <nav sbNavigationMenu aria-label="Primary">
          <ul sbNavigationMenuList>
            <li sbNavigationMenuItem>
              <button sbNavigationMenuTrigger>Product</button>
              <sb-navigation-menu-content class="md:grid-cols-2" style="width: min(40rem, calc(100vw - 2rem))">
                <a sbNavigationMenuLink href="#" class="align-items-start" style="grid-row: span 3; background: var(--muted)">
                  <span class="fw-medium mb-2">Acme Platform</span>
                  <span class="fg-3 lh-sm">Projects, docs, and billing in one workspace.</span>
                </a>
                @for (item of product; track item.title) {
                  <a sbNavigationMenuLink [href]="item.href" class="flex-row align-items-start gap-3">
                    <svg [lucideIcon]="item.icon"></svg>
                    <span>
                      <span class="d-block fw-medium lh-1">{{ item.title }}</span>
                      <span class="d-block mt-1 fg-3">{{ item.description }}</span>
                    </span>
                  </a>
                }
              </sb-navigation-menu-content>
            </li>
            <li sbNavigationMenuItem>
              <button sbNavigationMenuTrigger>Solutions</button>
              <sb-navigation-menu-content class="md:grid-cols-2" style="width: min(40rem, calc(100vw - 2rem))">
                @for (item of solutions; track item.title) {
                  <a sbNavigationMenuLink [href]="item.href" class="flex-row align-items-start gap-3">
                    <svg [lucideIcon]="item.icon"></svg>
                    <span>
                      <span class="d-block fw-medium lh-1">{{ item.title }}</span>
                      <span class="d-block mt-1 fg-3">{{ item.description }}</span>
                    </span>
                  </a>
                }
              </sb-navigation-menu-content>
            </li>
            <li sbNavigationMenuItem>
              <a sbNavigationMenuLink href="#" class="navigation-menu-trigger">Pricing</a>
            </li>
            <li sbNavigationMenuItem>
              <a sbNavigationMenuLink href="#" class="navigation-menu-trigger" active>Docs</a>
            </li>
          </ul>
        </nav>
      </dialog>
      <sb-navbar-actions>
        <a sbButton variant="outline" size="sm" href="#">Log in</a>
        <a sbButton size="sm" href="#">Sign up</a>
      </sb-navbar-actions>
    </nav>
  `,
})
export class SiteHeader {
  protected readonly product = product;
  protected readonly solutions = solutions;
}
