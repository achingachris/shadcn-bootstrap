import { ChangeDetectionStrategy, Component } from "@angular/core";
import { UserMenu } from "@/components/user-menu";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [UserMenu],
  host: { class: "d-contents" },
  template: `<app-user-menu />`,
})
export class HomePage {}
