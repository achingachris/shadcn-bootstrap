import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { SearchForm } from "@/components/search-form";
import { VersionSwitcher } from "@/components/version-switcher";
import { SbSidebarImports } from "@/components/ui/sidebar";

// This is sample data.
const data = {
  versions: ["1.0.1", "1.1.0-alpha", "2.0.0-beta1"],
  navMain: [
    {
      title: "Getting Started",
      url: "#",
      items: [
        { title: "Installation", url: "#" },
        { title: "Project Structure", url: "#" },
      ],
    },
    {
      title: "Build Your Application",
      url: "#",
      items: [
        { title: "Routing", url: "#" },
        { title: "Data Fetching", url: "#", isActive: true },
        { title: "Rendering", url: "#" },
        { title: "Caching", url: "#" },
        { title: "Styling", url: "#" },
        { title: "Optimizing", url: "#" },
        { title: "Configuring", url: "#" },
        { title: "Testing", url: "#" },
        { title: "Authentication", url: "#" },
        { title: "Deploying", url: "#" },
        { title: "Upgrading", url: "#" },
        { title: "Examples", url: "#" },
      ],
    },
    {
      title: "API Reference",
      url: "#",
      items: [
        { title: "Components", url: "#" },
        { title: "File Conventions", url: "#" },
        { title: "Functions", url: "#" },
        { title: "next.config.js Options", url: "#" },
        { title: "CLI", url: "#" },
        { title: "Edge Runtime", url: "#" },
      ],
    },
    {
      title: "Architecture",
      url: "#",
      items: [
        { title: "Accessibility", url: "#" },
        { title: "Fast Refresh", url: "#" },
        { title: "Next.js Compiler", url: "#" },
        { title: "Supported Browsers", url: "#" },
        { title: "Turbopack", url: "#" },
      ],
    },
  ],
};

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-app-sidebar",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SearchForm, VersionSwitcher, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar [side]="side()" [variant]="variant()" [collapsible]="collapsible()">
      <sb-sidebar-header>
        <app-version-switcher [versions]="data.versions" [defaultVersion]="data.versions[0]" />
        <app-search-form />
      </sb-sidebar-header>
      <sb-sidebar-content>
        <!-- We create a SidebarGroup for each parent. -->
        @for (item of data.navMain; track item.title) {
          <sb-sidebar-group>
            <div sbSidebarGroupLabel>{{ item.title }}</div>
            <sb-sidebar-group-content>
              <ul sbSidebarMenu>
                @for (sub of item.items; track sub.title) {
                  <li sbSidebarMenuItem>
                    <a sbSidebarMenuButton [href]="sub.url" [isActive]="sub.isActive">{{ sub.title }}</a>
                  </li>
                }
              </ul>
            </sb-sidebar-group-content>
          </sb-sidebar-group>
        }
      </sb-sidebar-content>
      <button sbSidebarRail></button>
    </sb-sidebar>
  `,
})
export class AppSidebar {
  // The Sidebar's own options, as React's AppSidebar passes its props on to it.
  readonly side = input<"left" | "right">("left");
  readonly variant = input<"sidebar" | "floating" | "inset">("sidebar");
  readonly collapsible = input<"offcanvas" | "icon" | "none">("offcanvas");
  protected readonly data = data;
}
