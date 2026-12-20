import { ChangeDetectionStrategy, Component } from "@angular/core";

const posts = [
  ["The Friday note", "Apr 18, 2026"],
  ["Guests, and what they should not see", "Mar 30, 2026"],
  ["A quieter homepage", "Mar 2, 2026"],
] as const;

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <h2 class="visually-hidden">Keep reading</h2>
      <ul class="list-unstyled mb-0">
        @for (post of posts; track post[0]) {
          <li class="border-top">
            <a href="#" class="d-flex flex-wrap justify-content-between gap-2 py-3 text-decoration-none fg-body">
              <span style="font-size: 1.35rem; letter-spacing: -0.03em">{{ post[0] }}</span>
              <span class="fg-3">{{ post[1] }}</span>
            </a>
          </li>
        }
      </ul>
    </section>
  `,
})
export class HomePage {
  protected readonly posts = posts;
}
