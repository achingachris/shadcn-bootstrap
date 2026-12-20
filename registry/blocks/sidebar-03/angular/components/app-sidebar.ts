import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { LucideGalleryVerticalEnd } from "@lucide/angular";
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
    {
      title: "Community",
      url: "#",
      items: [{ title: "Contribution Guide", url: "#" }],
    },
  ],
};


// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-app-sidebar",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideGalleryVerticalEnd, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar [side]="side()" [variant]="variant()" [collapsible]="collapsible()">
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
        <sb-sidebar-group>
          <ul sbSidebarMenu>
            @for (item of data.navMain; track item.title) {
              <li sbSidebarMenuItem>
                <a sbSidebarMenuButton [href]="item.url" class="fw-medium">{{ item.title }}</a>
                @if (item.items.length) {
                  <ul sbSidebarMenuSub>
                    @for (sub of item.items; track sub.title) {
                      <li sbSidebarMenuSubItem>
                        <a sbSidebarMenuSubButton [href]="sub.url" [isActive]="sub.isActive">{{ sub.title }}</a>
                      </li>
                    }
                  </ul>
                }
              </li>
            }
          </ul>
        </sb-sidebar-group>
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
