import { ChangeDetectionStrategy, Component } from "@angular/core";
import { InvoiceList } from "@/components/invoice-list";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-home-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [InvoiceList],
  host: { class: "d-contents" },
  template: `<app-invoice-list />`,
})
export class HomePage {}
