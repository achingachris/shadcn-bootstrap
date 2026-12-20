import { ChangeDetectionStrategy, Component, signal } from "@angular/core";

import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbSwitch } from "@/components/ui/switch";
import { SbTabsImports } from "@/components/ui/tabs";

// value sets the tab shown first, as React's defaultValue does; Bootstrap's tab plugin switches panes after that.
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-settings-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbFieldImports, SbInput, SbTabsImports, SbSwitch],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto" style="max-width: 62rem">
      <header class="border-bottom pb-4 mb-5">
        <p class="fg-3 small mb-1">Northwind</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Workspace settings</h1>
        <p class="fg-3 mb-0">Manage general details, authentication policies, and notifications.</p>
      </header>

      <sb-tabs
        value="general"
        orientation="vertical"
        class="flex-column md:flex-row align-items-stretch md:align-items-start gap-6"
      >
        <sb-tabs-list aria-label="Workspace settings" class="flex-shrink-0" style="min-width: 13rem">
          <button sbTabsTrigger value="general">General</button>
          <button sbTabsTrigger value="security">Security</button>
          <button sbTabsTrigger value="notifications">Notifications</button>
          <button sbTabsTrigger value="billing">Billing</button>
        </sb-tabs-list>

        <sb-tabs-content value="general">
          <form class="d-flex flex-column gap-4" (submit)="$event.preventDefault(); saved.set(true)">
            <div>
              <h2 class="h4 mb-1">General</h2>
              <p class="fg-3 small mb-0">Identity shown on invites and exported PDFs.</p>
            </div>
            <sb-field-group>
              <sb-field>
                <label sbFieldLabel for="set-name">Workspace name</label>
                <input sbInput id="set-name" value="Northwind" />
              </sb-field>
              <sb-field>
                <label sbFieldLabel for="set-domain">Verified domain</label>
                <input sbInput id="set-domain" value="northwind.com" />
                <sb-field-description>Members with this domain can join without manual approval.</sb-field-description>
              </sb-field>
            </sb-field-group>
            <div class="d-flex align-items-center gap-3">
              <button sbButton type="submit">Save changes</button>
              @if (saved()) {
                <span role="status" class="fg-3 small">Saved.</span>
              }
            </div>
          </form>
        </sb-tabs-content>

        <sb-tabs-content value="security">
          <div class="d-flex flex-column gap-4">
            <div>
              <h2 class="h4 mb-1">Security</h2>
              <p class="fg-3 small mb-0">Control how teammates sign in to Northwind.</p>
            </div>
            <div class="d-flex align-items-center justify-content-between gap-3 border-top pt-4">
              <div>
                <p id="sso-toggle" class="mb-0 fw-medium">Require SSO for company domain</p>
                <p class="fg-3 small mb-0">Redirect northwind.com accounts to Okta SAML 2.0.</p>
              </div>
              <sb-switch aria-labelledby="sso-toggle" [(checked)]="requireSso" />
            </div>
          </div>
        </sb-tabs-content>

        <sb-tabs-content value="notifications">
          <div class="d-flex flex-column gap-4">
            <div>
              <h2 class="h4 mb-1">Notifications</h2>
              <p class="fg-3 small mb-0">Choose default delivery schedules for the workspace.</p>
            </div>
            <div class="d-flex align-items-center justify-content-between gap-3 border-top pt-4">
              <div>
                <p id="digest-toggle" class="mb-0 fw-medium">Friday summary email</p>
                <p class="fg-3 small mb-0">Send a weekly recap of approved briefs every Friday at 16:00.</p>
              </div>
              <sb-switch aria-labelledby="digest-toggle" [(checked)]="weeklyEmail" />
            </div>
          </div>
        </sb-tabs-content>

        <sb-tabs-content value="billing">
          <div class="d-flex flex-column gap-3">
            <h2 class="h4 mb-0">Billing</h2>
            <p class="fg-3 mb-0">Team plan · 14 active seats · Renews May 1, 2027.</p>
            <div>
              <button sbButton type="button" variant="outline">Download latest invoice</button>
            </div>
          </div>
        </sb-tabs-content>
      </sb-tabs>
    </main>
  `,
})
export class SettingsPage {
  protected readonly saved = signal(false);
  protected readonly requireSso = signal(true);
  protected readonly weeklyEmail = signal(true);
}
