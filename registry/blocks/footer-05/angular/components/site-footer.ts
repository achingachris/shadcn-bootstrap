import { ChangeDetectionStrategy, Component } from "@angular/core";
import { SbFooterImports } from "@/components/ui/footer";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
// The nav's own aria-label replaces sbFooterNav's default "Footer".
@Component({
  selector: "app-site-footer",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbFooterImports],
  host: { class: "d-contents" },
  template: `
    <footer sbFooter>
      <sb-footer-content>
        <nav sbFooterNav aria-label="Sitemap">
          @for (group of groups; track group.label) {
            <sb-footer-group>
              <sb-footer-group-label>{{ group.label }}</sb-footer-group-label>
              <ul sbFooterList>
                @for (link of group.links; track link) {
                  <li><a sbFooterLink href="#">{{ link }}</a></li>
                }
              </ul>
            </sb-footer-group>
          }
        </nav>
      </sb-footer-content>
      <sb-footer-bottom>
        <p sbFooterCopyright>© 2026 Acme Inc.</p>
      </sb-footer-bottom>
    </footer>
  `,
})
export class SiteFooter {
  protected readonly groups = [
    { label: "Product", links: ["Overview", "Pricing", "Changelog", "Roadmap", "Security", "Status"] },
    { label: "Company", links: ["About", "Journal", "Careers", "Press", "Contact"] },
    { label: "Resources", links: ["Docs", "Guides", "Customers", "Support"] },
    { label: "Legal", links: ["Privacy", "Terms", "DPA", "Cookies"] },
  ];
}
