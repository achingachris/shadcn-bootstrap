import { ChangeDetectionStrategy, Component } from "@angular/core";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "d-contents" },
  template: `
    <aside class="px-7 py-11">
      <p class="fg-3 small mb-2">Written by</p>
      <h2 class="mb-3" style="font-size: clamp(2.5rem, 6vw, 4rem); letter-spacing: -0.05em; line-height: 0.95">
        Elena Voss
      </h2>
      <p class="mb-3" style="max-width: 28rem">
        Elena edits the journal and writes the Friday note. Before Acme she ran the letters desk at Fieldnote.
      </p>
      <a href="#">More from Elena</a>
    </aside>
  `,
})
export class HomePage {}
