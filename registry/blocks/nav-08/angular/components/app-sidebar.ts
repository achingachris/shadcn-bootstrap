import { ChangeDetectionStrategy, Component } from "@angular/core";
import {
  LucideCalendar,
  LucideDynamicIcon,
  LucideFolderKanban,
  LucideHouse,
  LucideInbox,
  LucideLifeBuoy,
  LucideSettings,
  type LucideIcon,
} from "@lucide/angular";

import { SbSidebarImports } from "@/components/ui/sidebar";

const items: { title: string; href: string; icon: LucideIcon; active?: boolean }[] = [
  { title: "Home", href: "#", icon: LucideHouse, active: true },
  { title: "Inbox", href: "#", icon: LucideInbox },
  { title: "Projects", href: "#", icon: LucideFolderKanban },
  { title: "Calendar", href: "#", icon: LucideCalendar },
  { title: "Settings", href: "#", icon: LucideSettings },
];

// Each item's icon comes from its data, so it renders through Lucide's dynamic icon (svg[lucideIcon]).
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-app-sidebar",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideDynamicIcon, LucideLifeBuoy, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar>
      <sb-sidebar-header>
        <ul sbSidebarMenu>
          <li sbSidebarMenuItem>
            <a sbSidebarMenuButton size="lg" href="#">
              <span
                class="d-flex flex-shrink-0 align-items-center justify-content-center rounded-6"
                style="width: 2rem; height: 2rem; color: var(--sidebar-primary-foreground); background-color: var(--sidebar-primary)"
              >A</span>
              <span class="fw-medium">Acme</span>
            </a>
          </li>
        </ul>
      </sb-sidebar-header>
      <sb-sidebar-content>
        <sb-sidebar-group>
          <div sbSidebarGroupLabel>Workspace</div>
          <sb-sidebar-group-content>
            <ul sbSidebarMenu>
              @for (item of items; track item.title) {
                <li sbSidebarMenuItem>
                  <a sbSidebarMenuButton [href]="item.href" [isActive]="item.active">
                    <svg [lucideIcon]="item.icon"></svg>
                    <span>{{ item.title }}</span>
                  </a>
                </li>
              }
            </ul>
          </sb-sidebar-group-content>
        </sb-sidebar-group>
      </sb-sidebar-content>
      <sb-sidebar-footer>
        <ul sbSidebarMenu>
          <li sbSidebarMenuItem>
            <a sbSidebarMenuButton href="#">
              <svg lucideLifeBuoy></svg>
              <span>Help</span>
            </a>
          </li>
        </ul>
      </sb-sidebar-footer>
      <button sbSidebarRail></button>
    </sb-sidebar>
  `,
})
export class AppSidebar {
  protected readonly items = items;
}
