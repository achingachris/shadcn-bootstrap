import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import {
  LucideAudioWaveform,
  LucideBookOpen,
  LucideBot,
  LucideChartPie,
  LucideCommand,
  LucideFrame,
  LucideGalleryVerticalEnd,
  LucideMap,
  LucideSettings2,
  LucideSquareTerminal,
} from "@lucide/angular";

import { NavMain } from "@/components/nav-main";
import { NavProjects } from "@/components/nav-projects";
import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";
import { SbSidebarImports } from "@/components/ui/sidebar";

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/placeholder.svg",
  },
  teams: [
    { name: "Acme Inc", logo: LucideGalleryVerticalEnd, plan: "Enterprise" },
    { name: "Acme Corp.", logo: LucideAudioWaveform, plan: "Startup" },
    { name: "Evil Corp.", logo: LucideCommand, plan: "Free" },
  ],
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
  projects: [
    { name: "Design Engineering", url: "#", icon: LucideFrame },
    { name: "Sales & Marketing", url: "#", icon: LucideChartPie },
    { name: "Travel", url: "#", icon: LucideMap },
  ],
};

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
// side, variant and collapsible go to <sb-sidebar>, as React's AppSidebar passes its props to Sidebar.
@Component({
  selector: "app-app-sidebar",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NavMain, NavProjects, NavUser, TeamSwitcher, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar [side]="side()" [variant]="variant()" [collapsible]="collapsible()">
      <sb-sidebar-header>
        <app-team-switcher [teams]="data.teams" />
      </sb-sidebar-header>
      <sb-sidebar-content>
        <app-nav-main [items]="data.navMain" />
        <app-nav-projects [projects]="data.projects" />
      </sb-sidebar-content>
      <sb-sidebar-footer>
        <app-nav-user [user]="data.user" />
      </sb-sidebar-footer>
      <button sbSidebarRail></button>
    </sb-sidebar>
  `,
})
export class AppSidebar {
  readonly side = input<"left" | "right">("left");
  readonly variant = input<"sidebar" | "floating" | "inset">("sidebar");
  readonly collapsible = input<"offcanvas" | "icon" | "none">("icon");
  protected readonly data = data;
}
