import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucideArrowRight } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbCol, SbRow } from "@/components/ui/grid";

const notes = [
  { title: "Open with the claim", body: "The first line should be the reason to stay, not the product name." },
  { title: "Keep the actions together", body: "One primary action, one quiet one. A third action belongs further down." },
  { title: "Leave room under it", body: "A heading introduces the section. It should not be the whole section." },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowRight, SbButton, SbCardImports, SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="d-flex min-vh-100 flex-column gap-5 px-7 py-11">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div class="d-flex flex-column gap-2" style="max-width: 36rem">
          <p class="fg-3 small mb-0">Field notes</p>
          <h2 class="h2 mb-0">How to open a section</h2>
          <p class="fg-3 mb-0">An eyebrow, a title, a sentence, and a link that leads to the rest. Use it between parts of a long page.</p>
        </div>
        <button sbButton variant="ghost" class="gap-2">
          See all notes
          <svg lucideArrowRight></svg>
        </button>
      </header>
      <div sbRow [gutter]="4">
        @for (note of notes; track note.title) {
          <div sbCol [span]="12" [md]="4">
            <sb-card class="h-100">
              <sb-card-header>
                <sb-card-title>{{ note.title }}</sb-card-title>
                <sb-card-description>{{ note.body }}</sb-card-description>
              </sb-card-header>
            </sb-card>
          </div>
        }
      </div>
    </section>
  `,
})
export class HomePage {
  protected readonly notes = notes;
}
