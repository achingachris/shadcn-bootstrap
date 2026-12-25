import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { LucideEllipsis, type LucideIcon } from "@lucide/angular";
import { SbDropdownMenuImports } from "@/components/ui/dropdown-menu";
import { SbSidebarImports } from "@/components/ui/sidebar";

export type NavMainItem = {
  title: string;
  url: string;
  icon?: LucideIcon;
  isActive?: boolean;
  items?: { title: string; url: string }[];
};

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-nav-main",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideEllipsis, SbDropdownMenuImports, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar-group>
      <ul sbSidebarMenu>
        @for (item of items(); track item.title) {
          <li sbSidebarMenuItem>
            <sb-dropdown-menu>
              <!-- Below the button on phones, beside the sidebar from md up. "fixed" lets the menu
                   leave the sidebar's scroll area. -->
              <button
                sbSidebarMenuButton
                sbDropdownMenuTrigger
                data-bs-placement="bottom-end md:end-start"
                data-bs-strategy="fixed"
              >
                {{ item.title }} <svg lucideEllipsis class="ms-auto"></svg>
              </button>
              @if (item.items?.length) {
                <sb-dropdown-menu-content class="rounded-6" style="min-width: 14rem">
                  @for (sub of item.items; track sub.title) {
                    <a sbDropdownMenuItem [href]="sub.url">{{ sub.title }}</a>
                  }
                </sb-dropdown-menu-content>
              }
            </sb-dropdown-menu>
          </li>
        }
      </ul>
    </sb-sidebar-group>
  `,
})
export class NavMain {
  readonly items = input.required<NavMainItem[]>();
}
