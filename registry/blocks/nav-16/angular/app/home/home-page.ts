import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbTabsImports } from "@/components/ui/tabs";

const panes = [
  { value: "account", label: "Account", body: "Your name, email, and the photo people see next to comments." },
  { value: "security", label: "Security", body: "Password, sessions, and the keys this workspace trusts." },
  { value: "billing", label: "Billing", body: "The plan, the card on file, and last month's invoice." },
  { value: "notifications", label: "Notifications", body: "Which events reach your inbox, and which stay in the app." },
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
        <h1 class="h3 mb-2">Settings</h1>
        <p class="fg-3 mb-0">The tabs run down the side. The panel sits next to them.</p>
      </div>
      <sb-tabs value="account" orientation="vertical" class="align-items-start gap-6">
        <sb-tabs-list variant="line" aria-label="Settings">
          @for (pane of panes; track pane.value) {
            <button sbTabsTrigger [value]="pane.value">{{ pane.label }}</button>
          }
        </sb-tabs-list>
        @for (pane of panes; track pane.value) {
          <sb-tabs-content [value]="pane.value">
            <h2 class="h5">{{ pane.label }}</h2>
            <p class="mb-0" style="max-width: 28rem">{{ pane.body }}</p>
          </sb-tabs-content>
        }
      </sb-tabs>
    </div>
  `,
})
export class HomePage {
  protected readonly panes = panes;
}
