import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbCol, SbRow } from "@/components/ui/grid";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbRow, SbCol],
  host: { class: "d-contents" },
  template: `
    <section class="px-7 py-11">
      <h2 class="mb-5" style="max-width: 18rem; letter-spacing: -0.03em">Three jobs, one project</h2>
      <div sbRow [gutter]="0" class="border-top">
        @for (item of cases; track item.title; let index = $index) {
          <div sbCol [span]="12" [lg]="4" [class]="index === 1 ? 'bg-1' : ''">
            <div class="d-flex flex-column gap-4 h-100 p-4">
              <h3 class="h3 mb-0">{{ item.title }}</h3>
              <p class="mb-0">{{ item.body }}</p>
              <ul class="d-flex flex-column gap-2 list-unstyled mb-0 mt-auto">
                @for (point of item.points; track point) {
                  <li class="border-top pt-2">{{ point }}</li>
                }
              </ul>
            </div>
          </div>
        }
      </div>
    </section>
  `,
})
export class HomePage {
  protected readonly cases = [
    { title: "Product", body: "A brief, a review, and a record of what shipped.", points: ["Shared drafts", "Line comments", "A Friday note"] },
    { title: "Support", body: "The answer lives next to the account, not in a side inbox.", points: ["One thread", "A guest link", "The history"] },
    { title: "Finance", body: "The numbers sit on the project. No one rebuilds the slide.", points: ["Seats and usage", "An export", "A monthly close"] },
  ];
}
