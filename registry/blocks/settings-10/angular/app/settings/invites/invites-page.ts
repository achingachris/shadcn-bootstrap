import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbCol, SbRow } from "@/components/ui/grid";
import { SbFieldImports } from "@/components/ui/field";
import { SbInput } from "@/components/ui/input";
import { SbSelectImports } from "@/components/ui/select";

type Invite = { id: string; email: string; role: string; sent: string };

const seed: Invite[] = [
  { id: "1", email: "jordan@acme.io", role: "Editor", sent: "2 days ago" },
  { id: "2", email: "sam@kestrel.lab", role: "Viewer", sent: "5 days ago" },
  { id: "3", email: "lee@harbor.grid", role: "Admin", sent: "1 week ago" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-invites-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbBadge, SbButton, SbRow, SbCol, SbFieldImports, SbInput, SbSelectImports],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 42rem">
      <header class="border-bottom pb-4">
        <p class="fg-3 small mb-1">Settings</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Invite members</h1>
        <p class="fg-3 mb-0">Send an email invite with a starting role. Pending invites expire in 14 days.</p>
      </header>

      <form class="d-flex flex-column gap-4" (submit)="sendInvite($event)">
        <sb-field-group>
          <div sbRow class="g-3 align-items-end">
            <div sbCol [span]="12" [md]="7">
              <sb-field>
                <label sbFieldLabel for="invite-email">Email address</label>
                <input
                  sbInput
                  id="invite-email"
                  type="email"
                  required
                  [value]="email()"
                  (input)="email.set(valueOf($event))"
                  placeholder="name@company.com"
                  autocomplete="email"
                />
              </sb-field>
            </div>
            <div sbCol [span]="12" [md]="5">
              <sb-field>
                <label sbFieldLabel id="invite-role-label">Role</label>
                <sb-select [(value)]="role">
                  <button sbSelectTrigger aria-labelledby="invite-role-label">
                    <span sbSelectValue placeholder="Choose a role"></span>
                  </button>
                  <div sbSelectContent>
                    <button sbSelectItem value="admin">Admin</button>
                    <button sbSelectItem value="editor">Editor</button>
                    <button sbSelectItem value="viewer">Viewer</button>
                  </div>
                </sb-select>
              </sb-field>
            </div>
          </div>
        </sb-field-group>
        <div class="d-flex align-items-center gap-3">
          <button sbButton type="submit">Send invite</button>
          @if (status()) {
            <span role="status" class="fg-3 small">{{ status() }}</span>
          }
        </div>
      </form>

      <section class="d-flex flex-column gap-3">
        <div class="d-flex align-items-center justify-content-between gap-2">
          <h2 class="h4 mb-0">Pending invites</h2>
          <span sbBadge variant="secondary">{{ pending().length }}</span>
        </div>
        @if (pending().length === 0) {
          <p class="fg-3 small mb-0 border-top pt-4">No pending invites.</p>
        } @else {
          <ul class="list-unstyled mb-0 border" style="border-radius: var(--radius)">
            @for (invite of pending(); track invite.id; let index = $index) {
              <li
                class="px-4 py-3 d-flex flex-wrap align-items-center justify-content-between gap-3"
                [class.border-top]="index > 0"
              >
                <div>
                  <span class="fw-medium small d-block">{{ invite.email }}</span>
                  <span class="fg-3 small">{{ invite.role }} · Sent {{ invite.sent }}</span>
                </div>
                <div class="d-flex gap-2">
                  <button sbButton type="button" size="sm" variant="outline">Resend</button>
                  <button sbButton type="button" size="sm" variant="ghost" (click)="revoke(invite.id)">Revoke</button>
                </div>
              </li>
            }
          </ul>
        }
      </section>
    </main>
  `,
})
export class InvitesPage {
  protected readonly pending = signal(seed);
  protected readonly email = signal("");
  protected readonly role = signal<string | undefined>("editor");
  protected readonly status = signal("");

  protected valueOf(event: Event) {
    return (event.target as HTMLInputElement).value;
  }

  protected sendInvite(event: Event) {
    event.preventDefault();
    const trimmed = this.email().trim().toLowerCase();
    if (!trimmed) return;
    const role = this.role() ?? "editor";
    this.pending.update((prev) => [
      { id: String(Date.now()), email: trimmed, role: role[0].toUpperCase() + role.slice(1), sent: "Just now" },
      ...prev,
    ]);
    this.email.set("");
    this.status.set(`Invite sent to ${trimmed}.`);
  }

  protected revoke(id: string) {
    this.pending.update((prev) => prev.filter((item) => item.id !== id));
  }
}
