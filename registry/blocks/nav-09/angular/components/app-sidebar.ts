import { ChangeDetectionStrategy, Component } from "@angular/core";
import {
  LucideBookOpen,
  LucideDynamicIcon,
  LucideFolderKanban,
  LucideLayoutDashboard,
  type LucideIcon,
} from "@lucide/angular";

import { SbSidebarImports } from "@/components/ui/sidebar";

const groups: {
  title: string;
  icon: LucideIcon;
  href: string;
  items: { title: string; href: string; active?: boolean }[];
}[] = [
  {
    title: "Workspace",
    icon: LucideLayoutDashboard,
    href: "#",
    items: [
      { title: "Overview", href: "#" },
      { title: "Members", href: "#" },
      { title: "Billing", href: "#" },
    ],
  },
  {
    title: "Product",
    icon: LucideFolderKanban,
    href: "#",
    items: [
      { title: "Roadmap", href: "#", active: true },
      { title: "Releases", href: "#" },
      { title: "Feedback", href: "#" },
    ],
  },
  {
    title: "Docs",
    icon: LucideBookOpen,
    href: "#",
    items: [
      { title: "Guides", href: "#" },
      { title: "API", href: "#" },
    ],
  },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-app-sidebar",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideDynamicIcon, SbSidebarImports],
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
              <span class="fw-medium">Acme docs</span>
            </a>
          </li>
        </ul>
      </sb-sidebar-header>
      <sb-sidebar-content>
        <sb-sidebar-group>
          <div sbSidebarGroupLabel>Browse</div>
          <sb-sidebar-group-content>
            <ul sbSidebarMenu>
              @for (group of groups; track group.title) {
                <li sbSidebarMenuItem>
                  <a sbSidebarMenuButton [href]="group.href">
                    <svg [lucideIcon]="group.icon"></svg>
                    <span>{{ group.title }}</span>
                  </a>
                  <ul sbSidebarMenuSub>
                    @for (item of group.items; track item.title) {
                      <li sbSidebarMenuSubItem>
                        <a sbSidebarMenuSubButton [href]="item.href" [isActive]="item.active">{{ item.title }}</a>
                      </li>
                    }
                  </ul>
                </li>
              }
            </ul>
          </sb-sidebar-group-content>
        </sb-sidebar-group>
      </sb-sidebar-content>
    </sb-sidebar>
  `,
})
export class AppSidebar {
  protected readonly groups = groups;
}
