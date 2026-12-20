import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucidePlus } from "@lucide/angular";
import { SbButton } from "@/components/ui/button";
import { SbTabsImports } from "@/components/ui/tabs";

const panes = [
  { value: "overview", label: "Overview", body: "Launch is Thursday. The homepage and the pricing page are the two pages still open." },
  { value: "activity", label: "Activity", body: "Amina commented on the hero. Jordan moved the review to this afternoon." },
  { value: "files", label: "Files", body: "Three files: the brief, the type ramp, and the exported frames." },
];

// value sets the tab shown first, as React's defaultValue does; Bootstrap's tab plugin switches panes after that.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucidePlus, SbButton, SbTabsImports],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex min-vh-100 flex-column px-7 py-6 gap-4">
      <header class="d-flex flex-column gap-4">
        <div class="d-flex flex-wrap align-items-start justify-content-between gap-3">
          <div>
            <h1 class="h3 mb-1">Website redesign</h1>
            <p class="fg-3 mb-0">Tabs sit in the header, under the title, and the page below follows the one you pick.</p>
          </div>
          <button sbButton class="gap-2">
            <svg lucidePlus></svg>
            New task
          </button>
        </div>
        <sb-tabs value="overview">
          <sb-tabs-list variant="line" aria-label="Project">
            @for (pane of panes; track pane.value) {
              <button sbTabsTrigger [value]="pane.value">{{ pane.label }}</button>
            }
          </sb-tabs-list>
          @for (pane of panes; track pane.value) {
            <sb-tabs-content [value]="pane.value" class="pt-4">
              <p class="mb-0" style="max-width: 36rem">{{ pane.body }}</p>
            </sb-tabs-content>
          }
        </sb-tabs>
      </header>
    </div>
  `,
})
export class HomePage {
  protected readonly panes = panes;
}
