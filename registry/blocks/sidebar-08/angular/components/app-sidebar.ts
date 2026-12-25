import { ChangeDetectionStrategy, Component } from "@angular/core";
import {
  LucideBookOpen,
  LucideBot,
  LucideChartPie,
  LucideCommand,
  LucideFrame,
  LucideLifeBuoy,
  LucideMap,
  LucideSend,
  LucideSettings2,
  LucideSquareTerminal,
} from "@lucide/angular";

import { NavMain } from "@/components/nav-main";
import { NavProjects } from "@/components/nav-projects";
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
    {
      title: "Playground",
      url: "#",
      icon: LucideSquareTerminal,
      isActive: true,
      items: [
        { title: "History", url: "#" },
        { title: "Starred", url: "#" },
        { title: "Settings", url: "#" },
      ],
    },
    {
      title: "Models",
      url: "#",
      icon: LucideBot,
      items: [
        { title: "Genesis", url: "#" },
        { title: "Explorer", url: "#" },
        { title: "Quantum", url: "#" },
      ],
    },
    {
      title: "Documentation",
      url: "#",
      icon: LucideBookOpen,
      items: [
        { title: "Introduction", url: "#" },
        { title: "Get Started", url: "#" },
        { title: "Tutorials", url: "#" },
        { title: "Changelog", url: "#" },
      ],
    },
    {
      title: "Settings",
      url: "#",
      icon: LucideSettings2,
      items: [
        { title: "General", url: "#" },
        { title: "Team", url: "#" },
        { title: "Billing", url: "#" },
        { title: "Limits", url: "#" },
      ],
    },
  ],
  navSecondary: [
    { title: "Support", url: "#", icon: LucideLifeBuoy },
    { title: "Feedback", url: "#", icon: LucideSend },
  ],
  projects: [
    { name: "Design Engineering", url: "#", icon: LucideFrame },
    { name: "Sales & Marketing", url: "#", icon: LucideChartPie },
    { name: "Travel", url: "#", icon: LucideMap },
  ],
};

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
// The page wraps this in <sb-sidebar variant="inset"> (React's AppSidebar renders the Sidebar itself): the
// inset variant's CSS finds the sidebar as a child or grandchild of the wrapper, and in here it would be deeper.
@Component({
  selector: "app-app-sidebar",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCommand, NavMain, NavProjects, NavSecondary, NavUser, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar-header>
      <ul sbSidebarMenu>
        <li sbSidebarMenuItem>
          <a sbSidebarMenuButton size="lg" href="#">
            <span
              class="d-flex flex-shrink-0 align-items-center justify-content-center rounded-6"
              style="width: 2rem; height: 2rem; color: var(--sidebar-primary-foreground); background-color: var(--sidebar-primary)"
            >
              <svg lucideCommand [size]="16"></svg>
            </span>
            <span class="d-grid flex-grow-1 text-start fs-sm lh-sm" style="min-width: 0">
              <span class="text-truncate fw-medium">Acme Inc</span>
              <span class="text-truncate fs-xs">Enterprise</span>
            </span>
          </a>
        </li>
      </ul>
    </sb-sidebar-header>
    <sb-sidebar-content>
      <app-nav-main [items]="data.navMain" />
      <app-nav-projects [projects]="data.projects" />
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
