import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideStar } from "@lucide/angular";
import { SbCol, SbRow } from "@/components/ui/grid";

const quotes = [
  ["We stopped keeping the plan in three tools. The review happens where the work is.", "Amina Okonkwo", "Product, Northwind"],
  ["The weekly note replaced a meeting. My team got the hour back.", "Jordan Kim", "Design, Lumen"],
  ["I can see what shipped without asking. That is the whole product, for me.", "Mei Lin", "Engineering, Harbor"],
] as const;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideStar, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <h2 class="mb-5" style="font-size: clamp(1.75rem, 3vw, 2.25rem); letter-spacing: -0.03em">After the first month</h2>
      <div sbRow [gutter]="5">
        @for (quote of quotes; track quote[1]) {
          <div sbCol [span]="12" [lg]="4">
            <figure class="d-flex flex-column gap-4 h-100 border-top pt-4 mb-0">
              <div class="d-flex gap-1" aria-label="5 out of 5">
                @for (star of stars; track star) {
                  <svg lucideStar [size]="14" fill="currentColor" aria-hidden="true"></svg>
                }
              </div>
              <blockquote class="mb-0" style="font-size: 1.125rem; line-height: 1.45">{{ quote[0] }}</blockquote>
              <figcaption class="mt-auto">
                <span class="d-block fw-medium">{{ quote[1] }}</span>
                <span class="d-block fg-3 small">{{ quote[2] }}</span>
              </figcaption>
            </figure>
          </div>
        }
      </div>
    </section>
  `,
})
export class HomePage {
  protected readonly quotes = quotes;
  protected readonly stars = [0, 1, 2, 3, 4];
}
