import { ChangeDetectionStrategy, Component } from "@angular/core";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
        <h2 class="mb-0" style="letter-spacing: -0.03em">Already connected</h2>
        <a href="#" class="fw-medium" style="cursor: pointer">The directory</a>
      </div>
      <ul class="d-grid grid-cols-2 md:grid-cols-4 list-unstyled mb-0 border-top">
        @for (name of apps; track name) {
          <li>
            <a href="#" class="d-flex align-items-center gap-3 py-4 text-decoration-none fg-body border-bottom" style="cursor: pointer">
              <span
                class="d-flex align-items-center justify-content-center fw-semibold rounded-circle border"
                style="width: 2.25rem; height: 2.25rem"
                aria-hidden="true"
              >{{ name.slice(0, 1) }}</span>
              {{ name }}
            </a>
          </li>
        }
      </ul>
    </section>
  `,
})
export class HomePage {
  protected readonly apps = ["Relay", "Parcel", "Harbor", "Fieldnote", "Kinship", "Lumen", "Northwind", "Oak"];
}
