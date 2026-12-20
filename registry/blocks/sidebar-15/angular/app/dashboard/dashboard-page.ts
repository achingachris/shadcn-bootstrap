import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SidebarLeft } from "@/components/sidebar-left";
import { SidebarRight } from "@/components/sidebar-right";
import { SbBreadcrumbImports } from "@/components/ui/breadcrumb";
import { SbSeparator } from "@/components/ui/separator";
import { SbSidebarImports } from "@/components/ui/sidebar";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-dashboard-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SidebarLeft, SidebarRight, SbBreadcrumbImports, SbSeparator, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar-provider>
      <app-sidebar-left />
      <main sbSidebarInset>
        <header class="position-sticky top-0 d-flex flex-shrink-0 align-items-center gap-3 bg-body" style="height: 3.5rem">
          <div class="d-flex flex-grow-1 align-items-center gap-3 px-4">
            <sb-sidebar-trigger />
            <sb-separator orientation="vertical" class="me-3 align-self-center" style="height: 1rem" />
            <nav sbBreadcrumb>
              <ol sbBreadcrumbList>
                <li sbBreadcrumbItem>
                  <span sbBreadcrumbPage class="text-truncate">Project Management &amp; Task Tracking</span>
                </li>
              </ol>
            </nav>
          </div>
        </header>
        <div class="d-flex flex-grow-1 flex-column gap-5 p-5">
          <div class="mx-auto w-100 bg-1 rounded-7" style="height: 6rem; max-width: 48rem"></div>
          <div class="mx-auto w-100 bg-1 rounded-7" style="height: 100vh; max-width: 48rem"></div>
        </div>
      </main>
      <app-sidebar-right />
    </sb-sidebar-provider>
  `,
})
export class DashboardPage {}
