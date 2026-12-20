import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LanguageSwitcher } from "@/components/language-switcher";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LanguageSwitcher],
  host: { class: "d-contents" },
  template: `<app-language-switcher />`,
})
export class HomePage {}
