import { ChangeDetectionStrategy, Component } from "@angular/core";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarRight } from "@/components/sidebar-right";
import { SbSidebarImports } from "@/components/ui/sidebar";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AppSidebar, SidebarRight, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar-provider>
      <app-app-sidebar />
      <main sbSidebarInset>
        <header class="d-flex flex-shrink-0 align-items-center gap-3 border-bottom px-4" style="height: 3.5rem">
          <sb-sidebar-trigger />
          <span class="fw-medium">Website redesign</span>
        </header>
        <div class="d-flex flex-grow-1 flex-column gap-3 p-5">
          <h1 class="h4 mb-0">Overview</h1>
          <p class="fg-3 mb-0" style="max-width: 36rem">
            The left sidebar is the product. The right one is this project, and it steps aside below the large breakpoint.
          </p>
          <div class="bg-1 rounded-7 flex-grow-1" style="min-height: 16rem"></div>
        </div>
      </main>
      <app-sidebar-right />
    </sb-sidebar-provider>
  `,
})
export class HomePage {}
