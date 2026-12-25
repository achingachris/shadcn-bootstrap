import { ChangeDetectionStrategy, Component } from "@angular/core";

const points = [
  ["01", "A project, not a pile of files", "The note, the files, and the decision stay together."],
  ["02", "A review that ends", "Someone approves it, and the thread closes. The history stays."],
  ["03", "A week you can read", "Friday writes itself from what actually changed."],
  ["04", "A guest when you need one", "Invite a client to one project. They never see the rest."],
] as const;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <h2 class="mb-5" style="letter-spacing: -0.03em">Four reasons teams stay</h2>
      <ol class="list-unstyled mb-0">
        @for (point of points; track point[0]) {
          <li class="d-grid gap-3 py-4 border-top" style="grid-template-columns: 4rem 1fr">
            <span class="fg-3" style="font-variant-numeric: tabular-nums">{{ point[0] }}</span>
            <div>
              <h3 class="h4 mb-2">{{ point[1] }}</h3>
              <p class="fg-3 mb-0" style="max-width: 36rem">{{ point[2] }}</p>
            </div>
          </li>
        }
      </ol>
    </section>
  `,
})
export class HomePage {
  protected readonly points = points;
}
