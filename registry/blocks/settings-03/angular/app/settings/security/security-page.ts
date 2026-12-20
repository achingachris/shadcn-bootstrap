import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { LucideShieldCheck, LucideSmartphone } from "@lucide/angular";
import { SbAlertImports } from "@/components/ui/alert";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";
import { SbSwitch } from "@/components/ui/switch";
import { SbTableImports } from "@/components/ui/table";

const sessions = [
  { id: "1", device: "MacBook Pro · Chrome", location: "Mombasa, KE", lastActive: "Now", current: true },
  { id: "2", device: "iPhone 16 · Safari", location: "Nairobi, KE", lastActive: "2 hours ago", current: false },
  { id: "3", device: "Windows · Edge", location: "London, GB", lastActive: "Mar 12, 2026", current: false },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-security-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideShieldCheck, LucideSmartphone, SbAlertImports, SbBadge, SbButton, SbTableImports, SbSwitch],
  host: { class: "d-contents" },
  template: `
    <main class="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style="max-width: 48rem">
      <header class="border-bottom pb-4">
        <p class="fg-3 small mb-1">Settings</p>
        <h1 class="h2 mb-1" style="letter-spacing: -0.04em">Security</h1>
        <p class="fg-3 mb-0">Two-factor authentication, active sessions, and trusted devices.</p>
      </header>

      <section class="d-flex flex-column gap-3">
        <div class="d-flex align-items-start justify-content-between gap-3">
          <div class="d-flex gap-3">
            <svg lucideShieldCheck [size]="20" class="fg-3 mt-1 flex-shrink-0" aria-hidden="true"></svg>
            <div>
              <p id="twofa-label" class="fw-medium mb-1">Two-factor authentication</p>
              <p class="fg-3 small mb-0">Require an authenticator code when signing in from a new device.</p>
            </div>
          </div>
          <sb-switch aria-labelledby="twofa-label" [(checked)]="twoFactor" />
        </div>
        @if (twoFactor()) {
          <sb-alert>
            <sb-alert-title>Authenticator app connected</sb-alert-title>
            <sb-alert-description>Last verified on Mar 2, 2026. Recovery codes: 6 remaining.</sb-alert-description>
          </sb-alert>
        } @else {
          <div class="d-flex flex-wrap gap-2">
            <button sbButton type="button" size="sm">Set up authenticator</button>
            <button sbButton type="button" size="sm" variant="outline">Use SMS instead</button>
          </div>
        }
      </section>

      <section class="d-flex flex-column gap-3">
        <div class="d-flex flex-wrap align-items-end justify-content-between gap-2">
          <div>
            <h2 class="h4 mb-1">Sessions and devices</h2>
            <p class="fg-3 small mb-0">Sign out of anything you do not recognize.</p>
          </div>
          <button sbButton type="button" variant="outline" size="sm" (click)="signOutOthers()">
            Sign out other sessions
          </button>
        </div>
        <div class="border" style="border-radius: var(--radius)">
          <sb-table>
            <thead sbTableHeader>
              <tr sbTableRow>
                <th sbTableHead>Device</th>
                <th sbTableHead>Location</th>
                <th sbTableHead>Last active</th>
                <th sbTableHead class="text-end"> </th>
              </tr>
            </thead>
            <tbody sbTableBody>
              @for (session of rows(); track session.id) {
                <tr sbTableRow>
                  <td sbTableCell>
                    <div class="d-flex align-items-center gap-2">
                      <svg lucideSmartphone [size]="14" class="fg-3 flex-shrink-0" aria-hidden="true"></svg>
                      <span class="small fw-medium">{{ session.device }}</span>
                      @if (session.current) {
                        <span sbBadge variant="secondary">This device</span>
                      }
                    </div>
                  </td>
                  <td sbTableCell class="small fg-3">{{ session.location }}</td>
                  <td sbTableCell class="small">{{ session.lastActive }}</td>
                  <td sbTableCell class="text-end">
                    @if (!session.current) {
                      <button sbButton type="button" variant="ghost" size="sm" (click)="signOut(session.id)">Sign out</button>
                    }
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
export class SecurityPage {
  protected readonly twoFactor = signal(true);
  protected readonly rows = signal(sessions);

  protected signOutOthers() {
    this.rows.update((prev) => prev.filter((s) => s.current));
  }

  protected signOut(id: string) {
    this.rows.update((prev) => prev.filter((s) => s.id !== id));
  }
}
