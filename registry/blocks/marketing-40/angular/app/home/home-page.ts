import { ChangeDetectionStrategy, Component } from "@angular/core";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "d-contents" },
  template: `
    <section class="d-flex flex-column gap-4 px-7 py-11">
      <p class="fg-3 small mb-0">Partners</p>
      <p class="mb-0" style="font-size: clamp(3rem, 8vw, 6rem); font-weight: 500; letter-spacing: -0.05em; line-height: 0.9">
        Northwind
        <br />
        Lumen
      </p>
      <p class="mb-0" style="max-width: 36rem; font-size: 1.25rem; line-height: 1.45">
        Harbor, Fieldnote, and Kinship support the room. Parcel, Relay, Oak, and Cedar are the community.
      </p>
    </section>
  `,
})
export class HomePage {}
