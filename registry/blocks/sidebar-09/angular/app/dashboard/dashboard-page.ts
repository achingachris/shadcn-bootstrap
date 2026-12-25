import { ChangeDetectionStrategy, Component } from "@angular/core";
import { AppSidebar } from "@/components/app-sidebar";
import { SbBreadcrumbImports } from "@/components/ui/breadcrumb";
import { SbSeparator } from "@/components/ui/separator";
import { SbSidebarImports } from "@/components/ui/sidebar";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-dashboard-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AppSidebar, SbBreadcrumbImports, SbSeparator, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar-provider style="--sb-sidebar-width: 350px">
      <app-app-sidebar />
      <main sbSidebarInset>
        <header class="position-sticky top-0 d-flex flex-shrink-0 align-items-center gap-3 border-bottom bg-body p-5">
          <!-- The trigger's host is display: contents, so its margin goes on its buttons (styles below). -->
          <sb-sidebar-trigger class="trigger" />
          <sb-separator orientation="vertical" class="me-3 align-self-center" style="height: 1rem" />
          <nav sbBreadcrumb>
            <ol sbBreadcrumbList>
              <li sbBreadcrumbItem class="d-none md:d-block">
                <a sbBreadcrumbLink href="#">All Inboxes</a>
              </li>
              <li sbBreadcrumbSeparator class="d-none md:d-block"></li>
              <li sbBreadcrumbItem>
                <span sbBreadcrumbPage>Inbox</span>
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
  styles: `
    /* React and Vue pass marginInlineStart: -0.25rem to both of the trigger's buttons. */
    @layer custom {
      .trigger ::ng-deep .btn {
        margin-inline-start: -0.25rem;
      }
    }
  `,
})
export class DashboardPage {
  protected readonly placeholders = Array.from({ length: 24 }, (_, index) => index);
}
