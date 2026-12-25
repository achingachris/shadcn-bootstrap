import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";
import { LucideSearch } from "@lucide/angular";
import { SbBadge, type BadgeVariant } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbInput } from "@/components/ui/input";
import { SbSelectImports } from "@/components/ui/select";
import { SbTableImports } from "@/components/ui/table";

const entries = [
  { id: "1", actor: "Amara Osei", action: "member.role_changed", target: "Priya Nair → Editor", time: "Mar 18, 15:12", severity: "info" },
  { id: "2", actor: "Noah Kim", action: "api_key.created", target: "CI pipeline", time: "Mar 18, 11:04", severity: "info" },
  { id: "3", actor: "System", action: "billing.payment_failed", target: "INV-2008", time: "Mar 17, 09:01", severity: "warning" },
  { id: "4", actor: "Amara Osei", action: "sso.updated", target: "Okta SAML", time: "Mar 16, 18:44", severity: "info" },
  { id: "5", actor: "Claire Dubois", action: "export.started", target: "Members CSV", time: "Mar 16, 10:22", severity: "info" },
  { id: "6", actor: "Noah Kim", action: "webhook.delivery_failed", target: "flag.updated", time: "Mar 15, 22:11", severity: "warning" },
  { id: "7", actor: "Amara Osei", action: "member.removed", target: "guest@agency.co", time: "Mar 14, 16:05", severity: "critical" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-audit-log-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideSearch, SbBadge, SbButton, SbInput, SbSelectImports, SbTableImports],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-4" style="max-width: 58rem">
      <header class="border-bottom pb-4">
        <p class="fg-3 small mb-1">Settings</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Audit log</h1>
        <p class="fg-3 mb-0">Actors, actions, and targets across the workspace.</p>
      </header>

      <div class="d-flex flex-wrap align-items-end gap-3">
        <div class="position-relative flex-grow-1" style="min-width: 14rem">
          <svg
            lucideSearch
            [size]="14"
            class="position-absolute top-50 translate-middle-y fg-3"
            style="left: 0.75rem"
            aria-hidden="true"
          ></svg>
          <input
            sbInput
            [value]="query()"
            (input)="query.set(valueOf($event))"
            placeholder="Search actor, action, or target"
            aria-label="Search audit log"
            style="padding-inline-start: 2.25rem"
          />
        </div>
        <sb-select [value]="action()" (valueChange)="action.set($event ?? 'all')">
          <button sbSelectTrigger aria-label="Filter by action" style="width: 11rem">
            <span sbSelectValue placeholder="Action"></span>
          </button>
          <div sbSelectContent>
            <button sbSelectItem value="all">All actions</button>
            <button sbSelectItem value="member">Members</button>
            <button sbSelectItem value="api_key">API keys</button>
            <button sbSelectItem value="billing">Billing</button>
            <button sbSelectItem value="sso">SSO</button>
            <button sbSelectItem value="export">Exports</button>
            <button sbSelectItem value="webhook">Webhooks</button>
          </div>
        </sb-select>
        <sb-select [value]="severity()" (valueChange)="severity.set($event ?? 'all')">
          <button sbSelectTrigger aria-label="Filter by severity" style="width: 10rem">
            <span sbSelectValue placeholder="Severity"></span>
          </button>
          <div sbSelectContent>
            <button sbSelectItem value="all">All severities</button>
            <button sbSelectItem value="info">Info</button>
            <button sbSelectItem value="warning">Warning</button>
            <button sbSelectItem value="critical">Critical</button>
          </div>
        </sb-select>
        <button sbButton type="button" variant="outline" (click)="reset()">Reset</button>
      </div>

      <div class="border" style="border-radius: var(--radius)">
        <sb-table>
          <thead sbTableHeader>
            <tr sbTableRow>
              <th sbTableHead>Actor</th>
              <th sbTableHead>Action</th>
              <th sbTableHead>Target</th>
              <th sbTableHead>Severity</th>
              <th sbTableHead class="text-end">Time</th>
            </tr>
          </thead>
          <tbody sbTableBody>
            @for (entry of filtered(); track entry.id) {
              <tr sbTableRow>
                <td sbTableCell class="small fw-medium">{{ entry.actor }}</td>
                <td sbTableCell class="font-monospace small">{{ entry.action }}</td>
                <td sbTableCell class="small">{{ entry.target }}</td>
                <td sbTableCell>
                  <span sbBadge [variant]="badgeVariant(entry.severity)">{{ entry.severity }}</span>
                </td>
                <td sbTableCell class="text-end small fg-3">{{ entry.time }}</td>
              </tr>
            } @empty {
              <tr sbTableRow>
                <td sbTableCell colspan="5" class="text-center fg-3 small py-5">No events match these filters.</td>
              </tr>
            }
          </tbody>
        </sb-table>
      </div>
    </main>
  `,
})
export class AuditLogPage {
  protected readonly query = signal("");
  protected readonly action = signal("all");
  protected readonly severity = signal("all");

  protected readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    const action = this.action();
    const severity = this.severity();
    return entries.filter((entry) => {
      const matchesQuery =
        !q ||
        entry.actor.toLowerCase().includes(q) ||
        entry.action.toLowerCase().includes(q) ||
        entry.target.toLowerCase().includes(q);
      const matchesAction = action === "all" || entry.action.startsWith(action);
      const matchesSeverity = severity === "all" || entry.severity === severity;
      return matchesQuery && matchesAction && matchesSeverity;
    });
  });

  protected badgeVariant(severity: string): BadgeVariant {
    return severity === "critical" ? "destructive" : severity === "warning" ? "secondary" : "outline";
  }

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement).value;
  }

  protected reset() {
    this.query.set("");
    this.action.set("all");
    this.severity.set("all");
  }
}
