import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbAccordionImports } from "@/components/ui/accordion";

const questions = [
  ["Who can see a project?", "The team that owns it. A guest sees only the project you invite them to."],
  ["Can I leave?", "Yes. Export the projects first. We keep a copy for 30 days, then delete it."],
  ["Where does the data sit?", "You pick the region when the workspace is created. It does not move unless you ask."],
  ["Do you train on our work?", "No. Projects are not used to train a model."],
  ["What does support cover?", "Weekdays, by email, for every paid seat. Company plans add a named contact."],
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbAccordionImports],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <div class="d-flex flex-column lg:flex-row gap-5">
        <h2 class="mb-0" style="max-width: 12rem; letter-spacing: -0.03em">Before you start</h2>
        <div sbAccordion type="single" collapsible value="q-0" class="flex-grow-1">
          @for (item of questions; track item[0]; let index = $index) {
            <details sbAccordionItem [value]="'q-' + index">
              <summary sbAccordionTrigger>{{ item[0] }}</summary>
              <div sbAccordionContent>
                <p class="mb-0" style="max-width: 36rem">{{ item[1] }}</p>
              </div>
            </details>
          }
        </div>
      </div>
    </section>
  `,
})
export class HomePage {
  protected readonly questions = questions;
}
