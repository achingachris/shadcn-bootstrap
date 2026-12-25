import { ChangeDetectionStrategy, Component } from "@angular/core";
import { ThemeToggle } from "@/components/theme-toggle";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ThemeToggle],
  host: { class: "d-contents" },
  template: `<app-theme-toggle />`,
})
export class HomePage {}
