import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucidePlus } from "@lucide/angular";
import { SbBreadcrumbImports } from "@/components/ui/breadcrumb";
import { SbButton } from "@/components/ui/button";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucidePlus, SbBreadcrumbImports, SbButton],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex min-vh-100 flex-column">
      <header class="d-flex flex-column gap-4 border-bottom px-7 py-6">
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
              <span sbBreadcrumbPage>Website redesign</span>
            </li>
          </ol>
        </nav>
        <div class="d-flex flex-wrap align-items-start justify-content-between gap-3">
          <div>
            <h1 class="h3 mb-1">Website redesign</h1>
            <p class="fg-3 mb-0" style="max-width: 36rem">
              The trail sits above the title, so the reader can step back without hunting for it.
            </p>
          </div>
          <button sbButton class="gap-2">
            <svg lucidePlus></svg>
            New task
          </button>
        </div>
      </header>
      <main class="p-7 flex-grow-1">
        <div class="bg-1 rounded-7 h-100" style="min-height: 12rem"></div>
      </main>
    </div>
  `,
})
export class HomePage {}
