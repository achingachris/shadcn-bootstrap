import { ChangeDetectionStrategy, Component, booleanAttribute, input } from "@angular/core";
import { SbFooterImports } from "@/components/ui/footer";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-site-footer",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbFooterImports],
  host: { class: "d-contents" },
  template: `
    <footer sbFooter [class.footer-floating]="floating()">
      <sb-footer-content>
        <sb-footer-brand>
          <a href="#" class="d-inline-flex align-items-center gap-2 fw-semibold fg-body text-decoration-none">
            <span
              class="d-flex align-items-center justify-content-center flex-shrink-0 rounded-6 fg-contrast-primary bg-primary"
              style="width: 2rem; height: 2rem"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M7 2h10" />
                <path d="M5 6h14" />
                <rect width="18" height="12" x="3" y="10" rx="2" />
              </svg>
            </span>
            Acme Inc
          </a>
          <p sbFooterDescription>
            Beautifully designed components for the apps you build, open source and yours to change.
          </p>
        </sb-footer-brand>
        <nav sbFooterNav>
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
        <p sbFooterCopyright>© 2026 Acme Inc. All rights reserved.</p>
        <ul sbFooterList>
          <li><a sbFooterLink href="#">Privacy</a></li>
          <li><a sbFooterLink href="#">Terms</a></li>
          <li><a sbFooterLink href="#">Cookies</a></li>
        </ul>
      </sb-footer-bottom>
    </footer>
  `,
})
export class SiteFooter {
  /** Inset from the page edges, like footer-02. */
  readonly floating = input(false, { transform: booleanAttribute });

  protected readonly groups = [
    { label: "Product", links: ["Overview", "Pricing", "Changelog", "Roadmap"] },
    { label: "Company", links: ["About", "Blog", "Careers", "Contact"] },
    { label: "Resources", links: ["Documentation", "Guides", "Support"] },
  ];
}
