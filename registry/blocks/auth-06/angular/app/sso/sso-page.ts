import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideArrowRight, LucideBuilding, LucideLock, LucideShieldCheck } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbInput } from "@/components/ui/input";

type Provider = { org: string; provider: string; protocol: string };

const knownDomains: Record<string, Provider> = {
  "northwind.com": { org: "Northwind Corp", provider: "Okta", protocol: "SAML 2.0" },
  "lumen.io": { org: "Lumen Labs", provider: "Microsoft Entra ID", protocol: "OIDC" },
  "harbor.org": { org: "Harbor Health", provider: "Google Workspace", protocol: "SAML 2.0" },
};

const standards = [
  ["SAML 2.0 & OIDC", "Connect Okta, Entra ID, Google Workspace, or OneLogin."],
  ["Domain enforcement", "Require SSO for every member on verified company domains."],
  ["SCIM provisioning", "Sync roles and deprovision seats automatically from your directory."],
];

// Links are plain <a> so the block runs without a router; with the Angular router, give them routerLink.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-sso-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideArrowRight, LucideBuilding, LucideLock, LucideShieldCheck, SbBadge, SbButton, SbFieldImports, SbRow, SbCol, SbInput],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 d-flex align-items-center justify-content-center p-7 md:p-11">
      <div class="w-100" style="max-width: 58rem">
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3 mb-5">
          <span class="fw-semibold">Acme</span>
          <span class="d-inline-flex align-items-center gap-2 fg-3 small">
            <svg lucideLock [size]="14" aria-hidden="true"></svg>
            Enterprise single sign-on
          </span>
        </div>

        <div sbRow [gutter]="6" class="align-items-start">
          <div sbCol [span]="12" [lg]="7">
            <div class="d-flex flex-column gap-4">
              <div>
                <h1 class="mb-2" style="font-size: clamp(2rem, 4vw, 3rem); letter-spacing: -0.045em; line-height: 1.02">
                  Sign in with SSO
                </h1>
                <p class="fg-3 mb-0">
                  Enter your work email or company domain to route to your identity provider.
                </p>
              </div>

              @if (redirecting()) {
                <div role="status" class="border-top border-bottom py-4 d-flex flex-column gap-3">
                  <div class="d-flex align-items-center gap-2">
                    <svg lucideShieldCheck [size]="18" aria-hidden="true"></svg>
                    <span class="fw-medium">Redirecting to {{ target() }}</span>
                  </div>
                  <p class="fg-3 small mb-0">
                    Complete authentication with your organization. You will return to Acme automatically.
                  </p>
                  <div>
                    <button sbButton type="button" variant="outline" size="sm" (click)="redirecting.set(false)">
                      Change workspace
                    </button>
                  </div>
                </div>
              } @else {
                <form (submit)="onSubmit($event)">
                  <sb-field-group>
                    <sb-field>
                      <label sbFieldLabel for="sso-domain">Work email or company domain</label>
                      <input
                        sbInput
                        id="sso-domain"
                        type="text"
                        autocomplete="email"
                        required
                        [value]="identifier()"
                        (input)="identifier.set(valueOf($event))"
                        placeholder="you@company.com"
                      />
                      <sb-field-description>
                        Try
                        @for (sample of samples; track sample; let index = $index) {
                          <span>{{ index > 0 ? ", " : "" }}<button type="button" class="btn btn-link btn-sm p-0 align-baseline" (click)="identifier.set(sample)">{{ sample }}</button></span>
                        }.
                      </sb-field-description>
                    </sb-field>

                    @if (match(); as found) {
                      <div
                        class="d-flex flex-wrap align-items-center justify-content-between gap-2 bg-1 p-3"
                        style="border-radius: var(--radius)"
                      >
                        <div class="d-flex align-items-center gap-2">
                          <svg lucideBuilding [size]="16" aria-hidden="true"></svg>
                          <span class="small fw-medium">{{ found.org }}</span>
                        </div>
                        <div class="d-flex align-items-center gap-2">
                          <span sbBadge variant="outline">{{ found.provider }}</span>
                          <span sbBadge variant="secondary">{{ found.protocol }}</span>
                        </div>
                      </div>
                    }

                    <button sbButton type="submit" class="w-100" [disabled]="!domain()">
                      {{ submitLabel() }}
                      <svg lucideArrowRight [size]="15" aria-hidden="true"></svg>
                    </button>
                  </sb-field-group>
                </form>
              }

              <p class="fg-3 small mb-0">
                Not using SSO? <a href="#">Sign in with email and password</a>
              </p>
            </div>
          </div>

          <div sbCol [span]="12" [lg]="5">
            <aside class="aside">
              <p class="fg-3 small fw-medium mb-3">Directory support</p>
              <dl class="d-flex flex-column gap-4 mb-0">
                @for (item of standards; track item[0]) {
                  <div class="border-top pt-3">
                    <dt class="fw-medium mb-1">{{ item[0] }}</dt>
                    <dd class="fg-3 small mb-0">{{ item[1] }}</dd>
                  </div>
                }
              </dl>
            </aside>
          </div>
        </div>
      </div>
    </main>
  `,
  styles: `
    @layer custom {
      .aside {
        padding-top: 1.5rem;
        border-top: 1px solid var(--border);
      }

      @media (min-width: 992px) {
        .aside {
          padding-top: 0;
          padding-inline-start: 2rem;
          border-top: 0;
          border-inline-start: 1px solid var(--border);
        }
      }
    }
  `,
})
export class SsoPage {
  protected readonly samples = Object.keys(knownDomains);
  protected readonly standards = standards;

  protected readonly identifier = signal("amina@northwind.com");
  protected readonly redirecting = signal(false);

  protected readonly domain = computed(() => {
    const normalized = this.identifier().trim().toLowerCase();
    return normalized.includes("@") ? (normalized.split("@")[1] ?? "") : normalized;
  });
  protected readonly match = computed<Provider | undefined>(() => knownDomains[this.domain()]);
  protected readonly submitLabel = computed(() => {
    const match = this.match();
    return match ? `Continue with ${match.provider}` : "Continue with SSO";
  });
  protected readonly target = computed(() => {
    const match = this.match();
    return match ? `${match.provider} (${match.org})` : this.domain() || "your identity provider";
  });

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement).value;
  }

  protected onSubmit(event: Event) {
    event.preventDefault();
    this.redirecting.set(true);
  }
}
