import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbFooterImports } from "@/components/ui/footer";
import { SbInput } from "@/components/ui/input";

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-site-footer",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbFieldImports, SbFooterImports, SbInput],
  host: { class: "d-contents" },
  template: `
    <footer sbFooter>
      <div class="d-flex flex-column lg:flex-row align-items-start justify-content-between gap-4 p-4">
        <div style="max-width: 20rem">
          <p class="fw-semibold mb-1">The Monday letter</p>
          <p class="fg-3 mb-0">Once a month. No product pitches.</p>
        </div>
        @if (sent()) {
          <p class="mb-0">You are on the list.</p>
        } @else {
          <form class="d-flex flex-column gap-3" style="min-width: min(100%, 22rem)" (submit)="onSubmit($event)">
            <sb-field>
              <label sbFieldLabel for="footer-letter">Email</label>
              <input sbInput id="footer-letter" type="email" required autocomplete="email" placeholder="amina@acme.com" />
            </sb-field>
            <button sbButton type="submit" class="align-self-start">Subscribe</button>
          </form>
        }
      </div>
      <sb-footer-bottom>
        <p sbFooterCopyright>© 2026 Acme Inc.</p>
        <ul sbFooterList>
          <li><a sbFooterLink href="#">Privacy</a></li>
          <li><a sbFooterLink href="#">Terms</a></li>
        </ul>
      </sb-footer-bottom>
    </footer>
  `,
})
export class SiteFooter {
  protected readonly sent = signal(false);

  protected onSubmit(event: Event) {
    event.preventDefault();
    this.sent.set(true);
  }
}
