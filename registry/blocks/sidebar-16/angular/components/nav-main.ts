import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { LucideChevronRight, LucideDynamicIcon, type LucideIcon } from "@lucide/angular";

import { SbCollapsibleImports } from "@/components/ui/collapsible";
import { SbSidebarImports } from "@/components/ui/sidebar";

// The collapsible sits inside the menu item (a <div> can't be a child of the menu's <ul>), so the
// action isn't a direct child of the item and the sidebar CSS doesn't make room for it: the button
// gets that padding itself.
// [open] is the initial state, React's defaultOpen; Bootstrap's Collapse toggles it from there.
// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-nav-main",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideChevronRight, LucideDynamicIcon, SbCollapsibleImports, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar-group>
      <div sbSidebarGroupLabel>Platform</div>
      <ul sbSidebarMenu>
        @for (item of items(); track item.title) {
          <li sbSidebarMenuItem>
            <div sbCollapsible [open]="!!item.isActive">
              <a sbSidebarMenuButton [href]="item.url" [tooltip]="item.title">
                <svg [lucideIcon]="item.icon"></svg>
                <span>{{ item.title }}</span>
              </a>
              @if (item.items?.length) {
                <button sbSidebarMenuAction sbCollapsibleTrigger>
                  <svg lucideChevronRight class="collapsible-icon" style="--sb-collapsible-icon-rotate: 90deg"></svg>
                  <span class="visually-hidden">Toggle</span>
                </button>
                <div sbCollapsibleContent>
                  <ul sbSidebarMenuSub>
                    @for (subItem of item.items; track subItem.title) {
                      <li sbSidebarMenuSubItem>
                        <a sbSidebarMenuSubButton [href]="subItem.url">
                          <span>{{ subItem.title }}</span>
                        </a>
                      </li>
                    }
                  </ul>
                </div>
              }
            </div>
          </li>
        }
      </ul>
    </sb-sidebar-group>
  `,
})
export class NavMain {
  readonly items = input.required<
    {
      title: string;
      url: string;
      icon: LucideIcon;
      isActive?: boolean;
      items?: {
        title: string;
        url: string;
      }[];
    }[]
  >();
}
