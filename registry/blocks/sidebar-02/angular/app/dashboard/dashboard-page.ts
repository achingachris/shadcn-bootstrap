import { ChangeDetectionStrategy, Component } from "@angular/core";
import { AppSidebar } from "@/components/app-sidebar";
import { SbBreadcrumbImports } from "@/components/ui/breadcrumb";
import { SbSeparator } from "@/components/ui/separator";
import { SbSidebarImports } from "@/components/ui/sidebar";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
// <sb-sidebar-trigger> has no input for its buttons' style and its host is display: contents, so the
// trigger's -0.25rem start margin sits on the host, shown as an inline-flex box for it.
@Component({
  selector: "app-dashboard-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AppSidebar, SbBreadcrumbImports, SbSeparator, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar-provider>
      <app-app-sidebar />
      <main sbSidebarInset>
        <header
          class="position-sticky top-0 d-flex flex-shrink-0 align-items-center gap-3 border-bottom bg-body px-5"
          style="height: 4rem"
        >
          <sb-sidebar-trigger style="display: inline-flex; margin-inline-start: -0.25rem" />
          <sb-separator orientation="vertical" class="me-3 align-self-center" style="height: 1rem" />
          <nav sbBreadcrumb>
            <ol sbBreadcrumbList>
              <li sbBreadcrumbItem class="d-none md:d-block">
                <a sbBreadcrumbLink href="#">Build Your Application</a>
              </li>
              <li sbBreadcrumbSeparator class="d-none md:d-block"></li>
              <li sbBreadcrumbItem>
                <span sbBreadcrumbPage>Data Fetching</span>
              </li>
            </ol>
          </nav>
        </header>
        <div class="d-flex flex-grow-1 flex-column gap-5 p-5">
          @for (index of placeholders; track index) {
            <div class="w-100 bg-1 rounded-6" style="height: 3rem"></div>
          }
        </div>
      </main>
    </sb-sidebar-provider>
  `,
})
export class DashboardPage {
  protected readonly placeholders = Array.from({ length: 24 }, (_, index) => index);
}
