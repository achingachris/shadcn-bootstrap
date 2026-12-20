import { ChangeDetectionStrategy, Component } from "@angular/core";
import { BackToTop } from "@/components/back-to-top";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BackToTop],
  host: { class: "d-contents" },
  template: `<app-back-to-top />`,
})
export class HomePage {}
