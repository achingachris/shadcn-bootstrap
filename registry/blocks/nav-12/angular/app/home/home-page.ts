import { ChangeDetectionStrategy, Component } from "@angular/core";
import { TabBar } from "@/components/tab-bar";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TabBar],
  host: { class: "d-contents" },
  template: `<app-tab-bar />`,
})
export class HomePage {}
