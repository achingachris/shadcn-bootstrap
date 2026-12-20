import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideCalendarClock, LucideWallet } from "@lucide/angular";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCardImports } from "@/components/ui/card";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbLabel } from "@/components/ui/label";
import { SbNativeSelectImports } from "@/components/ui/native-select";
import { SbSwitch } from "@/components/ui/switch";
import { SbTableImports } from "@/components/ui/table";

const history = [
  { id: "po-19", date: "Mar 1", amount: 1840.5, status: "Paid" },
  { id: "po-18", date: "Feb 1", amount: 1620.0, status: "Paid" },
  { id: "po-17", date: "Jan 1", amount: 2104.25, status: "Paid" },
  { id: "po-16", date: "Dec 1", amount: 980.0, status: "Failed" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-payouts-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideCalendarClock,
    LucideWallet,
    SbBadge,
    SbButton,
    SbCardImports,
    SbRow,
    SbCol,
    SbLabel,
    SbNativeSelectImports,
    SbSwitch,
    SbTableImports,
  ],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-5" style="max-width: 56rem">
      <header>
        <p class="fg-3 small mb-1">Seller</p>
        <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Payouts</h1>
      </header>

      <div sbRow [gutter]="4">
        <div sbCol [span]="12" [md]="5">
          <sb-card class="h-100">
            <sb-card-header>
              <sb-card-title class="d-flex align-items-center gap-2">
                <svg lucideWallet [size]="16" aria-hidden="true"></svg>
                Available
              </sb-card-title>
              <sb-card-description>Ready to send to Harbor Bank ···4412</sb-card-description>
            </sb-card-header>
            <sb-card-content class="d-flex flex-column gap-3">
              <p class="mb-0 fw-semibold" style="font-size: 2rem; letter-spacing: -0.04em; font-variant-numeric: tabular-nums">
                $2,480.00
              </p>
              <button sbButton type="button">Pay out now</button>
              <p class="fg-3 small mb-0">Instant payouts take about one business day.</p>
            </sb-card-content>
          </sb-card>
        </div>
        <div sbCol [span]="12" [md]="7">
          <sb-card class="h-100">
            <sb-card-header>
              <sb-card-title class="d-flex align-items-center gap-2">
                <svg lucideCalendarClock [size]="16" aria-hidden="true"></svg>
                Schedule
              </sb-card-title>
              <sb-card-description>Automatic transfers keep your balance low.</sb-card-description>
            </sb-card-header>
            <sb-card-content class="d-flex flex-column gap-4">
              <div class="d-flex align-items-center justify-content-between gap-3">
                <div>
                  <label sbLabel for="auto-payout" class="mb-0 fw-medium">Automatic payouts</label>
                  <p class="fg-3 small mb-0">Send on a fixed cadence</p>
                </div>
                <sb-switch inputId="auto-payout" [(checked)]="auto" />
              </div>
              <div>
                <label sbLabel for="payout-cadence" class="mb-2">Cadence</label>
                <select
                  #cadenceField
                  sbNativeSelect
                  id="payout-cadence"
                  [value]="cadence()"
                  [disabled]="!auto()"
                  (change)="cadence.set(cadenceField.value)"
                >
                  <option sbNativeSelectOption value="daily">Daily</option>
                  <option sbNativeSelectOption value="weekly">Weekly</option>
                  <option sbNativeSelectOption value="monthly">Monthly on the 1st</option>
                </select>
              </div>
              <p class="fg-3 small mb-0">Next run: {{ nextRun() }}</p>
            </sb-card-content>
          </sb-card>
        </div>
      </div>

      <section aria-labelledby="payout-history">
        <h2 id="payout-history" class="h5 mb-3">History</h2>
        <div class="border rounded-3 overflow-hidden">
          <sb-table>
            <thead sbTableHeader>
              <tr sbTableRow>
                <th sbTableHead>Date</th>
                <th sbTableHead>Reference</th>
                <th sbTableHead>Status</th>
                <th sbTableHead class="text-end">Amount</th>
              </tr>
            </thead>
            <tbody sbTableBody>
              @for (row of history; track row.id) {
                <tr sbTableRow>
                  <td sbTableCell>{{ row.date }}</td>
                  <td sbTableCell class="font-monospace small">{{ row.id }}</td>
                  <td sbTableCell>
                    <span sbBadge [variant]="row.status === 'Failed' ? 'destructive' : 'outline'">{{ row.status }}</span>
                  </td>
                  <td sbTableCell class="text-end" style="font-variant-numeric: tabular-nums">{{ currency(row.amount) }}</td>
                </tr>
              }
            </tbody>
          </sb-table>
        </div>
      </section>
    </main>
  `,
})
export class PayoutsPage {
  protected readonly history = history;
  protected readonly auto = signal(true);
  protected readonly cadence = signal("monthly");
  protected readonly nextRun = computed(() => {
    if (!this.auto()) return "Paused";
    const cadence = this.cadence();
    return cadence === "daily" ? "Tomorrow 06:00" : cadence === "weekly" ? "Mon, Mar 10" : "Tue, Apr 1";
  });

  protected currency(value: number) {
    return value.toLocaleString("en-US", { style: "currency", currency: "USD" });
  }
}
