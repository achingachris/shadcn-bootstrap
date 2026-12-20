import { ChangeDetectionStrategy, Component, signal } from "@angular/core";

import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCheckbox } from "@/components/ui/checkbox";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbTableImports } from "@/components/ui/table";

const eventOptions = [
  { id: "member.invited", label: "member.invited" },
  { id: "member.removed", label: "member.removed" },
  { id: "invoice.paid", label: "invoice.paid" },
  { id: "invoice.failed", label: "invoice.failed" },
  { id: "flag.updated", label: "flag.updated" },
];

const deliveries = [
  { id: "d1", event: "invoice.paid", status: 200, time: "Mar 18, 14:02", latency: "182 ms" },
  { id: "d2", event: "member.invited", status: 200, time: "Mar 18, 11:40", latency: "96 ms" },
  { id: "d3", event: "flag.updated", status: 500, time: "Mar 17, 22:11", latency: "2.1 s" },
  { id: "d4", event: "invoice.failed", status: 200, time: "Mar 17, 09:04", latency: "140 ms" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-webhooks-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbBadge, SbButton, SbCheckbox, SbFieldImports, SbInput, SbTableImports],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 48rem">
      <header class="border-bottom pb-4">
        <p class="fg-3 small mb-1">Settings</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Webhooks</h1>
        <p class="fg-3 mb-0">Endpoint URL, subscribed events, and recent delivery attempts.</p>
      </header>

      <section class="d-flex flex-column gap-4">
        <sb-field>
          <label sbFieldLabel for="hook-url">Endpoint URL</label>
          <input sbInput id="hook-url" type="url" class="font-monospace" [value]="url()" (input)="onUrl($event)" />
        </sb-field>

        <div>
          <p class="fw-medium small mb-3">Events</p>
          <ul class="list-unstyled mb-0 d-flex flex-column gap-2">
            @for (event of eventOptions; track event.id) {
              <li class="d-flex align-items-center gap-3">
                <input
                  #eventField
                  type="checkbox"
                  sbCheckbox
                  [id]="'evt-' + event.id"
                  [checked]="selected().includes(event.id)"
                  (change)="toggleEvent(event.id, eventField.checked)"
                />
                <label [attr.for]="'evt-' + event.id" class="font-monospace small mb-0">{{ event.label }}</label>
              </li>
            }
          </ul>
        </div>

        <div class="d-flex align-items-center gap-3">
          <button sbButton type="button" (click)="saved.set(true)">Save endpoint</button>
          <button sbButton type="button" variant="outline">Send test event</button>
          @if (saved()) {
            <span role="status" class="fg-3 small">Endpoint saved.</span>
          }
        </div>
      </section>

      <section class="d-flex flex-column gap-3">
        <h2 class="h4 mb-0">Delivery log</h2>
        <div class="border" style="border-radius: var(--radius)">
          <sb-table>
            <thead sbTableHeader>
              <tr sbTableRow>
                <th sbTableHead>Event</th>
                <th sbTableHead>Status</th>
                <th sbTableHead>Time</th>
                <th sbTableHead class="text-end">Latency</th>
              </tr>
            </thead>
            <tbody sbTableBody>
              @for (row of deliveries; track row.id) {
                <tr sbTableRow>
                  <td sbTableCell class="font-monospace small">{{ row.event }}</td>
                  <td sbTableCell>
                    <span sbBadge [variant]="row.status >= 400 ? 'destructive' : 'outline'">{{ row.status }}</span>
                  </td>
                  <td sbTableCell class="small fg-3">{{ row.time }}</td>
                  <td sbTableCell class="text-end small font-monospace">{{ row.latency }}</td>
                </tr>
              }
            </tbody>
          </sb-table>
        </div>
      </section>
    </main>
  `,
})
export class WebhooksPage {
  protected readonly eventOptions = eventOptions;
  protected readonly deliveries = deliveries;

  protected readonly url = signal("https://hooks.northwind.com/sb");
  protected readonly selected = signal<string[]>(["member.invited", "invoice.paid", "invoice.failed"]);
  protected readonly saved = signal(false);

  protected onUrl(event: Event) {
    this.url.set((event.target as HTMLInputElement).value);
    this.saved.set(false);
  }

  protected toggleEvent(id: string, next: boolean) {
    this.selected.update((prev) => (next ? [...prev, id] : prev.filter((item) => item !== id)));
    this.saved.set(false);
  }
}
