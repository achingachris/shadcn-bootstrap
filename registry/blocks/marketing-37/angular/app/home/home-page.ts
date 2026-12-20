import { ChangeDetectionStrategy, Component } from "@angular/core";

const events = [
  ["2019", "The first project", "We built Acme to run our own work, and we kept the parts we opened every day."],
  ["2021", "Other teams", "Northwind asked to use it. We charged for seats and answered the mail ourselves."],
  ["2023", "The review", "Approval moved onto the project. The side thread went away."],
  ["2026", "Still small", "The same product, more teams, and a Friday note that still goes out."],
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <h2 class="visually-hidden">A short history</h2>
      <ol class="rail">
        @for (event of events; track event[0]) {
          <li class="item">
            <p class="year">{{ event[0] }}</p>
            <h3 class="h5 mb-2">{{ event[1] }}</h3>
            <p class="fg-3 mb-0">{{ event[2] }}</p>
          </li>
        }
      </ol>
    </section>
  `,
  styles: `
    @layer custom {
      .rail {
        display: grid;
        grid-template-columns: 1fr;
        gap: 0;
        padding: 0;
        margin: 0;
        list-style: none;
      }

      .item {
        padding: 1.25rem 1.5rem 1.5rem 0;
        border-top: 1px solid var(--border);
      }

      .year {
        margin-bottom: 0.75rem;
        font-size: clamp(2.25rem, 4vw, 3.25rem);
        font-variant-numeric: tabular-nums;
        font-weight: 500;
        line-height: 1;
        letter-spacing: -0.05em;
      }

      @media (min-width: 992px) {
        .rail {
          grid-template-columns: repeat(4, 1fr);
        }
      }
    }
  `,
})
export class HomePage {
  protected readonly events = events;
}
