import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SiteFooter } from "@/components/site-footer";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SiteFooter],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex flex-column">
      <main class="d-flex flex-column gap-2 p-7">
        <h1 class="h3 mb-0">Acme Inc</h1>
        <p class="fg-3 mb-0">A minimal footer is the year and two links. Use it when the page already said everything.</p>
      </main>
      <app-site-footer />
    </div>
  `,
})
export class HomePage {}
