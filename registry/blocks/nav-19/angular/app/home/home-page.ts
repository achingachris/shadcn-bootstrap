import { ChangeDetectionStrategy, Component } from "@angular/core";
import { Feed } from "@/components/feed";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Feed],
  host: { class: "d-contents" },
  template: `<app-feed />`,
})
export class HomePage {}
