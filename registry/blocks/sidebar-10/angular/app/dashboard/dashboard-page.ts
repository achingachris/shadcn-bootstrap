import { ChangeDetectionStrategy, Component } from "@angular/core";
import { AppSidebar } from "@/components/app-sidebar";
import { NavActions } from "@/components/nav-actions";
import { SbBreadcrumbImports } from "@/components/ui/breadcrumb";
import { SbSeparator } from "@/components/ui/separator";
import { SbSidebarImports } from "@/components/ui/sidebar";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-dashboard-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AppSidebar, NavActions, SbBreadcrumbImports, SbSeparator, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar-provider>
      <app-app-sidebar />
      <main sbSidebarInset>
        <header class="d-flex flex-shrink-0 align-items-center gap-3" style="height: 3.5rem">
          <div class="d-flex flex-grow-1 align-items-center gap-3 px-4" style="min-width: 0">
            <sb-sidebar-trigger />
            <sb-separator orientation="vertical" class="me-3 align-self-center" style="height: 1rem" />
            <nav sbBreadcrumb style="min-width: 0">
              <ol sbBreadcrumbList>
                <li sbBreadcrumbItem style="min-width: 0">
                  <span sbBreadcrumbPage class="d-block text-truncate">Project Management &amp; Task Tracking</span>
                </li>
              </ol>
            </nav>
          </div>
          <div class="ms-auto px-4">
            <app-nav-actions />
          </div>
        </header>
        <div class="d-flex flex-grow-1 flex-column gap-5 px-5 py-11">
          <div class="mx-auto w-100 bg-1 rounded-7" style="height: 6rem; max-width: 48rem"></div>
          <div class="mx-auto w-100 flex-grow-1 bg-1 rounded-7" style="max-width: 48rem"></div>
        </div>
      </main>
    </sb-sidebar-provider>
  `,
})
export class DashboardPage {}
