import { ChangeDetectionStrategy, Component } from "@angular/core";
import { CommandMenu } from "@/components/command-menu";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommandMenu],
  host: { class: "d-contents" },
  template: `<app-command-menu />`,
})
export class HomePage {}
