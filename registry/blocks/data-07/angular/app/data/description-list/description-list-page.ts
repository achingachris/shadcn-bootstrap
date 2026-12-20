import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideCheck, LucideCopy } from "@lucide/angular";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";

const rows: { key: string; value: string; mono: boolean; copyable: boolean; badge?: string }[] = [
  { key: "Tenant ID", value: "org_01j8r4x9n2m0k7", mono: true, copyable: true },
  { key: "Workspace name", value: "Acme Engineering", mono: false, copyable: false },
  { key: "Primary region", value: "eu-west-1 (Frankfurt)", mono: true, copyable: false },
  { key: "SSO provider", value: "Okta SAML 2.0", mono: false, copyable: false, badge: "Verified" },
  { key: "Webhook secret", value: "whsec_live_98a1f3c4e72b", mono: true, copyable: true },
  { key: "Billing contact", value: "finance@acme.io", mono: false, copyable: true },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-description-list-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, LucideCopy, SbBadge, SbButton],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto" style="max-width: 56rem">
      <header class="border-bottom pb-4 mb-4">
        <p class="fg-3 small mb-1">Workspace metadata</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Description list</h1>
      </header>

      <dl class="mb-0">
        @for (row of rows; track row.key) {
          <div class="border-bottom py-3 row g-2 align-items-center m-0">
            <dt class="sm:col-4 px-0 fg-3 small fw-normal">{{ row.key }}</dt>
            <dd class="sm:col-8 px-0 mb-0 d-flex flex-wrap align-items-center justify-content-between gap-2">
              <div class="d-flex align-items-center gap-2">
                <span [class]="row.mono ? 'font-monospace small' : 'small fw-medium'">{{ row.value }}</span>
                @if (row.badge) {
                  <span sbBadge variant="secondary">{{ row.badge }}</span>
                }
              </div>
              @if (row.copyable) {
                <button sbButton type="button" size="sm" variant="ghost" (click)="copy(row.key, row.value)">
                  @if (copiedKey() === row.key) {
                    <svg lucideCheck [size]="13" aria-hidden="true"></svg>
                  } @else {
                    <svg lucideCopy [size]="13" aria-hidden="true"></svg>
                  }
                  {{ copiedKey() === row.key ? "Copied" : "Copy" }}
                </button>
              }
            </dd>
          </div>
        }
      </dl>
    </main>
  `,
})
export class DescriptionListPage {
  protected readonly rows = rows;
  protected readonly copiedKey = signal<string | null>(null);

  protected copy(key: string, value: string) {
    navigator.clipboard?.writeText(value).catch(() => {});
    this.copiedKey.set(key);
  }
}
