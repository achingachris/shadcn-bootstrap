import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbBreadcrumbImports } from "@/components/ui/breadcrumb";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbBreadcrumbImports],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex min-vh-100 flex-column gap-4 p-7">
      <nav sbBreadcrumb>
        <ol sbBreadcrumbList>
          <li sbBreadcrumbItem>
            <a sbBreadcrumbLink href="#">Acme</a>
          </li>
          <li sbBreadcrumbSeparator></li>
          <li sbBreadcrumbItem>
            <a sbBreadcrumbLink href="#">Projects</a>
          </li>
          <li sbBreadcrumbSeparator></li>
          <li sbBreadcrumbItem>
            <a sbBreadcrumbLink href="#">Website redesign</a>
          </li>
          <li sbBreadcrumbSeparator></li>
          <li sbBreadcrumbItem>
            <span sbBreadcrumbPage>Settings</span>
          </li>
        </ol>
      </nav>
      <div class="d-flex flex-column gap-3">
        <h1 class="h3 mb-0">Settings</h1>
        <p class="fg-3 mb-0" style="max-width: 36rem">
          The last crumb is the current page. The ones before it are links back up the trail.
        </p>
        <div class="bg-1 rounded-7" style="height: 12rem"></div>
      </div>
    </div>
  `,
})
export class HomePage {}
