import { ChangeDetectionStrategy, Component } from "@angular/core";
import { WorkspaceSwitcher } from "@/components/workspace-switcher";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [WorkspaceSwitcher],
  host: { class: "d-contents" },
  template: `<app-workspace-switcher />`,
})
export class HomePage {}
