import { ChangeDetectionStrategy, Component, signal, type WritableSignal } from "@angular/core";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbSwitch } from "@/components/ui/switch";
import { SbTableImports } from "@/components/ui/table";

const requests = [
  { id: "1", type: "Access", requester: "priya@northwind.com", submitted: "Mar 12, 2026", status: "In progress" },
  { id: "2", type: "Deletion", requester: "guest@agency.co", submitted: "Mar 4, 2026", status: "Completed" },
  { id: "3", type: "Export", requester: "noah@northwind.com", submitted: "Feb 21, 2026", status: "Completed" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-privacy-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbBadge, SbButton, SbTableImports, SbSwitch],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 48rem">
      <header class="border-bottom pb-4">
        <p class="fg-3 small mb-1">Settings</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Privacy and consent</h1>
        <p class="fg-3 mb-0">Consent toggles and subject access requests for this workspace.</p>
      </header>

      <section class="d-flex flex-column">
        @for (item of consents; track item.id; let index = $index) {
          <div class="d-flex align-items-center justify-content-between gap-3 py-4" [class.border-top]="index > 0">
            <div>
              <p [id]="item.id + '-label'" class="fw-medium mb-1">{{ item.label }}</p>
              <p class="fg-3 small mb-0">{{ item.note }}</p>
            </div>
            <sb-switch [aria-labelledby]="item.id + '-label'" [(checked)]="item.checked" />
          </div>
        }
      </section>

      <section class="d-flex flex-column gap-3">
        <div class="d-flex flex-wrap align-items-end justify-content-between gap-3">
          <div>
            <h2 class="h4 mb-1">Data requests</h2>
            <p class="fg-3 small mb-0">Access, export, and deletion requests from members.</p>
          </div>
          <button sbButton type="button" variant="outline" size="sm" (click)="requested.set(true)">Request my data</button>
        </div>
        @if (requested()) {
          <p role="status" class="fg-3 small mb-0">Access request submitted. Expect a reply within 30 days.</p>
        }
        <div class="border" style="border-radius: var(--radius)">
          <sb-table>
            <thead sbTableHeader>
              <tr sbTableRow>
                <th sbTableHead>Type</th>
                <th sbTableHead>Requester</th>
                <th sbTableHead>Submitted</th>
                <th sbTableHead>Status</th>
              </tr>
            </thead>
            <tbody sbTableBody>
              @for (row of requests; track row.id) {
                <tr sbTableRow>
                  <td sbTableCell class="small fw-medium">{{ row.type }}</td>
                  <td sbTableCell class="small">{{ row.requester }}</td>
                  <td sbTableCell class="small fg-3">{{ row.submitted }}</td>
                  <td sbTableCell>
                    <span sbBadge [variant]="row.status === 'Completed' ? 'outline' : 'secondary'">{{ row.status }}</span>
                  </td>
                </tr>
              }
            </tbody>
          </sb-table>
        </div>
      </section>
    </main>
  `,
})
export class PrivacyPage {
  protected readonly requests = requests;
  protected readonly analytics = signal(true);
  protected readonly productEmail = signal(false);
  protected readonly shareUsage = signal(true);
  protected readonly requested = signal(false);

  // Each row holds its own signal, as React passes each row its state and setter.
  protected readonly consents: { id: string; label: string; note: string; checked: WritableSignal<boolean> }[] = [
    {
      id: "analytics",
      label: "Product analytics",
      note: "Collect anonymous usage events to improve the product.",
      checked: this.analytics,
    },
    {
      id: "email",
      label: "Product update emails",
      note: "Occasional notes about new features. Not billing or security mail.",
      checked: this.productEmail,
    },
    {
      id: "share",
      label: "Share usage with partners",
      note: "Allow aggregated metrics with contracted analytics vendors.",
      checked: this.shareUsage,
    },
  ];
}
