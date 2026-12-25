import { ChangeDetectionStrategy, Component } from "@angular/core";
import { LucidePlus } from "@lucide/angular";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge, type BadgeVariant } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbProgress } from "@/components/ui/progress";
import { SbTableImports } from "@/components/ui/table";

const members = [
  { name: "Amara Osei", initials: "AO", role: "Staff Engineer", squad: "Core", load: 85, status: "Online", tasks: 6 },
  { name: "Noah Kim", initials: "NK", role: "Product Designer", squad: "Design Systems", load: 62, status: "Online", tasks: 4 },
  { name: "Priya Nair", initials: "PN", role: "Engineering Lead", squad: "Billing", load: 94, status: "In review", tasks: 8 },
  { name: "Tomasz Kowalski", initials: "TK", role: "SRE", squad: "Infrastructure", load: 48, status: "On call", tasks: 3 },
  { name: "Claire Dubois", initials: "CD", role: "Frontend Engineer", squad: "Design Systems", load: 70, status: "Away", tasks: 5 },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-team-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucidePlus, SbAvatarImports, SbBadge, SbButton, SbProgress, SbTableImports],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 70rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Engineering · 5 active</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Team overview</h1>
        </div>
        <button sbButton size="sm">
          <svg lucidePlus [size]="14" aria-hidden="true"></svg>
          Invite member
        </button>
      </header>

      <div class="border" style="border-radius: var(--radius)">
        <sb-table>
          <thead sbTableHeader>
            <tr sbTableRow>
              <th sbTableHead>Member</th>
              <th sbTableHead>Squad</th>
              <th sbTableHead>Status</th>
              <th sbTableHead class="text-end">Open tasks</th>
              <th sbTableHead style="min-width: 11rem">Sprint load</th>
            </tr>
          </thead>
          <tbody sbTableBody>
            @for (member of members; track member.name) {
              <tr sbTableRow>
                <td sbTableCell>
                  <div class="d-flex align-items-center gap-3">
                    <sb-avatar>
                      <sb-avatar-fallback>{{ member.initials }}</sb-avatar-fallback>
                    </sb-avatar>
                    <div>
                      <span class="fw-medium d-block">{{ member.name }}</span>
                      <span class="fg-3 small">{{ member.role }}</span>
                    </div>
                  </div>
                </td>
                <td sbTableCell class="fg-3 small">{{ member.squad }}</td>
                <td sbTableCell>
                  <span sbBadge [variant]="statusVariant(member.status)">{{ member.status }}</span>
                </td>
                <td sbTableCell class="text-end font-monospace">{{ member.tasks }}</td>
                <td sbTableCell>
                  <div class="d-flex align-items-center gap-2">
                    <sb-progress [value]="member.load" [attr.aria-label]="member.name + ' sprint load ' + member.load + '%'" />
                    <span class="fg-3 small font-monospace" style="min-width: 2.5rem; text-align: end">{{ member.load }}%</span>
                  </div>
                </td>
              </tr>
            }
          </tbody>
        </sb-table>
      </div>
    </main>
  `,
})
export class TeamPage {
  protected readonly members = members;

  protected statusVariant(status: string): BadgeVariant {
    return status === "On call" ? "default" : status === "Away" ? "outline" : "secondary";
  }
}
