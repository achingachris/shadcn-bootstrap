import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SettingsDialog } from "@/components/settings-dialog";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-dashboard-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SettingsDialog],
  host: { class: "d-contents" },
  template: `
    <div class="d-flex align-items-center justify-content-center" style="height: 100svh">
      <app-settings-dialog />
    </div>
  `,
})
export class DashboardPage {}
