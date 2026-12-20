import { ChangeDetectionStrategy, Component } from "@angular/core";
import { Notes } from "@/components/notes";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Notes],
  host: { class: "d-contents" },
  template: `<app-notes />`,
})
export class HomePage {}
