import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbTabsImports } from "@/components/ui/tabs";

const panes = [
  { value: "overview", label: "Overview", body: "A quiet summary of the project: status, owner, and the next milestone." },
  { value: "activity", label: "Activity", body: "Amina commented on the homepage. Jordan moved the launch to Thursday." },
  { value: "settings", label: "Settings", body: "Who can edit, and whether the project is visible to the workspace." },
];

// value sets the tab shown first, as React's defaultValue does; Bootstrap's tab plugin switches panes after that.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbTabsImports],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex min-vh-100 flex-column gap-4 p-7">
      <div>
        <h1 class="h3 mb-2">Website redesign</h1>
        <p class="fg-3 mb-0">The active tab carries an underline. Arrow keys move between the tabs.</p>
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
    </div>
  `,
})
export class HomePage {
  protected readonly panes = panes;
}
