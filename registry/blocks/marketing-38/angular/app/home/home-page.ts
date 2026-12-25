import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideArrowRight } from "@lucide/angular";

const jobs = [
  ["Product designer", "Design", "Nairobi", "Full time"],
  ["Support", "Company", "Remote", "Full time"],
  ["Backend engineer", "Engineering", "Nairobi", "Full time"],
  ["Writer", "Editorial", "Remote", "Contract"],
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowRight],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <h2 class="mb-4" style="letter-spacing: -0.03em">Open roles</h2>
      <ul class="list-unstyled mb-0">
        @for (job of jobs; track job[0]) {
          <li class="border-top">
            <a
              href="#"
              class="d-flex flex-wrap align-items-baseline justify-content-between gap-3 py-4 text-decoration-none fg-body"
              style="cursor: pointer"
            >
              <span class="h4 mb-0">{{ job[0] }}</span>
              <span class="d-flex align-items-center gap-3 fg-3">
                {{ job[1] }}
                <span aria-hidden="true">/</span>
                {{ job[2] }}
                <span aria-hidden="true">/</span>
                {{ job[3] }}
                <svg lucideArrowRight [size]="16" aria-hidden="true"></svg>
              </span>
            </a>
          </li>
        }
      </ul>
    </section>
  `,
})
export class HomePage {
  protected readonly jobs = jobs;
}
