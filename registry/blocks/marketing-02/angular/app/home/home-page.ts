import { ChangeDetectionStrategy, Component } from "@angular/core";

const stats = [
  ["18k", "teams"],
  ["99.98%", "uptime"],
  ["4.8", "average rating"],
  ["120", "countries"],
] as const;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <dl class="d-flex flex-wrap mb-0 border-top border-bottom">
        @for (stat of stats; track stat[1]) {
          <div class="py-4 pe-5 me-5 border-end" style="min-width: 9rem">
            <dt
              class="fw-semibold mb-1"
              style="font-size: 2.75rem; letter-spacing: -0.05em; line-height: 1; font-variant-numeric: tabular-nums"
            >
              {{ stat[0] }}
            </dt>
            <dd class="fg-3 mb-0">{{ stat[1] }}</dd>
          </div>
        }
      </dl>
    </section>
  `,
})
export class HomePage {
  protected readonly stats = stats;
}
