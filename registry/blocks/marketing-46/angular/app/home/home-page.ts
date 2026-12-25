import { ChangeDetectionStrategy, Component } from "@angular/core";

const speakers = [
  ["Amina Okonkwo", "The state of the work", "Northwind"],
  ["Mei Lin", "Reviews that end", "Harbor"],
  ["Jordan Kim", "A quieter interface", "Lumen"],
  ["Elena Voss", "The Friday note", "Fieldnote"],
] as const;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <h2 class="visually-hidden">Who is on stage</h2>
      <ol class="list-unstyled mb-0">
        @for (speaker of speakers; track speaker[0]; let index = $index) {
          <li class="d-flex gap-4 align-items-baseline border-top py-4">
            <span class="fg-3" style="width: 2rem; font-variant-numeric: tabular-nums">0{{ index + 1 }}</span>
            <div>
              <h3 class="mb-1" style="font-size: clamp(1.75rem, 3vw, 2.75rem); font-weight: 500; letter-spacing: -0.04em; line-height: 1">
                {{ speaker[0] }}
              </h3>
              <p class="mb-0">{{ speaker[1] }}<span class="fg-3"> · {{ speaker[2] }}</span></p>
            </div>
          </li>
        }
      </ol>
    </section>
  `,
})
export class HomePage {
  protected readonly speakers = speakers;
}
