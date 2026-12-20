import { ChangeDetectionStrategy, Component } from "@angular/core";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <h2 class="mb-5" style="letter-spacing: -0.03em">How a week goes</h2>
      <ol class="steps list-unstyled mb-0">
        @for (step of steps; track step[0]) {
          <li class="step">
            <p class="fg-3 mb-3" style="font-variant-numeric: tabular-nums">{{ step[0] }}</p>
            <h3 class="h4 mb-2">{{ step[1] }}</h3>
            <p class="mb-0" style="max-width: 22rem">{{ step[2] }}</p>
          </li>
        }
      </ol>
    </section>
  `,
  styles: `
    @layer custom {
      .steps {
        display: grid;
        gap: 1.5rem;
      }

      @media (min-width: 992px) {
        .steps {
          grid-template-columns: repeat(3, 1fr);
          gap: 0;
        }

        .step {
          padding-inline-end: 2rem;
        }

        .step + .step {
          padding-inline-start: 2rem;
          border-left: 1px solid var(--border);
        }
      }
    }
  `,
})
export class HomePage {
  protected readonly steps = [
    ["01", "Write the brief", "One page. The goal, the constraint, and who decides."],
    ["02", "Review it", "Comments land on the line. Someone approves, and the thread closes."],
    ["03", "Ship the note", "The week writes itself from what changed. You send it on Friday."],
  ] as const;
}
