import { ChangeDetectionStrategy, Component } from "@angular/core";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "d-contents" },
  template: `
    <article class="d-flex flex-column gap-4 px-7 py-11" style="max-width: 46rem">
      <p class="fg-3 small mb-0">Northwind · a product team of 14 · since 2024</p>
      <blockquote class="mb-0" style="font-size: clamp(2rem, 4.5vw, 3.25rem); font-weight: 500; letter-spacing: -0.045em; line-height: 1.05">
        The hour came back, and the decisions are written down.
      </blockquote>
      <p class="mb-0" style="font-size: 1.125rem; line-height: 1.55">
        Amina Okonkwo, head of product, used to copy the week into a deck. The brief moved onto the project. Comments landed on the line, and on Friday the note was already written.
      </p>
    </article>
  `,
})
export class HomePage {}
