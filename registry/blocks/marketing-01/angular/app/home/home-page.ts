import { ChangeDetectionStrategy, Component } from "@angular/core";

const logos = ["Northwind", "Lumen", "Harbor", "Fieldnote", "Kinship", "Parcel", "Relay", "Oak"];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <p class="fg-3 small mb-4">Used by teams who already shipped this quarter</p>
      <ul class="d-flex flex-wrap align-items-center gap-4 lg:gap-5 list-unstyled mb-0">
        @for (name of logos; track name) {
          <li class="fw-semibold" style="font-size: 1.35rem; letter-spacing: -0.04em; opacity: 0.72">{{ name }}</li>
        }
      </ul>
    </section>
  `,
})
export class HomePage {
  protected readonly logos = logos;
}
