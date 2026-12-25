import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideCopy } from "@lucide/angular";

import { SbAlertImports } from "@/components/ui/alert";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbTableImports } from "@/components/ui/table";

const dnsRecords = [
  { type: "TXT", host: "_sb-verify", value: "sb-site-verify=9f2c1a88e0", purpose: "Domain verification" },
  { type: "CNAME", host: "app", value: "cname.northwind-edge.com", purpose: "Custom app hostname" },
  { type: "TXT", host: "@", value: "v=spf1 include:_spf.northwind.com ~all", purpose: "Email SPF" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-domains-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCopy, SbAlertImports, SbBadge, SbButton, SbFieldImports, SbInput, SbTableImports],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 52rem">
      <header class="border-bottom pb-4">
        <p class="fg-3 small mb-1">Settings</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Domains</h1>
        <p class="fg-3 mb-0">Add a custom domain and prove ownership with DNS records.</p>
      </header>

      <form class="d-flex flex-wrap align-items-end gap-3" (submit)="onSubmit($event)">
        <sb-field class="flex-grow-1" style="min-width: 16rem">
          <label sbFieldLabel for="domain-name">Domain</label>
          <input sbInput id="domain-name" class="font-monospace" required [value]="domain()" (input)="onDomain($event)" />
        </sb-field>
        <button sbButton type="submit">Add domain</button>
      </form>

      <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div class="d-flex align-items-center gap-2">
          <span class="fw-medium font-monospace">{{ domain() }}</span>
          <span sbBadge [variant]="status() === 'verified' ? 'secondary' : 'outline'">
            {{ status() === "verified" ? "Verified" : "Pending verification" }}
          </span>
        </div>
        <button sbButton type="button" variant="outline" size="sm" (click)="toggleStatus()">
          {{ status() === "verified" ? "Mark pending" : "Check DNS" }}
        </button>
      </div>

      @if (status() === "pending") {
        <sb-alert>
          <sb-alert-title>Add these DNS records</sb-alert-title>
          <sb-alert-description>
            Propagation can take up to 48 hours. Recheck once the TXT record is live.
          </sb-alert-description>
        </sb-alert>
      } @else {
        <sb-alert>
          <sb-alert-title>Domain verified</sb-alert-title>
          <sb-alert-description>Members with &#64;{{ domain() }} emails can join without approval.</sb-alert-description>
        </sb-alert>
      }

      <div class="border" style="border-radius: var(--radius)">
        <sb-table>
          <thead sbTableHeader>
            <tr sbTableRow>
              <th sbTableHead>Type</th>
              <th sbTableHead>Host</th>
              <th sbTableHead>Value</th>
              <th sbTableHead>Purpose</th>
              <th sbTableHead class="text-end">{{ " " }}</th>
            </tr>
          </thead>
          <tbody sbTableBody>
            @for (record of dnsRecords; track record.type + "-" + record.host) {
              <tr sbTableRow>
                <td sbTableCell>
                  <span sbBadge variant="outline">{{ record.type }}</span>
                </td>
                <td sbTableCell class="font-monospace small">{{ record.host }}</td>
                <td sbTableCell class="font-monospace small" style="max-width: 14rem">
                  <span class="text-truncate d-inline-block w-100" [title]="record.value">{{ record.value }}</span>
                </td>
                <td sbTableCell class="small fg-3">{{ record.purpose }}</td>
                <td sbTableCell class="text-end">
                  <button
                    sbButton
                    type="button"
                    size="sm"
                    variant="ghost"
                    [attr.aria-label]="'Copy ' + record.type + ' value'"
                    (click)="copy(record.value)"
                  >
                    <svg lucideCopy [size]="14" aria-hidden="true"></svg>
                    {{ copied() === record.value ? "Copied" : "Copy" }}
                  </button>
                </td>
              </tr>
            }
          </tbody>
        </sb-table>
      </div>
    </main>
  `,
})
export class DomainsPage {
  protected readonly dnsRecords = dnsRecords;
  protected readonly domain = signal("northwind.com");
  protected readonly status = signal<"pending" | "verified">("pending");
  protected readonly copied = signal<string | null>(null);

  protected onSubmit(event: Event) {
    event.preventDefault();
    this.status.set("pending");
  }

  protected onDomain(event: Event) {
    this.domain.set((event.target as HTMLInputElement).value);
  }

  protected toggleStatus() {
    this.status.update((prev) => (prev === "verified" ? "pending" : "verified"));
  }

  protected copy(value: string) {
    void navigator.clipboard?.writeText(value);
    this.copied.set(value);
  }
}
