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
    <footer sbFooter class="footer-floating">
      <sb-footer-bottom>
        <p sbFooterCopyright>© 2026 Acme Inc.</p>
        <ul sbFooterList>
          <li><a sbFooterLink href="#">Docs</a></li>
          <li><a sbFooterLink href="#">Blog</a></li>
          <li><a sbFooterLink href="#">Privacy</a></li>
          <li><a sbFooterLink href="#">Terms</a></li>
        </ul>
      </sb-footer-bottom>
    </footer>
  `,
})
export class SiteFooter {}
