import { ChangeDetectionStrategy, Component } from "@angular/core";

const values = [
  ["01", "The work comes first", "A feature has to earn its place on the project. If it does not help the review, it waits."],
  ["02", "Write the decision down", "A meeting that ends without a sentence did not end."],
  ["03", "Answer as ourselves", "Support mail is read by the people who build the thing."],
  ["04", "Stay small on purpose", "We add a surface only when the old one is finished."],
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <h2 class="mb-5" style="letter-spacing: -0.03em">How we decide</h2>
      <ol class="list-unstyled mb-0">
        @for (value of values; track value[0]) {
          <li class="d-flex gap-4 py-4 border-top">
            <span class="fg-3" style="font-variant-numeric: tabular-nums">{{ value[0] }}</span>
            <div style="max-width: 32rem">
              <h3 class="h4 mb-2">{{ value[1] }}</h3>
              <p class="mb-0">{{ value[2] }}</p>
            </div>
          </li>
        }
      </ol>
    </section>
  `,
})
export class HomePage {
  protected readonly values = values;
}
