import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbButton } from "@/components/ui/button";
import { SbCheckbox } from "@/components/ui/checkbox";
import { SbTableImports } from "@/components/ui/table";

const roles = ["Admin", "Editor", "Viewer"] as const;
const capabilities = [
  { id: "billing", label: "Manage billing" },
  { id: "members", label: "Invite and remove members" },
  { id: "publish", label: "Publish content" },
  { id: "edit", label: "Edit drafts" },
  { id: "comment", label: "Comment" },
  { id: "export", label: "Export data" },
  { id: "api", label: "Manage API keys" },
] as const;

type Role = (typeof roles)[number];

const initial: Record<string, Record<Role, boolean>> = {
  billing: { Admin: true, Editor: false, Viewer: false },
  members: { Admin: true, Editor: false, Viewer: false },
  publish: { Admin: true, Editor: true, Viewer: false },
  edit: { Admin: true, Editor: true, Viewer: false },
  comment: { Admin: true, Editor: true, Viewer: true },
  export: { Admin: true, Editor: true, Viewer: false },
  api: { Admin: true, Editor: false, Viewer: false },
};

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-permissions-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbButton, SbCheckbox, SbTableImports],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 48rem">
      <header class="border-bottom pb-4">
        <p class="fg-3 small mb-1">Settings</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Permissions</h1>
        <p class="fg-3 mb-0">Capabilities granted to each role. Owner always has full access.</p>
      </header>

      <div class="border overflow-auto" style="border-radius: var(--radius)">
        <sb-table>
          <thead sbTableHeader>
            <tr sbTableRow>
              <th sbTableHead style="min-width: 14rem">Capability</th>
              @for (role of roles; track role) {
                <th sbTableHead class="text-center" style="width: 6rem">{{ role }}</th>
              }
            </tr>
          </thead>
          <tbody sbTableBody>
            @for (cap of capabilities; track cap.id) {
              <tr sbTableRow>
                <td sbTableCell class="small fw-medium">{{ cap.label }}</td>
                @for (role of roles; track role) {
                  <td sbTableCell class="text-center">
                    <input
                      type="checkbox"
                      sbCheckbox
                      [checked]="matrix()[cap.id][role]"
                      (change)="toggle(cap.id, role, checkedOf($event))"
                      [attr.aria-label]="cap.label + ' for ' + role"
                    />
                  </td>
                }
              </tr>
            }
          </tbody>
        </sb-table>
      </div>

      <div class="d-flex align-items-center gap-3">
        <button sbButton type="button" (click)="saved.set(true)">Save permissions</button>
        @if (saved()) {
          <span role="status" class="fg-3 small">Permissions saved.</span>
        }
      </div>
    </main>
  `,
})
export class PermissionsPage {
  protected readonly roles = roles;
  protected readonly capabilities = capabilities;
  protected readonly matrix = signal(initial);
  protected readonly saved = signal(false);

  protected checkedOf(event: Event) {
    return (event.target as HTMLInputElement).checked;
  }

  protected toggle(capId: string, role: Role, next: boolean) {
    this.matrix.update((prev) => ({
      ...prev,
      [capId]: { ...prev[capId], [role]: next },
    }));
    this.saved.set(false);
  }
}
