import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbTabsImports } from "@/components/ui/tabs";

const panes = [
  { value: "day", label: "Day", body: "Three meetings, and a clear afternoon to write." },
  { value: "week", label: "Week", body: "The launch review is Thursday. Everything else can move." },
  { value: "month", label: "Month", body: "Two releases shipped. One is still in review." },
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
        <h1 class="h3 mb-2">Calendar</h1>
        <p class="fg-3 mb-0">Pills sit in a shared track. The selected one is filled.</p>
      </div>
      <sb-tabs value="week">
        <sb-tabs-list aria-label="Range">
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
