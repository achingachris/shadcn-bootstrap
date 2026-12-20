import { ChangeDetectionStrategy, Component } from "@angular/core";

const posts = [
  ["May 2, 2026", "How a review should end", "A thread that never closes is a meeting with no agenda."],
  ["Apr 18, 2026", "The Friday note", "What belongs in it, and the three things we stopped including."],
  ["Mar 30, 2026", "Guests", "One project is a kindness. The rest of the workspace is not theirs."],
] as const;

const [first, ...rest] = posts;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <h2 class="mb-4" style="letter-spacing: -0.03em">Journal</h2>
      <a href="#" class="d-block text-decoration-none fg-body border-top pt-4 mb-4" style="cursor: pointer">
        <p class="fg-3 small mb-2">{{ first[0] }}</p>
        <p class="mb-2" style="font-size: clamp(1.75rem, 3vw, 2.5rem); letter-spacing: -0.04em; line-height: 1.1">
          {{ first[1] }}
        </p>
        <p class="mb-0" style="max-width: 32rem">{{ first[2] }}</p>
      </a>
      <div class="d-grid grid-cols-1 md:grid-cols-2 border-top">
        @for (post of rest; track post[1]) {
          <a href="#" class="d-block text-decoration-none fg-body py-4 pe-4 border-bottom" style="cursor: pointer">
            <p class="fg-3 small mb-2">{{ post[0] }}</p>
            <p class="h5 mb-2">{{ post[1] }}</p>
            <p class="mb-0">{{ post[2] }}</p>
          </a>
        }
      </div>
    </section>
  `,
})
export class HomePage {
  protected readonly first = first;
  protected readonly rest = rest;
}
