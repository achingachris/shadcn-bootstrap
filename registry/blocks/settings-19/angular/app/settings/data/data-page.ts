import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideDownload, LucideUpload } from "@lucide/angular";
import { SbAlertImports } from "@/components/ui/alert";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbGridImports } from "@/components/ui/grid";
import { SbFieldImports } from "@/components/ui/field";
import { SbSelectImports } from "@/components/ui/select";
import { SbTableImports } from "@/components/ui/table";

const exportSets = [
  { id: "members", label: "Members", rows: "14 rows" },
  { id: "invoices", label: "Invoices", rows: "48 rows" },
  { id: "audit", label: "Audit log", rows: "1,204 rows" },
];

const csvColumns = ["Email Address", "Full Name", "Team Role", "Joined At"];
const targets = [
  { id: "skip", label: "Skip column" },
  { id: "email", label: "Email" },
  { id: "name", label: "Display name" },
  { id: "role", label: "Role" },
  { id: "joined", label: "Joined date" },
];

const defaultMap: Record<string, string> = {
  "Email Address": "email",
  "Full Name": "name",
  "Team Role": "role",
  "Joined At": "joined",
};

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-data-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideDownload,
    LucideUpload,
    SbAlertImports,
    SbBadge,
    SbButton,
    SbGridImports,
    SbFieldImports,
    SbSelectImports,
    SbTableImports,
  ],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 52rem">
      <header class="border-bottom pb-4">
        <p class="fg-3 small mb-1">Settings</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Data export and import</h1>
        <p class="fg-3 mb-0">Download CSV exports or map columns from an uploaded file.</p>
      </header>

      <section class="d-flex flex-column gap-3">
        <h2 class="h4 mb-0">Export</h2>
        <div sbRow class="g-3">
          @for (set of exportSets; track set.id) {
            <div sbCol [span]="12" [md]="4">
              <article class="border p-4 h-100 d-flex flex-column gap-3" style="border-radius: var(--radius)">
                <div>
                  <p class="fw-medium mb-1">{{ set.label }}</p>
                  <p class="fg-3 small mb-0">{{ set.rows }}</p>
                </div>
                <button
                  sbButton
                  type="button"
                  size="sm"
                  variant="outline"
                  class="align-self-start"
                  (click)="exporting.set(set.label)"
                >
                  <svg lucideDownload [size]="14" aria-hidden="true"></svg>
                  Download CSV
                </button>
              </article>
            </div>
          }
        </div>
        @if (exporting()) {
          <sb-alert>
            <sb-alert-title>Export ready</sb-alert-title>
            <sb-alert-description>{{ exporting() }} CSV is ready in your downloads folder.</sb-alert-description>
          </sb-alert>
        }
      </section>

      <section class="d-flex flex-column gap-3">
        <div class="d-flex flex-wrap align-items-end justify-content-between gap-3">
          <div>
            <h2 class="h4 mb-1">Import members</h2>
            <p class="fg-3 small mb-0">Map each CSV column to a workspace field.</p>
          </div>
          <div class="d-flex align-items-center gap-2">
            <span sbBadge variant="outline">members-import.csv</span>
            <button sbButton type="button" size="sm" variant="outline">
              <svg lucideUpload [size]="14" aria-hidden="true"></svg>
              Choose file
            </button>
          </div>
        </div>

        <div class="border" style="border-radius: var(--radius)">
          <sb-table>
            <thead sbTableHeader>
              <tr sbTableRow>
                <th sbTableHead>CSV column</th>
                <th sbTableHead>Maps to</th>
              </tr>
            </thead>
            <tbody sbTableBody>
              @for (column of csvColumns; track column) {
                <tr sbTableRow>
                  <td sbTableCell class="font-monospace small">{{ column }}</td>
                  <td sbTableCell>
                    <sb-field>
                      <label sbFieldLabel class="visually-hidden" [id]="'map-' + column">Map {{ column }}</label>
                      <sb-select [value]="mapping()[column]" (valueChange)="setMapping(column, $event)">
                        <button sbSelectTrigger [attr.aria-labelledby]="'map-' + column" data-bs-strategy="fixed">
                          <span sbSelectValue placeholder="Choose field"></span>
                        </button>
                        <div sbSelectContent>
                          @for (target of targets; track target.id) {
                            <button sbSelectItem [value]="target.id">{{ target.label }}</button>
                          }
                        </div>
                      </sb-select>
                    </sb-field>
                  </td>
                </tr>
              }
            </tbody>
          </sb-table>
        </div>

        <div class="d-flex align-items-center gap-3">
          <button sbButton type="button" (click)="imported.set(true)">Run import</button>
          @if (imported()) {
            <span role="status" class="fg-3 small">12 rows queued for import.</span>
          }
        </div>
      </section>
    </main>
  `,
})
export class DataPage {
  protected readonly exportSets = exportSets;
  protected readonly csvColumns = csvColumns;
  protected readonly targets = targets;
  protected readonly exporting = signal<string | null>(null);
  protected readonly mapping = signal<Record<string, string>>({ ...defaultMap });
  protected readonly imported = signal(false);

  protected setMapping(column: string, value: string | undefined) {
    if (value !== undefined) this.mapping.update((prev) => ({ ...prev, [column]: value }));
  }
}
