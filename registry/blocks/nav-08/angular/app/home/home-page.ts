import { ChangeDetectionStrategy, Component } from "@angular/core";
import { AppSidebar } from "@/components/app-sidebar";
import { SbSidebarImports } from "@/components/ui/sidebar";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AppSidebar, SbSidebarImports],
  host: { class: "d-contents" },
  template: `
    <sb-sidebar-provider>
      <app-app-sidebar />
      <main sbSidebarInset>
        <header class="d-flex flex-shrink-0 align-items-center gap-3 border-bottom px-4" style="height: 3.5rem">
          <sb-sidebar-trigger />
          <span class="fw-medium">Home</span>
        </header>
        <div class="d-flex flex-grow-1 flex-column gap-3 p-5">
          <p class="fg-3 mb-0" style="max-width: 36rem">
            The trigger collapses the sidebar on a wide screen and opens it as a drawer on a narrow one.
          </p>
          <div class="bg-1 rounded-7 flex-grow-1" style="min-height: 16rem"></div>
        </div>
      </main>
    </sb-sidebar-provider>
  `,
})
export class HomePage {}
