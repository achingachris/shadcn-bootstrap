import { ChangeDetectionStrategy, Component } from "@angular/core";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
// The large cell is .bento-lead, not React's module class .lead: Angular keeps class names as written,
// and a plain .lead would also pick up the typography's .lead (font size, line height).
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <h2 class="mb-4" style="letter-spacing: -0.03em">The week, and the pieces around it</h2>
      <div class="bento">
        <article class="bento-lead">
          <p class="mb-0" style="opacity: 0.72">Friday</p>
          <div>
            <p class="mb-2" style="font-size: clamp(2rem, 4vw, 3rem); letter-spacing: -0.045em; line-height: 1.05; font-weight: 600">
              The week, written down.
            </p>
            <p class="mb-0" style="max-width: 22rem; opacity: 0.8">
              Friday collects what changed. You edit the sentences, not the structure.
            </p>
          </div>
        </article>
        @for (cell of cells; track cell[0]) {
          <article class="cell">
            <h3 class="h5 mb-2">{{ cell[0] }}</h3>
            <p class="mb-0">{{ cell[1] }}</p>
          </article>
        }
      </div>
    </section>
  `,
  styles: `
    @layer custom {
      .bento {
        display: grid;
        gap: 0.75rem;
      }

      .bento-lead {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        min-height: 18rem;
        padding: 1.5rem;
        color: var(--background);
        background: var(--foreground);
        border-radius: calc(var(--radius) + 6px);
      }

      .cell {
        padding: 1.25rem;
        background: var(--muted);
        border-radius: calc(var(--radius) + 6px);
      }

      @media (min-width: 992px) {
        .bento {
          grid-template-columns: 1.4fr 1fr 1fr;
        }

        .bento-lead {
          grid-row: span 2;
          min-height: 100%;
        }
      }
    }
  `,
})
export class HomePage {
  protected readonly cells = [
    ["Guests", "A client sees one project."],
    ["Files", "They sit on the note they belong to."],
    ["Decisions", "The approval stays next to the change."],
    ["The API", "Read a project from the tools you run."],
  ] as const;
}
