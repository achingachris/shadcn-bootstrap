import { ChangeDetectionStrategy, Component } from "@angular/core";
import {
  LucideCamera,
  LucideChartBar,
  LucideCircleArrowUp,
  LucideCircleHelp,
  LucideClipboardList,
  LucideDatabase,
  LucideFile,
  LucideFileCode,
  LucideFileText,
  LucideFolder,
  LucideLayoutDashboard,
  LucideList,
  LucideSearch,
  LucideSettings,
  LucideUsers,
} from "@lucide/angular";

import { NavDocuments } from "@/components/nav-documents";
import { NavMain } from "@/components/nav-main";
import { NavSecondary } from "@/components/nav-secondary";
import { NavUser } from "@/components/nav-user";
import { SbSidebarImports } from "@/components/ui/sidebar";

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/placeholder.svg",
  },
  navMain: [
    { title: "Dashboard", url: "#", icon: LucideLayoutDashboard },
    { title: "Lifecycle", url: "#", icon: LucideList },
    { title: "Analytics", url: "#", icon: LucideChartBar },
    { title: "Projects", url: "#", icon: LucideFolder },
    { title: "Team", url: "#", icon: LucideUsers },
  ],
  navClouds: [
    {
      title: "Capture",
      icon: LucideCamera,
      isActive: true,
      url: "#",
      items: [
        { title: "Active Proposals", url: "#" },
        { title: "Archived", url: "#" },
      ],
    },
    {
      title: "Proposal",
      icon: LucideFileText,
      url: "#",
      items: [
        { title: "Active Proposals", url: "#" },
        { title: "Archived", url: "#" },
      ],
    },
    {
      title: "Prompts",
      icon: LucideFileCode,
      url: "#",
      items: [
        { title: "Active Proposals", url: "#" },
        { title: "Archived", url: "#" },
      ],
    },
  ],
  navSecondary: [
    { title: "Settings", url: "#", icon: LucideSettings },
    { title: "Get Help", url: "#", icon: LucideCircleHelp },
    { title: "Search", url: "#", icon: LucideSearch },
  ],
  documents: [
    { name: "Data Library", url: "#", icon: LucideDatabase },
    { name: "Reports", url: "#", icon: LucideClipboardList },
    { name: "Word Assistant", url: "#", icon: LucideFile },
  ],
};

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
// The page wraps this in <sb-sidebar collapsible="offcanvas" variant="inset"> (React's AppSidebar renders the
// Sidebar itself): the inset variant's CSS finds the sidebar as a child or grandchild of the wrapper, and in
// here it would be deeper.
@Component({
  selector: "app-app-sidebar",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCircleArrowUp, NavDocuments, NavMain, NavSecondary, NavUser, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar-header>
      <ul sbSidebarMenu>
        <li sbSidebarMenuItem>
          <a sbSidebarMenuButton href="#" class="p-2">
            <svg lucideCircleArrowUp style="width: 1.25rem; height: 1.25rem"></svg>
            <span class="fs-md fw-semibold">Acme Inc.</span>
          </a>
        </li>
      </ul>
    </sb-sidebar-header>
    <sb-sidebar-content>
      <app-nav-main [items]="data.navMain" />
      <app-nav-documents [items]="data.documents" />
      <app-nav-secondary [items]="data.navSecondary" class="mt-auto" />
    </sb-sidebar-content>
    <sb-sidebar-footer>
      <app-nav-user [user]="data.user" />
    </sb-sidebar-footer>
  `,
})
export class AppSidebar {
  protected readonly data = data;
}
