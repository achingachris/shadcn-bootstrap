import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbFooterImports } from "@/components/ui/footer";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-site-footer",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbFooterImports],
  host: { class: "d-contents" },
  template: `
    <footer sbFooter>
      <sb-footer-bottom>
        <sb-footer-brand>
          <a href="#" class="fw-semibold fg-body text-decoration-none">Acme</a>
        </sb-footer-brand>
        <ul sbFooterList>
          @for (link of links; track link) {
            <li><a sbFooterLink href="#">{{ link }}</a></li>
          }
        </ul>
        <p sbFooterCopyright>© 2026 Acme Inc.</p>
      </sb-footer-bottom>
    </footer>
  `,
})
export class SiteFooter {
  protected readonly links = ["Product", "Pricing", "Journal", "Contact"];
}
