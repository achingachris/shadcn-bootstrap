import { ChangeDetectionStrategy, Component, signal } from "@angular/core";

import { SbAlertImports } from "@/components/ui/alert";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbSwitch } from "@/components/ui/switch";
import { SbTextarea } from "@/components/ui/textarea";

const certificate = `-----BEGIN CERTIFICATE-----
MIIDdzCCAl+gAwIBAgIEbT...
-----END CERTIFICATE-----`;

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-sso-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbAlertImports, SbButton, SbFieldImports, SbInput, SbTextarea, SbSwitch],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 42rem">
      <header class="border-bottom pb-4">
        <p class="fg-3 small mb-1">Settings</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Single sign-on</h1>
        <p class="fg-3 mb-0">SAML 2.0 configuration for the northwind.com domain.</p>
      </header>

      <div class="d-flex align-items-center justify-content-between gap-3">
        <div>
          <p id="sso-enabled" class="fw-medium mb-1">Enable SSO</p>
          <p class="fg-3 small mb-0">Require company accounts to authenticate through your IdP.</p>
        </div>
        <sb-switch aria-labelledby="sso-enabled" [(checked)]="enabled" />
      </div>

      <form class="d-flex flex-column gap-4" (submit)="onSubmit($event)">
        <fieldset [disabled]="!enabled()" class="border-0 p-0 m-0 d-flex flex-column gap-4">
          <sb-field-group>
            <sb-field>
              <label sbFieldLabel for="sso-entity">Identity provider entity ID</label>
              <input
                sbInput
                id="sso-entity"
                value="https://okta.northwind.com/sso/saml"
                class="font-monospace"
                required
              />
            </sb-field>
            <sb-field>
              <label sbFieldLabel for="sso-sso-url">SSO URL</label>
              <input
                sbInput
                id="sso-sso-url"
                type="url"
                value="https://okta.northwind.com/app/exk123/sso/saml"
                class="font-monospace"
                required
              />
            </sb-field>
            <sb-field>
              <label sbFieldLabel for="sso-acs">Assertion consumer service URL</label>
              <input
                sbInput
                id="sso-acs"
                readonly
                value="https://app.northwind.com/auth/saml/acs"
                class="font-monospace"
              />
              <sb-field-description>Paste this into your IdP application settings.</sb-field-description>
            </sb-field>
            <sb-field>
              <label sbFieldLabel for="sso-cert">X.509 certificate</label>
              <textarea sbTextarea id="sso-cert" rows="5" class="font-monospace" [value]="certificate" required></textarea>
            </sb-field>
          </sb-field-group>
        </fieldset>

        <div class="d-flex flex-wrap align-items-center gap-2">
          <button sbButton type="submit" [disabled]="!enabled()">Save configuration</button>
          <button sbButton type="button" variant="outline" [disabled]="!enabled()" (click)="testConnection()">
            Test connection
          </button>
          @if (saved()) {
            <span role="status" class="fg-3 small">Saved.</span>
          }
        </div>
      </form>

      @if (testResult() === "ok") {
        <sb-alert>
          <sb-alert-title>Connection succeeded</sb-alert-title>
          <sb-alert-description>Metadata and certificate validated against Okta in 412 ms.</sb-alert-description>
        </sb-alert>
      }
      @if (testResult() === "fail") {
        <sb-alert variant="destructive">
          <sb-alert-title>Connection failed</sb-alert-title>
          <sb-alert-description>Could not fetch IdP metadata. Check the entity ID and certificate.</sb-alert-description>
        </sb-alert>
      }
    </main>
  `,
})
export class SsoPage {
  protected readonly certificate = certificate;
  protected readonly enabled = signal(true);
  protected readonly testResult = signal<"idle" | "ok" | "fail">("idle");
  protected readonly saved = signal(false);

  protected onSubmit(event: Event) {
    event.preventDefault();
    this.saved.set(true);
    this.testResult.set("idle");
  }

  protected testConnection() {
    this.testResult.set(Math.random() > 0.2 ? "ok" : "fail");
  }
}
