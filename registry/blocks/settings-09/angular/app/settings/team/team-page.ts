import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideEllipsis } from "@lucide/angular";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbDropdownMenuImports } from "@/components/ui/dropdown-menu";
import { SbTableImports } from "@/components/ui/table";

type Member = {
  id: string;
  name: string;
  email: string;
  initials: string;
  role: "Owner" | "Admin" | "Editor" | "Viewer";
  status: "Active" | "Invited";
};

const seed: Member[] = [
  { id: "1", name: "Amara Osei", email: "amara@northwind.com", initials: "AO", role: "Owner", status: "Active" },
  { id: "2", name: "Noah Kim", email: "noah@northwind.com", initials: "NK", role: "Admin", status: "Active" },
  { id: "3", name: "Priya Nair", email: "priya@northwind.com", initials: "PN", role: "Editor", status: "Active" },
  { id: "4", name: "Claire Dubois", email: "claire@northwind.com", initials: "CD", role: "Editor", status: "Active" },
  { id: "5", name: "Tomasz Kowalski", email: "tomasz@northwind.com", initials: "TK", role: "Viewer", status: "Invited" },
];

// lucideEllipsis is lucide-react's MoreHorizontal (@lucide/angular keeps that name only as a deprecated alias).
// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-team-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideEllipsis, SbAvatarImports, SbBadge, SbButton, SbDropdownMenuImports, SbTableImports],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 56rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3 border-bottom pb-4">
        <div>
          <p class="fg-3 small mb-1">Settings</p>
          <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Team members</h1>
          <p class="fg-3 mb-0">{{ members().length }} people in this workspace.</p>
        </div>
        <button sbButton type="button">Invite member</button>
      </header>

      <div class="border" style="border-radius: var(--radius)">
        <sb-table>
          <thead sbTableHeader>
            <tr sbTableRow>
              <th sbTableHead>Member</th>
              <th sbTableHead>Role</th>
              <th sbTableHead>Status</th>
              <th sbTableHead class="text-end">{{ " " }}</th>
            </tr>
          </thead>
          <tbody sbTableBody>
            @for (member of members(); track member.id) {
              <tr sbTableRow>
                <td sbTableCell>
                  <div class="d-flex align-items-center gap-3">
                    <sb-avatar>
                      <sb-avatar-fallback>{{ member.initials }}</sb-avatar-fallback>
                    </sb-avatar>
                    <div>
                      <span class="fw-medium small d-block">{{ member.name }}</span>
                      <span class="fg-3 small">{{ member.email }}</span>
                    </div>
                  </div>
                </td>
                <td sbTableCell class="small">{{ member.role }}</td>
                <td sbTableCell>
                  <span sbBadge [variant]="member.status === 'Active' ? 'outline' : 'secondary'">{{ member.status }}</span>
                </td>
                <td sbTableCell class="text-end">
                  @if (member.role === "Owner") {
                    <span class="fg-3 small">{{ " " }}</span>
                  } @else {
                    <sb-dropdown-menu>
                      <button
                        sbButton
                        sbDropdownMenuTrigger
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        [attr.aria-label]="'Actions for ' + member.name"
                        data-bs-placement="bottom-end"
                        data-bs-strategy="fixed"
                      >
                        <svg lucideEllipsis [size]="16" aria-hidden="true"></svg>
                      </button>
                      <sb-dropdown-menu-content>
                        <button type="button" sbDropdownMenuItem>Change role</button>
                        <button type="button" sbDropdownMenuItem>Resend invite</button>
                        <hr sbDropdownMenuSeparator />
                        <button type="button" sbDropdownMenuItem variant="destructive" (click)="remove(member.id)">
                          Remove
                        </button>
                      </sb-dropdown-menu-content>
                    </sb-dropdown-menu>
                  }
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
  protected readonly members = signal(seed);

  protected remove(id: string) {
    this.members.update((prev) => prev.filter((m) => m.id !== id));
  }
}
