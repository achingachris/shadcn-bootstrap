import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbSwitch } from "@/components/ui/switch";
import { SbTableImports } from "@/components/ui/table";

type Channel = "email" | "push" | "slack";

const events = [
  { id: "mentions", label: "Mentions", description: "Someone @mentions you in a comment" },
  { id: "approvals", label: "Approvals", description: "A brief needs your review" },
  { id: "billing", label: "Billing", description: "Invoices, failed payments, plan changes" },
  { id: "security", label: "Security", description: "New device sign-ins and API key use" },
  { id: "digest", label: "Weekly digest", description: "Friday summary of workspace activity" },
] as const;

const channels: { key: Channel; label: string }[] = [
  { key: "email", label: "Email" },
  { key: "push", label: "Push" },
  { key: "slack", label: "Slack" },
];

const initial: Record<string, Record<Channel, boolean>> = {
  mentions: { email: true, push: true, slack: true },
  approvals: { email: true, push: true, slack: false },
  billing: { email: true, push: false, slack: false },
  security: { email: true, push: true, slack: true },
  digest: { email: true, push: false, slack: false },
};

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-notifications-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbSwitch, SbTableImports],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 52rem">
      <header class="border-bottom pb-4">
        <p class="fg-3 small mb-1">Settings</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Notifications</h1>
        <p class="fg-3 mb-0">Choose which events reach you on email, push, and Slack.</p>
      </header>

      <div class="border overflow-auto" style="border-radius: var(--radius)">
        <sb-table>
          <thead sbTableHeader>
            <tr sbTableRow>
              <th sbTableHead style="min-width: 14rem">Event</th>
              @for (channel of channels; track channel.key) {
                <th sbTableHead class="text-center" style="width: 6.5rem">{{ channel.label }}</th>
              }
            </tr>
          </thead>
          <tbody sbTableBody>
            @for (event of events; track event.id) {
              <tr sbTableRow>
                <td sbTableCell>
                  <p class="fw-medium small mb-0">{{ event.label }}</p>
                  <p class="fg-3 small mb-0">{{ event.description }}</p>
                </td>
                @for (channel of channels; track channel.key) {
                  <td sbTableCell class="text-center">
                    <sb-switch
                      [checked]="matrix()[event.id][channel.key]"
                      (checkedChange)="toggle(event.id, channel.key, $event)"
                      [aria-label]="event.label + ' via ' + channel.label"
                    />
                  </td>
                }
              </tr>
            }
          </tbody>
        </sb-table>
      </div>

      <div class="d-flex align-items-center gap-3">
        <button sbButton type="button" (click)="saved.set(true)">Save preferences</button>
        @if (saved()) {
          <span role="status" class="fg-3 small">Preferences saved.</span>
        }
      </div>
    </main>
  `,
})
export class NotificationsPage {
  protected readonly events = events;
  protected readonly channels = channels;
  protected readonly matrix = signal(initial);
  protected readonly saved = signal(false);

  protected toggle(eventId: string, channel: Channel, next: boolean) {
    this.matrix.update((prev) => ({
      ...prev,
      [eventId]: { ...prev[eventId], [channel]: next },
    }));
    this.saved.set(false);
  }
}
