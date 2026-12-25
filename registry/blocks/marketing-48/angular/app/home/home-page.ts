import { ChangeDetectionStrategy, Component } from "@angular/core";

const columns = [
  { title: "Now", items: ["Guests on a project", "The Friday note", "SSO"] },
  { title: "Next", items: ["A public roadmap page", "Region choice for new workspaces"] },
  { title: "Later", items: ["Offline reviews", "A desktop app"] },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <h2 class="mb-5" style="max-width: 16rem">What is real, and what is only a direction</h2>
      <div class="d-grid grid-cols-1 lg:grid-cols-3">
        @for (column of columns; track column.title) {
          <div class="border-top pt-3 pe-4 pb-4">
            <h3 class="fg-3 small fw-medium mb-3">{{ column.title }}</h3>
            <ul class="d-flex flex-column gap-2 list-unstyled mb-0">
              @for (item of column.items; track item) {
                <li [style]="column.title === 'Now' ? { 'font-size': '1.35rem', 'letter-spacing': '-0.03em' } : null">
                  {{ item }}
                </li>
              }
            </ul>
          </div>
        }
      </div>
    </section>
  `,
})
export class HomePage {
  protected readonly columns = columns;
}
