import { ChangeDetectionStrategy, Component } from "@angular/core";

const press = [
  ["The Harbor Review", "A project tool that refuses to become a suite."],
  ["Fieldnote", "The Friday letter is the feature."],
  ["Northwind Daily", "Built for the team that already has too many tabs."],
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <h2 class="mb-5" style="letter-spacing: -0.03em">What they wrote</h2>
      <div class="d-flex flex-column gap-5">
        @for (item of press; track item[0]) {
          <blockquote class="mb-0">
            <p class="mb-2" style="font-size: clamp(1.5rem, 3vw, 2rem); letter-spacing: -0.03em; line-height: 1.2">
              {{ item[1] }}
            </p>
            <footer class="fg-3">{{ item[0] }}</footer>
          </blockquote>
        }
      </div>
      <p class="mt-5 mb-0 border-top pt-3 fg-3">Product of the year, 2025. Editors' pick, Fieldnote. Best new tool, Harbor.</p>
    </section>
  `,
})
export class HomePage {
  protected readonly press = press;
}
