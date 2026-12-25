import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { LucideChevronRight, LucideDynamicIcon, type LucideIcon } from "@lucide/angular";

import { SbCollapsibleImports } from "@/components/ui/collapsible";
import { SbSidebarImports } from "@/components/ui/sidebar";

// Bootstrap's collapse plugin opens each item (data-bs-toggle="collapse" on the button), so these
// buttons can't also carry a data-bs-toggle="tooltip" and show no tooltip while collapsed to icons.
// [open] sets where each item starts, as React's defaultOpen does; Bootstrap's events keep it in step.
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
            <div sbCollapsible [open]="item.isActive ?? false">
              <button sbSidebarMenuButton sbCollapsibleTrigger>
                @if (item.icon) {
                  <svg [lucideIcon]="item.icon"></svg>
                }
                <span>{{ item.title }}</span>
                <svg lucideChevronRight class="collapsible-icon ms-auto" style="--sb-collapsible-icon-rotate: 90deg"></svg>
              </button>
              <div sbCollapsibleContent>
                <ul sbSidebarMenuSub>
                  @for (subItem of item.items ?? []; track subItem.title) {
                    <li sbSidebarMenuSubItem>
                      <a sbSidebarMenuSubButton [href]="subItem.url">
                        <span>{{ subItem.title }}</span>
                      </a>
                    </li>
                  }
                </ul>
              </div>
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
      icon?: LucideIcon;
      isActive?: boolean;
      items?: { title: string; url: string }[];
    }[]
  >();
}
