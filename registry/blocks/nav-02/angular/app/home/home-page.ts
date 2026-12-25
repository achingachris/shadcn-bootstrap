import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SiteHeader } from "@/components/site-header";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SiteHeader],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex min-vh-100 flex-column bg-2">
      <app-site-header />
      <main class="d-flex flex-grow-1 flex-column gap-3 px-7 pb-7">
        <h1 class="h3 mb-0">Product</h1>
        <p class="fg-3 mb-0" style="max-width: 36rem">
          The header floats inset from the edges and stays at the top while the page scrolls.
        </p>
        <div class="rounded-7 bg-body" style="height: 16rem"></div>
        <div class="rounded-7 bg-body" style="height: 16rem"></div>
      </main>
    </div>
  `,
})
export class HomePage {}
