import { ChangeDetectionStrategy, Component } from "@angular/core";
import { Checkout } from "@/components/checkout";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Checkout],
  host: { class: "d-contents" },
  template: `<app-checkout />`,
})
export class HomePage {}
