import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideGalleryVerticalEnd } from "@lucide/angular";
import { NavMain } from "@/components/nav-main";
import { SidebarOptInForm } from "@/components/sidebar-opt-in-form";
import { SbSidebarImports } from "@/components/ui/sidebar";

// This is sample data.
const data = {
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
  imports: [LucideGalleryVerticalEnd, NavMain, SidebarOptInForm, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar>
      <sb-sidebar-header>
        <ul sbSidebarMenu>
          <li sbSidebarMenuItem>
            <a sbSidebarMenuButton size="lg" href="#">
              <div
                class="d-flex flex-shrink-0 align-items-center justify-content-center rounded-6"
                style="width: 2rem; height: 2rem; color: var(--sidebar-primary-foreground); background-color: var(--sidebar-primary)"
              >
                <svg lucideGalleryVerticalEnd [size]="16"></svg>
              </div>
              <div class="d-flex flex-column lh-1" style="gap: 0.125rem">
                <span class="fw-medium">Documentation</span>
                <span>v1.0.0</span>
              </div>
            </a>
          </li>
        </ul>
      </sb-sidebar-header>
      <sb-sidebar-content>
        <app-nav-main [items]="data.navMain" />
      </sb-sidebar-content>
      <sb-sidebar-footer>
        <div class="p-1">
          <app-sidebar-opt-in-form />
        </div>
      </sb-sidebar-footer>
      <button sbSidebarRail></button>
    </sb-sidebar>
  `,
})
export class AppSidebar {
  protected readonly data = data;
}
