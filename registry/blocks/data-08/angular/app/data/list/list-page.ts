import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { SbAvatarImports } from "@/components/ui/avatar";
import { SbBadge } from "@/components/ui/badge";
import { SbButton } from "@/components/ui/button";

const contacts = [
  { name: "Amara Osei", initials: "AO", email: "amara@acme.io", role: "Owner", status: "Active" },
  { name: "Noah Kim", initials: "NK", email: "noah@acme.io", role: "Admin", status: "Active" },
  { name: "Priya Nair", initials: "PN", email: "priya@acme.io", role: "Editor", status: "Active" },
  { name: "Tomasz Kowalski", initials: "TK", email: "tomasz@acme.io", role: "Editor", status: "Invited" },
  { name: "Claire Dubois", initials: "CD", email: "claire@acme.io", role: "Viewer", status: "Active" },
];

// d-contents: the host element adds no box, so the markup lays out as the React and HTML versions do.
@Component({
  selector: "app-list-page",
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SbAvatarImports, SbBadge, SbButton],
  host: { class: "d-contents" },
  template: `
    <main class="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style="max-width: 52rem">
      <header class="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p class="fg-3 small mb-1">Directory</p>
          <h1 class="h2 mb-0" style="letter-spacing: -0.04em">Simple and avatar list</h1>
        </div>
        <div class="d-flex flex-wrap gap-2">
          <button sbButton type="button" size="sm" [variant]="showAvatars() ? 'secondary' : 'outline'" (click)="showAvatars.set(!showAvatars())">
            {{ showAvatars() ? "Avatars: On" : "Avatars: Off" }}
          </button>
          <button sbButton type="button" size="sm" [variant]="compact() ? 'secondary' : 'outline'" (click)="compact.set(!compact())">
            {{ compact() ? "Compact" : "Comfortable" }}
          </button>
        </div>
      </header>

      <ul class="list-unstyled mb-0 border" style="border-radius: var(--radius)">
        @for (person of contacts; track person.email; let first = $first) {
          <li
            class="px-4 d-flex flex-wrap align-items-center justify-content-between gap-3"
            [class.py-2]="compact()"
            [class.py-3]="!compact()"
            [class.border-top]="!first"
          >
            <div class="d-flex align-items-center gap-3">
              @if (showAvatars()) {
                <sb-avatar>
                  <sb-avatar-fallback>{{ person.initials }}</sb-avatar-fallback>
                </sb-avatar>
              }
              <div>
                <span class="fw-medium d-block small">{{ person.name }}</span>
                <span class="fg-3 small">{{ person.email }}</span>
              </div>
            </div>
            <div class="d-flex align-items-center gap-2">
              <span class="fg-3 small">{{ person.role }}</span>
              <span sbBadge [variant]="person.status === 'Active' ? 'outline' : 'secondary'">{{ person.status }}</span>
            </div>
          </li>
        }
      </ul>
    </main>
  `,
})
export class ListPage {
  protected readonly contacts = contacts;
  protected readonly showAvatars = signal(true);
  protected readonly compact = signal(false);
}
