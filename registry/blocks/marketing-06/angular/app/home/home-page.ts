import { ChangeDetectionStrategy, Component } from "@angular/core";

const quotes = [
  ["The review happens where the work is.", "Amina Okonkwo, Northwind"],
  ["We dropped the status meeting. The note at the end of the week says what changed, who decided, and what is next.", "Jordan Kim, Lumen"],
  ["I can see what shipped without asking.", "Mei Lin, Harbor"],
  ["Setup took an afternoon. We pointed it at the project we were already late on, and the board was useful the same day.", "Samir Rahman, Parcel"],
  ["The quiet version of the product is the one my team actually opens.", "Elena Voss, Fieldnote"],
  ["Finance stopped asking me for a slide. The numbers live on the project.", "Noah Adeyemi, Kinship"],
] as const;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <h2 class="mb-5" style="max-width: 16rem; letter-spacing: -0.03em">In their words</h2>
      <div class="masonry">
        @for (quote of quotes; track quote[1]) {
          <figure class="item mb-0">
            <blockquote
              class="mb-2"
              style="letter-spacing: -0.02em; line-height: 1.35"
              [style.font-size]="quote[0].length < 60 ? '1.5rem' : '1.05rem'"
            >
              {{ quote[0] }}
            </blockquote>
            <figcaption class="fg-3 small">{{ quote[1] }}</figcaption>
          </figure>
        }
      </div>
    </section>
  `,
  styles: `
    @layer custom {
      .masonry {
        columns: 1;
        column-gap: 2.5rem;
      }

      .item {
        break-inside: avoid;
        margin-bottom: 2rem;
      }

      @media (min-width: 768px) {
        .masonry {
          columns: 2;
        }
      }

      @media (min-width: 992px) {
        .masonry {
          columns: 3;
        }
      }
    }
  `,
})
export class HomePage {
  protected readonly quotes = quotes;
}
