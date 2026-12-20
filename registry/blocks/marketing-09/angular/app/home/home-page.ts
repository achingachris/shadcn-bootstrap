import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideCode, LucideDynamicIcon, LucideLayers, LucideMonitor, LucideShield, LucideSparkles, LucideZap } from "@lucide/angular";

const features = [
  { icon: LucideSparkles, title: "Shared drafts", body: "A project starts as a note. Anyone on the team can pick it up." },
  { icon: LucideZap, title: "A faster review", body: "Comments sit on the work, so the thread does not leave the page." },
  { icon: LucideShield, title: "Private by default", body: "A project is visible to the team that owns it, and no one else." },
  { icon: LucideLayers, title: "One workspace", body: "Notes, files, and the decision live in the same place." },
  { icon: LucideCode, title: "An API", body: "Read a project from the tools you already run." },
  { icon: LucideMonitor, title: "Every screen", body: "The board, the note, and the review use one layout." },
];

// Each feature's icon comes from its data, so it renders through Lucide's dynamic icon (svg[lucideIcon]).
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideDynamicIcon],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div class="d-flex flex-column lg:flex-row justify-content-between gap-4 mb-5">
        <h2 class="mb-0" style="max-width: 16rem; letter-spacing: -0.03em">On the first day</h2>
        <p class="fg-3 mb-0" style="max-width: 22rem">
          Six things you can use before lunch. Nothing here is a setting you have to find.
        </p>
      </div>
      <div class="d-grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        @for (feature of features; track feature.title; let index = $index) {
          <article class="d-flex flex-column gap-3 border-top py-4 pe-4">
            <div class="d-flex align-items-center justify-content-between">
              <svg [lucideIcon]="feature.icon" [size]="18" aria-hidden="true"></svg>
              <span class="fg-3 small" style="font-variant-numeric: tabular-nums">0{{ index + 1 }}</span>
            </div>
            <h3 class="h5 mb-0">{{ feature.title }}</h3>
            <p class="fg-3 mb-0">{{ feature.body }}</p>
          </article>
        }
      </div>
    </section>
  `,
})
export class HomePage {
  protected readonly features = features;
}
