import { ChangeDetectionStrategy, Component } from "@angular/core";
import { Announcement } from "@/components/announcement";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Announcement],
  host: { class: "d-contents" },
  template: `<app-announcement />`,
})
export class HomePage {}
