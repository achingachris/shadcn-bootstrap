import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbCheckbox } from "@/components/ui/checkbox";
import { SbDialogImports } from "@/components/ui/dialog";
import { SbFieldImports } from "@/components/ui/field";
import { SbLabel } from "@/components/ui/label";

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-cookie-consent-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbCheckbox, SbDialogImports, SbFieldImports, SbLabel],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100">
      <div
        class="px-7 py-11"
        style="background: linear-gradient(180deg, color-mix(in oklch, var(--foreground) 4%, transparent), transparent)"
      >
        <div class="mx-auto" style="max-width: 40rem">
          <p class="fg-3 small mb-2">Acme</p>
          <h1 class="mb-3" style="letter-spacing: -0.04em; font-size: clamp(2rem, 4vw, 2.75rem)">
            Ship product updates without the noise.
          </h1>
          <p class="fg-3 mb-5" style="max-width: 30rem">
            Marketing page backdrop for the consent banner. Essential cookies stay on; the rest are optional.
          </p>
          <button sbButton>Start free trial</button>
        </div>
      </div>

      @if (visible()) {
        <div class="banner" role="dialog" aria-labelledby="cookie-title" aria-describedby="cookie-desc">
          <h2 id="cookie-title" class="h6 mb-2">Cookies on this site</h2>
          <p id="cookie-desc" class="small fg-3 mb-4">
            We use essential cookies to keep you signed in. Analytics and marketing cookies are optional.
          </p>
          <div class="d-flex flex-wrap gap-2">
            <button sbButton size="sm" (click)="acceptAll()">Accept all</button>
            <button sbButton size="sm" variant="outline" (click)="visible.set(false)">Essential only</button>
            <sb-dialog id="overlay-18-prefs">
              <button sbButton sbDialogTrigger size="sm" variant="ghost">Preferences</button>
              <dialog sbDialogContent style="width: min(100%, 26rem)">
                <sb-dialog-header>
                  <h2 sbDialogTitle>Cookie preferences</h2>
                  <p sbDialogDescription>Essential cookies cannot be turned off.</p>
                </sb-dialog-header>
                <div class="d-flex flex-column gap-4">
                  <sb-field orientation="horizontal">
                    <input type="checkbox" sbCheckbox id="cookie-essential" checked disabled />
                    <div>
                      <label sbFieldLabel for="cookie-essential">Essential</label>
                      <sb-field-description>Session, security, and load balancing.</sb-field-description>
                    </div>
                  </sb-field>
                  <sb-field orientation="horizontal">
                    <input
                      #analyticsField
                      type="checkbox"
                      sbCheckbox
                      id="cookie-analytics"
                      [checked]="analytics()"
                      (change)="analytics.set(analyticsField.checked)"
                    />
                    <div>
                      <label sbLabel for="cookie-analytics">Analytics</label>
                      <sb-field-description>Helps us see which docs pages are useful.</sb-field-description>
                    </div>
                  </sb-field>
                  <sb-field orientation="horizontal">
                    <input
                      #marketingField
                      type="checkbox"
                      sbCheckbox
                      id="cookie-marketing"
                      [checked]="marketing()"
                      (change)="marketing.set(marketingField.checked)"
                    />
                    <div>
                      <label sbLabel for="cookie-marketing">Marketing</label>
                      <sb-field-description>Used for retargeting on partner sites.</sb-field-description>
                    </div>
                  </sb-field>
                </div>
                <sb-dialog-footer>
                  <button sbButton sbDialogClose type="button" (click)="visible.set(false)">Save preferences</button>
                </sb-dialog-footer>
              </dialog>
            </sb-dialog>
          </div>
        </div>
      } @else {
        <div class="position-fixed bottom-0 end-0 m-4">
          <button sbButton size="sm" variant="outline" (click)="visible.set(true)">Show cookie banner</button>
        </div>
      }
    </main>
  `,
  styles: `
    @layer custom {
      .banner {
        position: fixed;
        inset-inline: 1rem;
        bottom: 1rem;
        z-index: 1030;
        max-width: 36rem;
        margin-inline: auto;
        right: 1rem;
        left: 1rem;
        border: 1px solid var(--border);
        border-radius: calc(var(--radius) + 4px);
        background: var(--background);
        padding: 1.25rem 1.25rem 1rem;
        box-shadow: 0 12px 40px color-mix(in oklch, var(--foreground) 12%, transparent);
      }

      @media (width >= 768px) {
        .banner {
          inset-inline: auto;
          right: 1.5rem;
          left: auto;
          margin-inline: 0;
          width: min(100%, 24rem);
        }
      }
    }
  `,
})
export class CookieConsentPage {
  protected readonly visible = signal(true);
  protected readonly analytics = signal(true);
  protected readonly marketing = signal(false);

  protected acceptAll() {
    this.analytics.set(true);
    this.marketing.set(true);
    this.visible.set(false);
  }
}
